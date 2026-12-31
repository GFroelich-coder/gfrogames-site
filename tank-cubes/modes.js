// Timed mode and Last Tank Standing. First-to stays a seam.
(function (root) {
  "use strict";

  var TC = root.TankCubes;
  if (!TC || !TC.config) {
    throw new Error("Load config.js before modes.js.");
  }

  var C = TC.config;

  function createTimed(minutes, allowTestMinute) {
    var mins = C.TIME_CHOICES_MIN.indexOf(minutes) >= 0 ? minutes : C.DEFAULT_MINUTES;
    if (allowTestMinute && Number(minutes) === 1) {
      mins = 1;
    }
    return {
      id: C.MODE_TIMED,
      minutes: mins,
      durationMs: mins * 60 * 1000,
      remainingMs: mins * 60 * 1000,
      ended: false
    };
  }

  function validTeamCount(value) {
    var n = Number(value);
    return n === 2 || n === 3 || n === 4 ? n : 0;
  }

  function createLastStanding(teamCount) {
    return {
      id: C.MODE_LAST_STANDING,
      teamCount: validTeamCount(teamCount),
      minutes: 0,
      durationMs: 0,
      remainingMs: 0,
      ended: false,
      winnerTeam: null
    };
  }

  function tick(mode, dtMs) {
    if (!mode || mode.ended) {
      return mode;
    }
    if (mode.id === C.MODE_LAST_STANDING) {
      return mode;
    }
    mode.remainingMs = Math.max(0, mode.remainingMs - dtMs);
    if (mode.remainingMs <= 0) {
      mode.ended = true;
    }
    return mode;
  }

  function livingTeams(tanks) {
    var seen = {};
    var teams = [];
    var i;
    for (i = 0; i < tanks.length; i += 1) {
      if (!tanks[i].alive) {
        continue;
      }
      var team = typeof tanks[i].team === "number" ? tanks[i].team : tanks[i].id;
      if (!seen[team]) {
        seen[team] = true;
        teams.push(team);
      }
    }
    return teams;
  }

  function settleLastStanding(mode, tanks) {
    if (!mode || mode.id !== C.MODE_LAST_STANDING || mode.ended) {
      return mode;
    }
    var teams = livingTeams(tanks);
    if (teams.length <= 1) {
      mode.ended = true;
      mode.winnerTeam = teams.length ? teams[0] : null;
    }
    return mode;
  }

  function standings(tanks) {
    return tanks
      .slice()
      .sort(function (a, b) {
        if (b.knockouts !== a.knockouts) {
          return b.knockouts - a.knockouts;
        }
        return a.timesKnockedOut - b.timesKnockedOut;
      })
      .map(function (tank) {
        return {
          id: tank.id,
          name: tank.name,
          colorName: tank.colorName,
          knockouts: tank.knockouts,
          timesKnockedOut: tank.timesKnockedOut
        };
      });
  }

  function teamName(team) {
    var color = TC.palette && TC.palette.tanks[team];
    return color ? color.name + " Team" : "Team " + (team + 1);
  }

  function winnerBanner(tanks, localTank, mode) {
    if (mode && mode.id === C.MODE_LAST_STANDING) {
      if (mode.winnerTeam == null) {
        return "It's a tie!";
      }
      if (mode.teamCount >= 2) {
        var localTeam = localTank && typeof localTank.team === "number" ? localTank.team : null;
        if (localTeam === mode.winnerTeam) {
          return "Your team wins!";
        }
        return teamName(mode.winnerTeam) + " wins!";
      }
      var i;
      for (i = 0; i < tanks.length; i += 1) {
        if (tanks[i].alive || tanks[i].id === mode.winnerTeam) {
          if (localTank && tanks[i].id === localTank.id) {
            return "You win!";
          }
          return (tanks[i].colorName || "Tank") + " wins!";
        }
      }
      return "It's a tie!";
    }
    var rows = standings(tanks);
    if (!rows.length) {
      return "Time!";
    }
    var top = rows[0].knockouts;
    var leaders = rows.filter(function (row) {
      return row.knockouts === top;
    });
    if (leaders.length > 1) {
      return "It's a tie!";
    }
    var winner = null;
    var i;
    for (i = 0; i < tanks.length; i += 1) {
      if (tanks[i].id === leaders[0].id) {
        winner = tanks[i];
        break;
      }
    }
    if (localTank && winner && winner.id === localTank.id) {
      return "You win!";
    }
    var color = (winner && winner.colorName) || leaders[0].colorName || "Tank";
    if (/ tank$/i.test(color)) {
      return color + " wins!";
    }
    return color + " Tank wins!";
  }

  TC.modes = {
    createTimed: createTimed,
    createLastStanding: createLastStanding,
    validTeamCount: validTeamCount,
    tick: tick,
    settleLastStanding: settleLastStanding,
    livingTeams: livingTeams,
    standings: standings,
    winnerBanner: winnerBanner,
    teamName: teamName
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
