const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

function setMenuOpen(isOpen) {
  if (!menuToggle || !primaryNavigation) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "メニューを閉じる" : "メニューを開く",
  );
  primaryNavigation.classList.toggle("is-open", isOpen);
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

document.querySelectorAll(".faq-question").forEach((button) => {
  const panelId = button.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return;

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    panel.setAttribute("aria-hidden", String(isExpanded));
    panel.inert = isExpanded;
    panel.classList.toggle("is-open", !isExpanded);
  });
});

const consultationForm = document.querySelector("#consultation-form");
const formFeedback = document.querySelector("#form-feedback");

if (
  consultationForm instanceof HTMLFormElement &&
  formFeedback instanceof HTMLElement
) {
  consultationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    if (!consultationForm.reportValidity()) return;

    consultationForm.reset();
    formFeedback.textContent =
      "問診を受け付けました（デモ送信完了）。ご相談いただきありがとうございます。";
    formFeedback.focus();
  });
}
