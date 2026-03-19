/* ============================================================
   SEARN — Router
   Simple screen state machine. No dependency required.
   ============================================================ */

const Router = (() => {

  let _current = null;
  const _history = [];
  const _hooks = {};  // { screenId: { enter, exit } }

  function register(screenId, hooks = {}) {
    _hooks[screenId] = hooks;
  }

  function go(screenId) {
    const screens = document.querySelectorAll(".screen");

    // Exit current
    if (_current && _hooks[_current]?.exit) {
      _hooks[_current].exit();
    }

    // Hide all
    screens.forEach(s => s.classList.remove("active"));

    // Show target
    const target = document.getElementById(screenId);
    if (!target) { console.warn("Screen not found:", screenId); return; }

    target.classList.add("active");
    target.scrollTop = 0;

    // Handle sidebar & desktop layout
    const isAuth = screenId !== "s-login" && screenId !== "s-profession" && screenId !== "s-verify";
    document.getElementById("sidebar")?.classList.toggle("hidden", !isAuth);
    target.classList.toggle("authenticated-screen", isAuth);

    // Update sidebar active item
    document.querySelectorAll(".sidebar__nav-item[data-screen]").forEach(item => {
      item.classList.toggle("active", item.dataset.screen === screenId);
    });

    // Update bottom nav active
    document.querySelectorAll(".bottom-nav__btn[data-screen]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.screen === screenId);
    });

    // Track history
    if (_current) _history.push(_current);
    _current = screenId;

    // Enter hook
    if (_hooks[screenId]?.enter) {
      _hooks[screenId].enter();
    }
  }

  function back() {
    if (_history.length > 0) {
      go(_history.pop());
    }
  }

  function current() { return _current; }

  return { go, back, register, current };
})();
