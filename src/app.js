import { getRandomColor } from "./utils";

function initApp() {
  const button = document.createElement("button");

  button.className = "button";
  button.textContent = "Изменить цвет страницы";

  document.body.append(button);

  button.addEventListener("click", () => {
    const randomColor = getRandomColor();

    document.body.style.backgroundColor = randomColor;
  });
}

export default initApp;
