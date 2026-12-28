// Charging cost calculator
(() => {
  const title = [...document.querySelectorAll("h5")].find((h) => h.textContent === "EV charging cost calculator");
  if (!title) return;
  const box = title.parentElement.parentElement.parentElement;
  const inputs = [...box.querySelectorAll("input")];
  const buttons = [...box.querySelectorAll("button[aria-pressed]")];
  const [cost, energy] = [...box.querySelectorAll("p.text-3xl")];
  const on = ["border-ink", "bg-ink", "text-ink-foreground"];
  const off = ["border-border", "bg-card", "text-foreground", "hover:bg-muted"];
  const presets = buttons.map((b) => b.textContent.match(/\$([\d.]+)/)[1]);

  const update = () => {
    const [capacity, from, to, rate] = inputs.map((i) => Number(i.value));
    const valid = [capacity, from, to, rate].every(Number.isFinite) && capacity > 0 && rate >= 0;
    const kwh = capacity * (Math.max(0, to - from) / 100);
    cost.textContent = valid ? "$" + (kwh * rate).toFixed(2) : "—";
    energy.textContent = valid ? kwh.toFixed(1) + " kWh" : "—";
    buttons.forEach((b, i) => {
      const active = inputs[3].value === presets[i];
      b.setAttribute("aria-pressed", active);
      on.forEach((c) => b.classList.toggle(c, active));
      off.forEach((c) => b.classList.toggle(c, !active));
    });
  };

  inputs.forEach((i) => i.addEventListener("input", update));
  buttons.forEach((b, i) => b.addEventListener("click", () => { inputs[3].value = presets[i]; update(); }));
})();

// Count which questions people open
document.querySelectorAll('details[name="ev-question"]').forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open && window.gtag) {
      gtag("event", "ev_question_open", { question: item.querySelector("summary .block").textContent.trim() });
    }
  });
});
