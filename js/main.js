// =========================================================
// 설정값 (README에도 같은 값을 적어 두었다)
// =========================================================

// =========================================================
// DOM 선택 (defer 덕분에 HTML이 다 만들어진 뒤라 바로 찾을 수 있다)
// =========================================================
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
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

// =========================================================
// 2. 부드러운 스크롤
//    CSS 의 scroll-behavior: smooth 로도 되지만, JS 흐름을 익히기 위해 직접 처리
// =========================================================
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();                          // 기본 동작(즉시 점프 + URL 변경) 막기
    const targetId = link.getAttribute('href');      // "#about"
    const target = document.querySelector(targetId);
    target?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);                              // 모바일: 이동 후 메뉴 닫기
  });
});
