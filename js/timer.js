/* ============================================================
   SEARN — Timer & Dispatch Logic
   Countdown, auto-dispatch, voice recognition wiring
   ============================================================ */

const DispatchTimer = (() => {

  let _countdown = 10;
  let _interval  = null;
  let _onAccept  = null;
  let _onExpire  = null;

  function start({ onExpire, onAccept }) {
    _onExpire = onExpire;
    _onAccept = onAccept;
    _countdown = 10;
    _update();
    stop();
    _interval = setInterval(() => {
      _countdown--;
      _update();
      if (_countdown <= 0) {
        stop();
        _countdown = 10;
        _update();
        if (_onExpire) _onExpire();
      }
    }, 1000);
  }

  function stop() {
    if (_interval) { clearInterval(_interval); _interval = null; }
  }

  function _update() {
    const el = document.getElementById("countdown-num");
    if (!el) return;
    el.textContent = _countdown;
    el.classList.toggle("urgent", _countdown <= 3);
  }

  function accept() {
    stop();
    if (_onAccept) _onAccept();
  }

  function decline() {
    stop();
    setTimeout(() => start({ onExpire: _onExpire, onAccept: _onAccept }), 1200);
  }

  // Web Speech API voice recognition
  function startVoiceRecognition(onResult) {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      onResult(null, "Voice recognition not supported in this browser.");
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = currentLang === "ta" ? "ta-IN" : currentLang === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript.trim().toLowerCase();
      const positiveWords = ["yes", "ஆம்", "हाँ", "ha", "yep", "ok", "okay", "accept"];
      const matched = positiveWords.some(w => transcript.includes(w));
      onResult(matched ? "accepted" : "unknown", transcript);
    };
    recognition.onerror = (e) => onResult(null, e.error);
    recognition.start();
  }

  return { start, stop, accept, decline, startVoiceRecognition };
})();
