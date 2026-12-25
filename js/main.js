// =========================================================
// 설정값 (README에도 같은 값을 적어 두었다)
// =========================================================
const GITHUB_USERNAME = 'hogeol99';
const FORMSPREE_URL = 'https://formspree.io/f/xnpvljqb';   // 문의 폼을 받아 이메일로 보내 주는 주소
const NAV_SCROLL_THRESHOLD = 60;      // 이 값(px) 이상 스크롤하면 nav 배경 변경
const TOP_BTN_THRESHOLD = 300;        // 이 값(px) 이상 스크롤하면 맨 위로 버튼 표시
const OBSERVER_THRESHOLD = 0.2;       // 요소가 20% 보이면 애니메이션
const THEME_KEY = 'theme';            // localStorage 키
const TYPING_WORDS = ['프론트엔드 개발자를 꿈꿉니다', '문제 해결을 즐깁니다', 'React를 배울 준비 중입니다'];

// =========================================================
// DOM 선택 (defer 덕분에 HTML이 다 만들어진 뒤라 바로 찾을 수 있다)
// =========================================================
const root = document.documentElement;          // <html>
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const typingText = document.querySelector('.typing-text');
const projectGrid = document.querySelector('.project-grid');
const filterBar = document.querySelector('.filter-bar');
const contactForm = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');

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

// =========================================================
// 3. 스크롤: nav 배경 변경 + 맨 위로 버튼
// =========================================================
const handleScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y >= NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', y >= TOP_BTN_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll();   // 새로고침했을 때 이미 스크롤된 위치일 수도 있으니 한 번 실행

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================
// 4. 다크 모드 (상태 → 렌더링 흐름 #1)
//    클릭 → theme 상태 변경 → localStorage 저장 → data-theme 변경 → CSS 변수로 전체 색 변경
// =========================================================
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  // 보너스: 저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

let theme = getInitialTheme();

const applyTheme = (nextTheme) => {
  root.dataset.theme = nextTheme;                    // <html data-theme="dark">
  themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', nextTheme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';       // ① 상태 변경
  localStorage.setItem(THEME_KEY, theme);            // ② 저장 (새로고침 후에도 유지)
  applyTheme(theme);                                 // ③ 화면 반영
});

applyTheme(theme);

// =========================================================
// 5. 스크롤 애니메이션 (IntersectionObserver)
// =========================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {  // 구조분해 할당
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target);                      // 한 번 나타나면 더 감시하지 않음
  });
}, { threshold: OBSERVER_THRESHOLD });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

// =========================================================
// 6. 타이핑 효과 (보너스)
//    글자 하나 추가/삭제 → 잠깐 기다림 → 반복 (setTimeout 재귀)
// =========================================================
const startTyping = () => {
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const word = TYPING_WORDS[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    typingText.textContent = word.slice(0, charIndex);

    let delay = isDeleting ? 50 : 110;
    if (!isDeleting && charIndex === word.length) {
      isDeleting = true;
      delay = 1500;                                  // 다 쓰면 잠깐 멈춤
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };

  tick();
};

startTyping();

// =========================================================
// 7. 폼 검증 + 실제 전송 (상태 → 렌더링 흐름 #3, #5)
//    입력 → 필드별 에러 상태 계산 → 에러 메시지 표시/숨김
//    제출 → 전송 상태(보내는 중/성공/실패) → 버튼·메시지 변경
// =========================================================
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 필드 이름 → 검사 함수. 에러가 있으면 메시지, 없으면 '' 를 돌려준다
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    return EMAIL_PATTERN.test(value) ? '' : '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
  },
  message: (value) => {
    if (!value) return '메시지를 입력해 주세요.';
    return value.length >= 10 ? '' : '메시지는 10자 이상 입력해 주세요.';
  },
};

const fields = Object.keys(validators).map((name) => contactForm.elements[name]);

// 렌더링: 에러 메시지를 input 바로 아래 <p> 에 표시
const showError = (field, message) => {
  const errorEl = document.querySelector(`#${field.id}-error`);
  errorEl.textContent = message;
  field.classList.toggle('error', message !== '');
  field.setAttribute('aria-invalid', String(message !== ''));
  if (message) {
    field.setAttribute('aria-describedby', errorEl.id);
  } else {
    field.removeAttribute('aria-describedby');
  }
};

// 상태 계산 + 렌더링, 통과 여부(true/false) 반환
const validateField = (field) => {
  const message = validators[field.name](field.value.trim());
  showError(field, message);
  return message === '';
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    formSuccess.textContent = '';
    formSuccess.classList.remove('error');
    // 아직 에러가 없던 필드는 입력 중에 다그치지 않고, 에러가 난 필드만 실시간으로 다시 검사
    if (field.classList.contains('error')) validateField(field);
  });
  field.addEventListener('blur', () => validateField(field));   // 칸을 벗어날 때 검사
});

const submitBtn = contactForm.querySelector('button[type="submit"]');

