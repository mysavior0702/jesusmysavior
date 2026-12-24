/* ==========================================================================
   예수내구주교회 정적 웹사이트 스크립트 (Vanilla JS)
   - 아래 CHURCH_DATA 객체만 수정하면 예배 시간표와 주보·공지 내용이
     페이지 전체에 자동으로 반영됩니다.
   ========================================================================== */

const CHURCH_DATA = {
  searchAddress: "경기도 수원시 영통구 대학로 47",

  // 예배 시간표 (추후 확정 시 time, status, note 항목을 수정하세요)
  worship: [
    {
      name: "주일예배",
      day: "매주 주일",
      time: "오전 11:00",
      timeNote: "(시간 수정 예정)",
      status: "추후 확정",
      place: "본당 (806호)",
      target: "온 성도 및 방문객",
      note: "말씀과 찬양으로 한 주를 시작하는 온 성도 연합 예배입니다.",
      featured: true,
    },
    {
      name: "수요예배",
      day: "매주 수요일",
      time: "오후 07:30",
      timeNote: "(시간 수정 예정)",
      status: "추후 확정",
      place: "본당 (806호)",
      target: "전 성도",
      note: "한 주간의 중심을 다시 말씀과 기도로 세우는 저녁 예배입니다.",
      featured: false,
    },
    {
      name: "새벽기도",
      day: "월 ~ 금요일",
      time: "오전 05:30",
      timeNote: "(시간 수정 예정)",
      status: "추후 확정",
      place: "본당 (806호)",
      target: "기도를 사모하는 누구나",
      note: "고요한 새벽, 하루를 주님께 맡기며 드리는 말씀과 기도 모임입니다.",
      featured: false,
    },
  ],

  // 주보·공지 (추후 실제 교회 소식으로 교체하세요)
  news: [
    {
      id: "news-1",
      category: "주보",
      date: "2026.12.20",
      title: "[예시] 2026년 12월 넷째 주 주보 안내",
      excerpt:
        "금주 주일예배 말씀 본문, 찬양 순서, 한 주간의 기도 제목 및 교회 소식을 한눈에 확인하실 수 있도록 정리한 주보 예시입니다.",
      paragraphs: [
        "주님의 은혜와 평강이 모든 성도님 가정에 충만하시기를 소망합니다. 금주 주일예배는 온 성도가 한마음으로 하나님을 높이고 말씀을 나누는 시간으로 드립니다.",
      ],
      bullets: [
        "예배 장소: 경기도 수원시 영통구 대학로 47 806호 (본당)",
        "말씀 본문: (추후 주보 확정 시 입력)",
        "설교 제목: (추후 주보 확정 시 입력)",
        "다음 주 섬김 위원: (추후 주보 확정 시 입력)",
      ],
      note: "이 글은 웹사이트 구성 확인용 예시 주보입니다. script.js의 CHURCH_DATA.news에서 쉽게 수정하실 수 있습니다.",
    },
    {
      id: "news-2",
      category: "공지",
      date: "2026.12.16",
      title: "[예시] 예배 시간표 최종 확정 예정 안내",
      excerpt:
        "주일예배, 수요예배, 새벽기도의 세부 시간이 추후 확정될 예정입니다. 방문 전 전화로 확인해 주시면 친절히 안내해 드리겠습니다.",
      paragraphs: [
        "예수내구주교회 웹사이트를 찾아주신 모든 분께 감사드립니다. 현재 게시된 주일예배·수요예배·새벽기도 시간은 임시 안내(플레이스홀더)로, 교회 일정 확정 후 즉시 업데이트될 예정입니다.",
        "예배 참석 및 방문을 계획하고 계신 분께서는 아래 연락처로 문의해 주시면 정확한 시간을 안내해 드리겠습니다.",
      ],
      bullets: [
        "대표전화: 0506-901-1111",
        "도로명 주소: 경기도 수원시 영통구 대학로 47 806호 (우 16225)",
        "지번 주소: 경기도 수원시 영통구 이의동 1257",
      ],
      note: "실제 공지 확정 시 본문과 날짜를 교체해 주세요.",
    },
    {
      id: "news-3",
      category: "모임",
      date: "2026.12.10",
      title: "[예시] 새가족 환영 및 티타임 안내",
      excerpt:
        "처음 교회를 찾아주신 분들과 편안하게 인사를 나누고 교제하는 작은 환영 시간을 준비하고 있습니다.",
      paragraphs: [
        "배려와 진심, 섬김의 마음으로 처음 오신 한 분 한 분을 소중히 맞이합니다. 예배 후 잠시 머무르시며 따뜻한 차와 함께 편한 대화를 나누실 수 있습니다.",
      ],
      bullets: [
        "일시: 주일예배 후 (세부 시간 추후 안내)",
        "장소: 806호 교제 공간",
        "참여 방법: 별도 신청 없이 자유롭게 참여 가능",
      ],
      note: "예시 모임 안내입니다. 실제 일정이 정해지면 업데이트해 주세요.",
    },
    {
      id: "news-4",
      category: "공지",
      date: "2026.12.01",
      title: "[예시] 806호 오시는길 및 주차 이용 안내",
      excerpt:
        "건물 출입 후 엘리베이터를 이용해 8층 806호로 오실 수 있으며, 주차 및 길찾기 안내는 전화로도 도와드립니다.",
      paragraphs: [
        "처음 방문하시는 분들께서 불편함 없이 오실 수 있도록 도로명·지번 주소와 지도 검색 링크를 오시는길 섹션에 마련해 두었습니다.",
        "건물 내 주차 지원 기준은 추후 세부 공지될 예정이오니, 자차 이용 시 미리 연락해 주시면 감사하겠습니다.",
      ],
      bullets: [
        "카카오맵 / 네이버지도에서 '경기도 수원시 영통구 대학로 47' 검색",
        "도착 후 8층 806호로 방문",
        "문의: 0506-901-1111",
      ],
      note: "주차 정산 기준 확정 시 안내 문구를 추가해 주세요.",
    },
  ],
};

