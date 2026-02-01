const yes = document.getElementById("yes");
const no = document.getElementById("no");
const result = document.getElementById("result");
const card = document.querySelector(".card");

document.addEventListener("mousemove", (e) => {
  const r = no.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  const d = Math.hypot(e.clientX - cx, e.clientY - cy);

  if (d < 120) {
    const cr = card.getBoundingClientRect();
    const maxX = cr.width - no.offsetWidth - 16;
    const maxY = cr.height - no.offsetHeight - 16;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    no.style.left = `${x}px`;
    no.style.top = `${y}px`;
  }
});

yes.addEventListener("click", () => {
  result.style.display = "block";
});