// 렌더링: 전송 결과 메시지 (성공은 초록, 실패는 빨강)
const showFormResult = (message, isError) => {
  formSuccess.textContent = message;
  formSuccess.classList.toggle('error', isError);
};

// 렌더링: 보내는 동안 버튼을 잠그고 글자를 바꿈 (두 번 누르기 방지)
const setSending = (isSending) => {
  submitBtn.disabled = isSending;
  submitBtn.textContent = isSending ? '보내는 중...' : '보내기';
};

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();                               // 페이지 새로고침(기본 제출) 막기

  const results = fields.map(validateField);            // 모든 필드 검사 (map 은 전부 실행)
  const isValid = results.every(Boolean);

  if (!isValid) {
    fields.find((field) => field.classList.contains('error'))?.focus();
    return;
  }

  const name = contactForm.elements.name.value.trim();
  setSending(true);
  showFormResult('', false);

  try {
    // POST = "이 데이터를 받아 줘". FormData 는 폼 안의 name 이 붙은 칸을 통째로 포장한다
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' },
    });

    // fetch 는 4xx·5xx 도 "성공"으로 돌려준다 → 직접 검사 (GitHub API 와 같은 함정)
    if (!response.ok) throw new Error(`Formspree 응답 오류 (${response.status})`);

    showFormResult(`${name}님, 메시지가 전송되었습니다! 곧 답장 드릴게요.`, false);
    contactForm.reset();
  } catch (error) {
    console.error(error);
    const message = error instanceof TypeError
      ? '네트워크 연결을 확인해 주세요.'
      : '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';
    showFormResult(message, true);
  } finally {
    setSending(false);                                  // 성공이든 실패든 버튼을 되돌림
  }
});

// =========================================================
// 8. GitHub 프로젝트 (상태 → 렌더링 흐름 #2, #4)
//    API 호출 → status 변경 → render
//    필터 클릭 → filter 변경 → render
// =========================================================
const projectState = {
  status: 'idle',   // 'idle' | 'loading' | 'success' | 'error'
  repos: [],
  filter: 'All',
  errorMessage: '',
};

// 외부 데이터를 innerHTML 에 넣기 전에 특수문자를 바꿔서 XSS(스크립트 삽입)를 막는다
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);

// 저장소 객체 하나 → 카드 HTML 문자열 (구조분해 할당 + 템플릿 리터럴)
const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="project-meta">
      <span>${escapeHTML(language ?? '기타')} · ★ ${stargazers_count}</span>
      <a class="project-link" href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">보러 가기 →</a>
    </div>
  </article>
`;

const getLanguages = (repos) => {
  const languages = repos.map(({ language }) => language ?? '기타');
  return ['All', ...new Set(languages)];              // Set 으로 중복 제거
};

const renderFilters = () => {
  const { status, repos, filter } = projectState;
  if (status !== 'success' || repos.length === 0) {
    filterBar.innerHTML = '';
    return;
  }
  filterBar.innerHTML = getLanguages(repos)
    .map((lang) => `
      <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}"
        data-language="${escapeHTML(lang)}" aria-pressed="${lang === filter}">${escapeHTML(lang)}</button>
    `)
    .join('');
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;

  renderFilters();

  if (status === 'loading') {
    projectGrid.innerHTML = `
      <div class="status-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectGrid.innerHTML = `
      <div class="status-box error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  const visibleRepos = filter === 'All'
    ? repos
    : repos.filter(({ language }) => (language ?? '기타') === filter);

  if (visibleRepos.length === 0) {
    projectGrid.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  projectGrid.innerHTML = visibleRepos.map(createCard).join('');
};

// 상태를 바꾸는 함수는 항상 이 함수를 거친다 → 바꾸면 자동으로 다시 그림 (React의 setState 와 비슷)
const setProjectState = (changes) => {
  Object.assign(projectState, changes);
  renderProjects();
};

const fetchRepos = async () => {
  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
    const response = await fetch(url);

    // fetch 는 403·404 도 "성공"으로 돌려준다 → 직접 검사해서 에러를 던져야 catch 로 간다
    if (!response.ok) {
      if (response.status === 403) throw new Error('GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.');
      if (response.status === 404) throw new Error(`'${GITHUB_USERNAME}' 사용자를 찾을 수 없습니다.`);
      throw new Error(`서버 응답 오류 (${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);   // 포크한 저장소는 제외

    setProjectState({ status: 'success', repos, filter: 'All' });
  } catch (error) {
    console.error(error);
    // 인터넷이 끊기면 TypeError('Failed to fetch') 가 온다
    const message = error instanceof TypeError ? '네트워크 연결을 확인해 주세요.' : error.message;
    setProjectState({ status: 'error', errorMessage: message });
  }
};

// 이벤트 위임: 재시도 버튼은 innerHTML 로 새로 만들어지므로 부모(projectGrid)에 리스너를 한 번만 단다
projectGrid.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) fetchRepos();
});

filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectState({ filter: button.dataset.language });
});

fetchRepos();
