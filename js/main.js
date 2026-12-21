// =========================================================
// 설정값 (README에도 같은 값을 적어 두었다)
// =========================================================

// =========================================================
// DOM 선택 (defer 덕분에 HTML이 다 만들어진 뒤라 바로 찾을 수 있다)
// =========================================================
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');

// =========================================================
// 1. 햄버거 메뉴
//    클릭 → 메뉴 열림 상태 토글 → .active 클래스로 CSS가 보여 주거나 숨김
// =========================================================
const setMenuOpen = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  hamburger.textContent = isOpen ? '✕' : '☰';
};

hamburger.addEventListener('click', () => {
  // 과제 요구: classList.toggle('active') — toggle 은 바뀐 뒤 상태(true/false)를 돌려준다
  const isOpen = navMenu.classList.toggle('active');
  setMenuOpen(isOpen);
});
