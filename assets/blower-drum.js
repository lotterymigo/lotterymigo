/* Working simulated blower drum. Shared by the homepage and drum.html.
   Not a real drawing, not picks, and not a prediction. */
(function () {
  var hopperCanvas = null;
  var ctx = null;
  var hopperBalls = [];
  var airParticles = [];
  var blowerActive = false;
  var countdownInterval = null;
  var secondsLeft = 5;
  var drawnHopperBalls = [];
  var animFrameId = null;
  var started = false;
  var visible = false;

  function gameKey() {
    return window.lmCurrentGame === "MEGAMILLIONS" ? "MEGAMILLIONS" : "POWERBALL";
  }

  function limits() {
    return gameKey() === "MEGAMILLIONS" ? { maxWhite: 70, maxSpecial: 24 } : { maxWhite: 69, maxSpecial: 26 };
  }

  function motionAllowed() {
    if (window.lmMotionAllowed === false) return false;
    if (document.documentElement.classList.contains("lm-motion-off")) return false;
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.lmMotionAllowed !== true) return false;
    } catch (err) {}
    return true;
  }

  function initHopperChamber() {
    hopperCanvas = document.getElementById("hopper-canvas");
    if (!hopperCanvas) return;
    ctx = hopperCanvas.getContext("2d");
    hopperBalls = [];
    airParticles = [];
    var totalBalls = limits().maxWhite;
    for (var i = 1; i <= totalBalls; i++) {
      hopperBalls.push({
        num: i,
        x: 180 + (Math.random() * 120 - 60),
        y: 260 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 0.4,
        vy: 0,
        radius: 14.5
      });
    }
    for (var p = 0; p < 25; p++) {
      airParticles.push({
        x: 180 + (Math.random() * 80 - 40),
        y: 310 - Math.random() * 150,
        vy: -(Math.random() * 2 + 1),
        alpha: Math.random() * 0.5
      });
    }
    paintChamber(false);
    if (visible) startLoop();
  }

  function paintChamber(advance) {
    if (!ctx) return;
    var allowMotion = motionAllowed() && advance;
    ctx.clearRect(0, 0, 360, 360);
    var bgGrad = ctx.createRadialGradient(180, 180, 30, 180, 180, 165);
    bgGrad.addColorStop(0, "#0f172a");
    bgGrad.addColorStop(0.7, "#090d16");
    bgGrad.addColorStop(1, "#020617");
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(180, 180, 170, 0, Math.PI * 2);
    ctx.fill();

    if (blowerActive && allowMotion) {
      ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 1.5;
      airParticles.forEach(function (p) {
        p.y += p.vy * 2;
        if (p.y < 40) p.y = 310;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + (Math.random() * 4 - 2), p.y - 12);
        ctx.stroke();
      });
    }

    hopperBalls.forEach(function (b) {
      if (allowMotion && blowerActive) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.14;
        var dx = b.x - 180;
        var dy = b.y - 180;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist + b.radius > 156) {
          var nx = dx / dist;
          var ny = dy / dist;
          var dot = b.vx * nx + b.vy * ny;
          b.vx = (b.vx - 2 * dot * nx) * 0.88;
          b.vy = (b.vy - 2 * dot * ny) * 0.88 - (Math.random() * 2.8);
          b.x = 180 + nx * (156 - b.radius);
          b.y = 180 + ny * (156 - b.radius);
        }
      } else if (allowMotion) {
        b.vy += 0.25;
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.94;
        var sx = b.x - 180;
        var sy = b.y - 180;
        var sd = Math.sqrt(sx * sx + sy * sy) || 1;
        if (sd + b.radius > 156) {
          var nnx = sx / sd;
          var nny = sy / sd;
          b.vx *= 0.8;
          b.vy = 0;
          b.x = 180 + nnx * (156 - b.radius);
          b.y = 180 + nny * (156 - b.radius);
        }
      }

      var ballGrad = ctx.createRadialGradient(b.x - b.radius * 0.35, b.y - b.radius * 0.35, b.radius * 0.08, b.x, b.y, b.radius);
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.35, "#f1f5f9");
      ballGrad.addColorStop(0.75, "#cbd5e1");
      ballGrad.addColorStop(1, "#64748b");
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fillStyle = ballGrad;
      ctx.fill();
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.num, b.x, b.y);
    });

    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(180, 180, 165, 0, Math.PI * 2);
    ctx.stroke();
  }

  function animateChamber() {
    animFrameId = null;
    if (!visible || !motionAllowed()) {
      paintChamber(false);
      return;
    }
    paintChamber(true);
    animFrameId = requestAnimationFrame(animateChamber);
  }

  function startLoop() {
    if (!ctx || animFrameId) return;
    if (!motionAllowed()) {
      paintChamber(false);
      return;
    }
    animFrameId = requestAnimationFrame(animateChamber);
  }

  function stopLoop() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }

  function startAutoBlower() {
    ensureStarted();
    if (drawnHopperBalls.length >= 6) resetHopper();
    blowerActive = true;
    var led = document.getElementById("turbine-led");
    if (led) led.className = "led is-on";
    var timerStatus = document.getElementById("auto-timer-status");
    if (timerStatus) timerStatus.classList.remove("hidden");
    var btn = document.getElementById("btn-start-blower");
    if (btn) btn.innerText = "Drawing...";
    hopperBalls.forEach(function (b) {
      b.vx = (Math.random() - 0.5) * 6;
      b.vy = -Math.random() * 7;
    });
    clearInterval(countdownInterval);
    secondsLeft = 5;
    var countdownEl = document.getElementById("auto-timer-countdown");
    if (countdownEl) countdownEl.innerText = secondsLeft;
    countdownInterval = setInterval(function () {
      secondsLeft--;
      if (secondsLeft <= 0) {
        drawNextHopperBall();
        secondsLeft = 5;
      }
      if (countdownEl) countdownEl.innerText = secondsLeft;
    }, 1000);
    startLoop();
  }

  function stopAutoBlower() {
    blowerActive = false;
    clearInterval(countdownInterval);
    var led = document.getElementById("turbine-led");
    if (led) led.className = "led";
    var timerStatus = document.getElementById("auto-timer-status");
    if (timerStatus) timerStatus.classList.add("hidden");
    var btn = document.getElementById("btn-start-blower");
    if (btn && drawnHopperBalls.length < 6) btn.innerText = "Start Draw";
  }

  function drawNextHopperBall() {
    ensureStarted();
    if (drawnHopperBalls.length >= 6) return;
    var drawnNum;
    var rack = document.getElementById("hopper-balls-rack");
    if (drawnHopperBalls.length === 0 && rack) rack.innerHTML = "";
    if (drawnHopperBalls.length < 5) {
      do {
        drawnNum = Math.floor(Math.random() * limits().maxWhite) + 1;
      } while (drawnHopperBalls.includes(drawnNum));
      drawnHopperBalls.push(drawnNum);
      if (rack) rack.innerHTML += '<span class="ball ball-pop">' + drawnNum + "</span>";
    } else {
      drawnNum = Math.floor(Math.random() * limits().maxSpecial) + 1;
      drawnHopperBalls.push(drawnNum);
      var specialStyle = gameKey() === "POWERBALL" ? "ball ball-pb ball-pop" : "ball ball-mm ball-pop";
      if (rack) rack.innerHTML += '<span class="' + specialStyle + '">' + drawnNum + "</span>";
      stopAutoBlower();
      var btn = document.getElementById("btn-start-blower");
      if (btn) btn.innerText = "All 6 drawn";
    }
    var countLabel = document.getElementById("drawn-count-label");
    if (countLabel) countLabel.innerText = drawnHopperBalls.length + " of 6 balls";
  }

  function resetHopper() {
    stopAutoBlower();
    drawnHopperBalls = [];
    var countLabel = document.getElementById("drawn-count-label");
    if (countLabel) countLabel.innerText = "0 of 6 balls";
    var rack = document.getElementById("hopper-balls-rack");
    if (rack) rack.innerHTML = '<span class="muted">Press Start Draw or Next Ball.</span>';
    var btn = document.getElementById("btn-start-blower");
    if (btn) btn.innerText = "Start Draw";
    if (started) initHopperChamber();
  }

  function ensureStarted() {
    if (started) return;
    started = true;
    visible = true;
    initHopperChamber();
  }

  function bind(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
  }

  function syncGameButtons() {
    document.querySelectorAll("[data-drum-game]").forEach(function (button) {
      var on = button.getAttribute("data-drum-game") === gameKey();
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function boot() {
    var section = document.getElementById("section-hopper");
    if (!section || !document.getElementById("hopper-canvas")) return;
    window.lmCurrentGame = window.lmCurrentGame || "POWERBALL";
    bind("btn-start-blower", startAutoBlower);
    bind("btn-stop-blower", stopAutoBlower);
    bind("btn-next-ball", drawNextHopperBall);
    bind("btn-reset-hopper", resetHopper);
    document.querySelectorAll("[data-drum-game]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = button.getAttribute("data-drum-game");
        if (typeof window.switchGame === "function") window.switchGame(next);
        else {
          window.lmCurrentGame = next;
          resetHopper();
        }
        syncGameButtons();
      });
    });
    syncGameButtons();

    var prior = window.lmSyncMotion;
    window.lmSyncMotion = function () {
      if (typeof prior === "function") prior();
      if (!started) return;
      if (!motionAllowed()) {
        stopLoop();
        paintChamber(false);
      } else if (visible) startLoop();
    };

    if ("IntersectionObserver" in window) {
      var watcher = new IntersectionObserver(function (entries) {
        var seen = entries.some(function (entry) { return entry.isIntersecting; });
        if (!seen) {
          visible = false;
          stopLoop();
          return;
        }
        visible = true;
        if (!started) {
          started = true;
          initHopperChamber();
        } else startLoop();
      }, { rootMargin: "120px 0px", threshold: 0.01 });
      watcher.observe(section);
    } else {
      visible = true;
      started = true;
      initHopperChamber();
    }
  }

  window.lmResetHopper = resetHopper;
  window.lmInitBlowerDrum = boot;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
