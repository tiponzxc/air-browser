const preview = document.querySelector(".screen");
const image = document.getElementById("shot");
const themes = document.querySelectorAll(".themes a");

for (const link of themes) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of themes) item.removeAttribute("aria-current");
    link.setAttribute("aria-current", "true");
    image.src = preview.href = link.href;
    image.alt = `Air Browser: ${link.textContent}, ${link.dataset.alt}`;
  });
}

const copy = document.getElementById("copy");
const feedback = document.getElementById("copy-status");
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  let timer;
  copy.addEventListener("click", async () => {
    const commands = document.getElementById("commands");
    try {
      await navigator.clipboard.writeText(commands.innerText);
      feedback.textContent = "Скопировано";
    } catch {
      getSelection().selectAllChildren(commands);
      feedback.textContent = "Скопируйте выделенный текст";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { feedback.textContent = ""; }, 2200);
  });
}
