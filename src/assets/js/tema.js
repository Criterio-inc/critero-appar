// Ljust och mörkt läge. Sajten följer datorns inställning tills besökaren trycker på knappen,
// och valet sparas då i webbläsaren (localStorage, inget annat). Skriptet i <head> sätter
// data-tema innan sidan ritas, så att den inte blinkar till i fel läge.
(() => {
  const rot = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const aktuellt = () => rot.dataset.tema || (system.matches ? "mork" : "ljust");

  const knappar = document.querySelectorAll(".temaknapp");
  const visa = () => {
    const mork = aktuellt() === "mork";
    for (const k of knappar) {
      k.setAttribute("aria-pressed", String(mork));
      k.title = mork ? "Byt till ljust läge" : "Byt till mörkt läge";
    }
  };

  for (const k of knappar) {
    k.hidden = false;
    k.addEventListener("click", () => {
      const nytt = aktuellt() === "mork" ? "ljust" : "mork";
      rot.dataset.tema = nytt;
      try { localStorage.setItem("tema", nytt); } catch {}
      visa();
    });
  }
  system.addEventListener("change", visa);
  visa();
})();
