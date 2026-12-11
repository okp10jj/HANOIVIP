const pageContent = document.querySelector("main");

document.addEventListener("copy", (event) => {
  const selection = window.getSelection();
  if (pageContent && selection && !selection.isCollapsed &&
      selection.rangeCount && selection.getRangeAt(0).intersectsNode(pageContent)) {
    event.preventDefault();
  }
});

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

document.addEventListener("dragstart", (event) => {
  if (event.target instanceof HTMLImageElement) {
    event.preventDefault();
  }
});
