// Filtret på startsidan. Utan skript syns alla appar, så det här är bara en genväg.
(() => {
  const knappar = document.querySelectorAll("[data-filter]");
  const kort = document.querySelectorAll(".rutnat .kort");
  const status = document.getElementById("filter-status");
  knappar.forEach((k) => k.addEventListener("click", () => {
    const val = k.dataset.filter;
    let synliga = 0;
    knappar.forEach((x) => x.setAttribute("aria-pressed", String(x === k)));
    kort.forEach((c) => {
      const visa = val === "alla" || c.dataset.kat.split(" ").includes(val);
      c.hidden = !visa;
      if (visa) synliga++;
    });
    status.textContent = `${synliga} appar visas`;
  }));
})();
