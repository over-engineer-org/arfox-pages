(() => {
  "use strict";
  const copy = {
    home: ["FRESH TAB", "An empty tab, not an empty design.", "The centered floating address field is intended to stay present before you type. Tabs, menu and new-tab actions sit beside it, not inside a generic search rectangle."],
    page: ["BROWSING", "The page gets the space.", "The floating interface is intended to keep everyday navigation and site identity close while leaving room for what you came to read. Actual rendering and contrast require device validation."],
    menu: ["PAGE MENU", "Find what you need, in order.", "Reader View, Copy link and Share form the top group, with Find on page and Browser settings below. Lower native sections preserve browsing actions, including Extensions."],
    tabs: ["TAB ORGANIZER", "Your tabs, in their own place.", "The tab organizer keeps native normal and private browsing, a clear header, local tab search and existing tab actions. Safe areas and touch targets are part of the device acceptance work."]
  };
  const buttons = Array.from(document.querySelectorAll('[role="tab"][data-view]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const title = document.getElementById("demo-title");
  const label = document.getElementById("demo-label");
  const text = document.getElementById("demo-text");
  function select(button, focus = false) {
    const view = button.dataset.view;
    if (!copy[view]) return;
    buttons.forEach((b) => {
      const active = b === button;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => { panel.hidden = panel.id !== button.getAttribute("aria-controls"); });
    [label.textContent, title.textContent, text.textContent] = copy[view];
    if (focus) button.focus();
  }
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(button));
    button.addEventListener("keydown", (event) => {
      let next;
      switch(event.key) {
        case "ArrowRight": case "ArrowDown": next = (index + 1) % buttons.length; break;
        case "ArrowLeft": case "ArrowUp": next = (index + buttons.length - 1) % buttons.length; break;
        case "Home": next = 0; break;
        case "End": next = buttons.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(buttons[next], true);
    });
  });
})();
