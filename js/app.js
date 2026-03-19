/* ============================================================
   SEARN — App Entry Point
   Wires up router, data, timer, i18n, and all interactions
   ============================================================ */

/* ── Toast ── */
function toast(msg, duration = 3000) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), duration);
}

/* ── Language ── */
function selectLang(code, el) {
  document.querySelectorAll(".lang-pill").forEach(p => p.classList.remove("active"));
  if (el) el.classList.add("active");
  setLang(code);
}

/* ── Alert actions ── */
function acceptAlert() {
  DispatchTimer.accept();
  toast(t("accepted"));
  setTimeout(() => Router.go("s-map"), 900);
}

function declineAlert() {
  DispatchTimer.decline();
  toast(t("declined"));
}

function voiceAccept() {
  toast("🎤 Listening...", 4000);
  DispatchTimer.startVoiceRecognition((result, transcript) => {
    if (result === "accepted") {
      toast(t("voiceAccepted"));
      DispatchTimer.accept();
      setTimeout(() => Router.go("s-map"), 900);
    } else if (result === "unknown") {
      toast(`Heard: "${transcript}" — tap Accept instead`);
    } else {
      // Fallback: simulate acceptance in demo
      toast(t("voiceAccepted"));
      DispatchTimer.accept();
      setTimeout(() => Router.go("s-map"), 900);
    }
  });
}

/* ── Role selection ── */
function selectRole(role) {
  if (role === "ambulance") Router.go("s-ambulance");
  else if (role === "hospital") Router.go("s-hospital");
  else if (role === "ngo") Router.go("s-ngo");
  else Router.go("s-ambulance");
}

/* ── Register screen lifecycle hooks ── */
Router.register("s-ambulance", {
  enter: () => {
    DispatchTimer.start({
      onExpire: () => toast(t("autoDispatch")),
      onAccept: () => {}
    });
  },
  exit: () => DispatchTimer.stop()
});

Router.register("s-map", {
  enter: () => {}
});

/* ── Sidebar nav ── */
document.querySelectorAll(".sidebar__nav-item[data-screen]").forEach(item => {
  item.addEventListener("click", () => Router.go(item.dataset.screen));
});

/* ── DOM Ready ── */
document.addEventListener("DOMContentLoaded", () => {
  // Populate dispatch priority bars
  const d = SEARN_DATA.dispatchScore;
  const bars = {
    "bar-severity":    d.severity,
    "bar-distance":    d.distance,
    "bar-avail":       d.availability,
    "bar-traffic":     d.traffic,
    "bar-hospcap":     d.hospitalCap,
  };
  Object.entries(bars).forEach(([id, cfg]) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.width = ((cfg.value / cfg.max) * 100) + "%";
      el.style.background = cfg.color;
    }
    const score = document.getElementById(id + "-score");
    if (score) {
      score.textContent = cfg.value.toFixed(1);
      score.style.color = cfg.color;
    }
  });

  // Start on login
  Router.go("s-login");
});
