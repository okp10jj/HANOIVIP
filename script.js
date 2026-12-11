const pageContent = document.querySelector("main");

document.addEventListener("copy", (event) => {
  const selection = window.getSelection();
  if (pageContent && selection && !selection.isCollapsed &&
      selection.rangeCount && selection.getRangeAt(0).intersectsNode(pageContent)) {
    event.preventDefault();
  }
});

for (const eventName of ["contextmenu", "dragstart"]) {
  document.addEventListener(eventName, (event) => {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  });
}
