document.addEventListener("DOMContentLoaded", () => {
  // ハンバーガーメニューの開閉とaria属性　＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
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
  // メニューのクリック処理とaria属性
  if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    primaryNavigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
      }
    });
    // キーボード操作の処理とaria属性
    document.addEventListener("keydown", (event) => {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;

      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      // フォーカス可能な要素を集める
      const focusableElements = [
        menuToggle,
        ...primaryNavigation.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
        // フォーカスできない要素を除外
      ].filter(
        (element) =>
          element.getClientRects().length > 0 &&
          !element.closest('[inert], [aria-hidden="true"]'),
      );
      // 最初と最後のフォーカス要素を取得し、メニュー外へ移動しないようにする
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
  // フォーム要素を取得＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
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

  // コピーライトの西暦を動的に出力する ＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
