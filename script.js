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
  if (!isOpen) menuToggle.focus();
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
    if (menuToggle.getAttribute("aria-expanded") !== "true") return;

    if (event.key === "Escape") {
      setMenuOpen(false);
      return;
    }

    if (event.key !== "Tab") return;

    const focusableElements = [
      menuToggle,
      ...primaryNavigation.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ].filter(
      (element) =>
        element.getClientRects().length > 0 &&
        !element.closest('[inert], [aria-hidden="true"]'),
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) return;

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    } else if (!focusableElements.includes(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? lastElement : firstElement).focus();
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