/* ==========================================================================
   유틸리티
   ========================================================================== */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

async function copyText(text, label) {
  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (copied) {
    showToast(`${label}가 복사되었습니다.`);
  } else {
    showToast("복사에 실패했습니다. 직접 선택하여 복사해 주세요.");
  }
}

/* ==========================================================================
   예배 시간표 렌더링
   ========================================================================== */
function renderWorship() {
  const grid = document.getElementById("worshipGrid");
  const tbody = document.getElementById("worshipTableBody");
  if (!grid || !tbody) return;

  grid.innerHTML = CHURCH_DATA.worship
    .map(
      (item) => `
      <article class="worship-card${item.featured ? " worship-card-featured" : ""} reveal">
        <div class="worship-card-top">
          <span class="worship-day">${escapeHTML(item.day)}</span>
          <span class="status-badge">${escapeHTML(item.status)}</span>
        </div>
        <h3 class="worship-name">${escapeHTML(item.name)}</h3>
        <p class="worship-time">${escapeHTML(item.time)} <small>${escapeHTML(item.timeNote)}</small></p>
        <dl class="worship-details">
          <div>
            <dt>장소</dt>
            <dd>${escapeHTML(item.place)}</dd>
          </div>
          <div>
            <dt>대상</dt>
            <dd>${escapeHTML(item.target)}</dd>
          </div>
        </dl>
        <p class="worship-note">${escapeHTML(item.note)}</p>
      </article>`
    )
    .join("");

  tbody.innerHTML = CHURCH_DATA.worship
    .map(
      (item) => `
      <tr>
        <th scope="row">${escapeHTML(item.name)}</th>
        <td>${escapeHTML(item.day)}</td>
        <td>${escapeHTML(item.time)} <span class="table-tag">예정</span></td>
        <td>${escapeHTML(item.place)}</td>
        <td>${escapeHTML(item.status)} 공지</td>
      </tr>`
    )
    .join("");
}

/* ==========================================================================
   주보·공지 렌더링, 필터 & 모달
   ========================================================================== */
let currentFilter = "all";
let filteredNews = [...CHURCH_DATA.news];
let activeNewsIndex = -1;
let lastFocusedElement = null;

function renderNewsCards() {
  const grid = document.getElementById("newsGrid");
  if (!grid) return;

  filteredNews =
    currentFilter === "all"
      ? [...CHURCH_DATA.news]
      : CHURCH_DATA.news.filter((item) => item.category === currentFilter);

  if (filteredNews.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 36px 0;">해당 분류에 등록된 소식이 없습니다.</p>`;
    return;
  }

  grid.innerHTML = filteredNews
    .map(
      (item, index) => `
      <button type="button" class="news-card reveal" data-news-index="${index}" aria-haspopup="dialog">
        <span class="news-card-meta">
          <span class="news-badge" data-category="${escapeHTML(item.category)}">${escapeHTML(item.category)}</span>
          <time class="news-date">${escapeHTML(item.date)}</time>
        </span>
        <span class="news-card-title">${escapeHTML(item.title)}</span>
        <span class="news-card-excerpt">${escapeHTML(item.excerpt)}</span>
        <span class="news-card-cta">
          <span>자세히 보기</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6"/>
          </svg>
        </span>
      </button>`
    )
    .join("");

  observeReveals(grid.querySelectorAll(".reveal"));
}

