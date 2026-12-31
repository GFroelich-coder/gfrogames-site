import { TankCubes } from "../src/sim-bundle.js";

const fail = [];
function check(name, ok, detail) {
  if (!ok) fail.push(name + (detail ? ": " + detail : ""));
  else console.log("ok", name);
}

function seats(n) {
  const list = [];
  for (let i = 0; i < n; i += 1) {
    list.push({ id: i, name: "T" + i, isBot: i > 0, colorIndex: i });
  }
  return list;
}

{
  const world = TankCubes.sim.createMatch({
    mode: "last-standing",
    teamCount: 2,
    mapId: "arena",
    seats: seats(4)
  });
  const teams = world.tanks.map((t) => t.team);
  check("two teams assigned", teams.filter((t) => t === 0).length === 2 && teams.filter((t) => t === 1).length === 2, teams.join(","));
  check("team colors match", world.tanks.every((t) => t.colorIndex === t.team));
  check("one life", world.tanks.every((t) => t.hitsNeeded === 1 && t.noRespawn));
  check("team mode blocks friendly fire", world.friendlyFire === false);

  const a = world.tanks[0];
  const mate = world.tanks[2];
  world.botsFrozen = true;
  a.shieldMs = 0;
  mate.shieldMs = 0;
  mate.x = a.x + 40;
  mate.y = a.y;
  a.angle = 0;
  a.fireMs = 0;
  TankCubes.sim.step(world, { 0: { fire: true } }, 1 / 30);
  for (let i = 0; i < 12; i += 1) TankCubes.sim.step(world, {}, 1 / 30);
  check("teammate takes no damage", mate.hitsTaken === 0 && mate.alive, "hits " + mate.hitsTaken);

  world.tanks.forEach((tank) => {
    if (tank.team === 1) {
      tank.alive = false;
      tank.hitsTaken = 1;
    }
  });
  TankCubes.sim.step(world, {}, 1 / 30);
  check("last team wins", world.mode.ended && world.mode.winnerTeam === 0, JSON.stringify({ ended: world.mode.ended, winner: world.mode.winnerTeam }));
  const banner = TankCubes.modes.winnerBanner(world.tanks, world.tanks[0], world.mode);
  check("end banner names the team", /Team wins|Your team wins/.test(banner), banner);
}

{
  const bad = TankCubes.modes.validTeamCount(5);
  const ok = TankCubes.modes.validTeamCount(3);
  check("team count 5 rejected", bad === 0);
  check("team count 3 accepted", ok === 3);
}

if (fail.length) {
  console.error("TEAMS FAIL");
  for (const line of fail) console.error(" -", line);
  process.exit(1);
}
console.log("team checks passed");
