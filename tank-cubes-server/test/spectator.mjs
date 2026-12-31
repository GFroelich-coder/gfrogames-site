import puppeteer from "puppeteer-core";

const PAGE = "http://127.0.0.1:8080/tank-cubes/?test=1&server=http://127.0.0.1:8787";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 915, height: 412 });
  await page.goto(PAGE, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForFunction(() => window.TankCubesTest && window.TankCubes, { timeout: 15000 });
  return page;
}

const fail = [];
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"]
});
const host = await open(browser);
const guest = await open(browser);
await host.evaluate(() => window.TankCubesTest.hostOnline("Hosty"));
await host.waitForFunction(() => window.TankCubesTest.online().session.code, { timeout: 15000 });
const code = await host.evaluate(() => window.TankCubesTest.online().session.code);
await guest.evaluate((c) => window.TankCubesTest.joinOnline("Guest", c), code);
await host.waitForFunction(() => window.TankCubesTest.online().lobby.seats.filter((s) => !s.isBot).length >= 2, { timeout: 15000 });
await host.evaluate(() => {
  const mode = document.querySelector('input[name="lobby-mode"][value="last-standing"]');
  if (mode) {
    mode.checked = true;
    mode.dispatchEvent(new Event("change"));
  }
  window.TankCubesTest.setLobbyBots(2);
});
await sleep(300);
await host.evaluate(() => window.TankCubesTest.startOnline());
await host.waitForFunction(() => window.TankCubesTest.state().playing, { timeout: 15000 });
await guest.waitForFunction(() => window.TankCubesTest.state().playing, { timeout: 15000 });
await sleep(2200);

const ids = await host.evaluate(() => {
  const state = window.TankCubesTest.state();
  const me = state.tanks.find((t) => t.isPlayer) || state.tanks[0];
  const other = state.tanks.find((t) => t.id !== me.id);
  return { me: me.id, other: other.id, x: me.x, y: me.y };
});
await host.evaluate((pair) => {
  window.TankCubesTest.debugPlace(pair.me, pair.x, pair.y);
  window.TankCubesTest.debugPlace(pair.other, pair.x + 48, pair.y);
  window.TankCubesTest.debugAim(pair.me, 0);
}, ids);

for (let i = 0; i < 8; i += 1) {
  await host.evaluate(() => window.TankCubesTest.sendMove(0, 0, true));
  await sleep(180);
}
await sleep(400);

const guestView = await guest.evaluate(() => ({
  spectate: window.TankCubesTest.spectate(),
  alive: (window.TankCubesTest.state().tanks.find((t) => t.isPlayer) || {}).alive,
  playing: window.TankCubesTest.state().playing,
  ended: window.TankCubesTest.state().ended
}));
if (guestView.alive !== false) fail.push("guest was not knocked out: " + JSON.stringify(guestView));
if (!guestView.spectate.on || guestView.spectate.text.indexOf("Watching:") !== 0) {
  fail.push("spectator label missing: " + JSON.stringify(guestView.spectate));
}
if (!guestView.playing || guestView.ended) {
  const alive = await guest.evaluate(() => window.TankCubesTest.state().tanks.map((t) => ({ id: t.id, alive: t.alive, bot: t.isBot })));
  fail.push("round ended before spectator check " + JSON.stringify(alive));
}

const before = guestView.spectate.text;
await guest.evaluate(() => window.TankCubesTest.cycleSpectate());
const after = await guest.evaluate(() => window.TankCubesTest.spectate().text);
if (!after || after.indexOf("Watching:") !== 0) fail.push("cycle lost spectator label");

await browser.close();
if (fail.length) {
  console.error("SPECTATOR FAIL", fail, { before, after });
  process.exit(1);
}
console.log("spectator checks passed", { before, after });