function updateModalContent(index) {
  const item = filteredNews[index];
  if (!item) return;

  activeNewsIndex = index;

  const badge = document.getElementById("modalCategory");
  const dateEl = document.getElementById("modalDate");
  const titleEl = document.getElementById("modalTitle");
  const contentEl = document.getElementById("modalContent");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");

  badge.textContent = item.category;
  badge.setAttribute("data-category", item.category);
  dateEl.textContent = item.date;
  titleEl.textContent = item.title;

  const paragraphsHTML = (item.paragraphs || [])
    .map((p) => `<p>${escapeHTML(p)}</p>`)
    .join("");
  const bulletsHTML =
    item.bullets && item.bullets.length
      ? `<ul>${item.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>`
      : "";
  const noteHTML = item.note
    ? `<div class="modal-note-box">${escapeHTML(item.note)}</div>`
    : "";

  contentEl.innerHTML = paragraphsHTML + bulletsHTML + noteHTML;

  prevBtn.disabled = index <= 0;
  nextBtn.disabled = index >= filteredNews.length - 1;
  prevBtn.style.opacity = prevBtn.disabled ? "0.45" : "1";
  nextBtn.style.opacity = nextBtn.disabled ? "0.45" : "1";
}

function openNewsModal(index, triggerEl) {
  const modal = document.getElementById("newsModal");
  if (!modal) return;

  lastFocusedElement = triggerEl || document.activeElement;
  updateModalContent(index);

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");

  const closeBtn = document.getElementById("modalClose");
  if (closeBtn) closeBtn.focus();
}

function closeNewsModal() {
  const modal = document.getElementById("newsModal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initBulletin() {
  renderNewsCards();

  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter || "all";
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      renderNewsCards();
    });
  });

  const grid = document.getElementById("newsGrid");
  if (grid) {
    grid.addEventListener("click", (event) => {
      const card = event.target.closest(".news-card");
      if (!card) return;
      const index = Number(card.dataset.newsIndex);
      if (!Number.isNaN(index)) {
        openNewsModal(index, card);
      }
    });
  }

  const modal = document.getElementById("newsModal");
  const closeBtn = document.getElementById("modalClose");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");

  if (closeBtn) closeBtn.addEventListener("click", closeNewsModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal='true']")) {
        closeNewsModal();
      }
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (activeNewsIndex > 0) updateModalContent(activeNewsIndex - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (activeNewsIndex < filteredNews.length - 1) {
        updateModalContent(activeNewsIndex + 1);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNewsModal();
      closeMobileMenu();
    }
  });
}

/* ==========================================================================
   아코디언 (자주 묻는 안내)
   ========================================================================== */
function initAccordion() {
  const triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";

      // 한 번에 하나씩 깔끔하게 열리도록 처리
      triggers.forEach((other) => {
        const otherPanelId = other.getAttribute("aria-controls");
        const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isExpanded) {
        trigger.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });
}

/* ==========================================================================
   상단 네비게이션, 모바일 메뉴, 스크롤 스파이
   ========================================================================== */
function closeMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (!toggle || !mobileNav || mobileNav.hidden) return;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "메뉴 열기");
  mobileNav.hidden = true;
}

function initNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "메뉴 열기" : "메뉴 닫기");
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // 현재 섹션 네비게이션 하이라이트
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((section) => spy.observe(section));
  }
}

/* ==========================================================================
   복사 버튼 및 지도 검색 링크 인코딩 보정
   ========================================================================== */
function initLocationActions() {
  const encodedAddress = encodeURIComponent(CHURCH_DATA.searchAddress);
  const kakaoLink = document.getElementById("kakaoMapLink");
  const naverLink = document.getElementById("naverMapLink");

  if (kakaoLink) {
    kakaoLink.href = `https://map.kakao.com/link/search/${encodedAddress}`;
  }
  if (naverLink) {
    naverLink.href = `https://map.naver.com/p/search/${encodedAddress}`;
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-copy") || "";
      const label = button.getAttribute("data-copy-label") || "내용";
      if (value) copyText(value, label);
    });
  });
}

/* ==========================================================================
   스크롤 등장 효과
   ========================================================================== */
let revealObserver = null;
function observeReveals(elements) {
  const list = Array.from(elements);
  if (!("IntersectionObserver" in window)) {
    list.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal");

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
  }

  const viewportBottom = window.innerHeight || 900;
  list.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportBottom + 60) {
      el.classList.add("is-visible");
    } else {
      revealObserver.observe(el);
    }
  });
}

/* ==========================================================================
   초기화
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderWorship();
  initNavigation();
  initBulletin();
  initAccordion();
  initLocationActions();
  observeReveals(document.querySelectorAll(".reveal"));
});
