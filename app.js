/**
 * 行者记 (xingzheji.com) 核心交互脚本
 * 依赖：tools-data.js (CATEGORIES_DATA, TOOLS_DATA, SOCIAL_MODALS_DATA)
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'xingzheji_theme';
  let currentCategory = 'all';
  let toastTimer = null;

  // DOM 引用
  const htmlEl = document.documentElement;
  const themeColorMeta = document.getElementById('theme-color-meta');
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIconEl = document.getElementById('themeIcon');
  const themeTextEl = document.getElementById('themeText');

  const categoryListEl = document.getElementById('categoryList');
  const toolsGridEl = document.getElementById('toolsGrid');
  const socialActionsEl = document.getElementById('socialActions');

  // 弹窗 DOM 引用
  const modalBackdropEl = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalClose');
  const modalSealEl = document.getElementById('modalSeal');
  const modalTitleEl = document.getElementById('modalTitle');
  const modalDescEl = document.getElementById('modalDesc');
  const modalQrImgEl = document.getElementById('modalQrImg');
  const qrPlaceholderEl = document.getElementById('qrPlaceholder');
  const accountBoxEl = document.getElementById('accountBox');
  const modalAccountNameEl = document.getElementById('modalAccountName');
  const modalCopyBtn = document.getElementById('modalCopyBtn');

  const toastTipEl = document.getElementById('toastTip');

  /* ========================================================================
     1. 昼 / 夜模式初始化与切换
     ======================================================================== */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeIconEl.textContent = isDark ? '🌙' : '☀️';
    themeTextEl.textContent = isDark ? '夜' : '昼';
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#181A19' : '#F7F5F0');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      // 忽略隐私模式下 localStorage 限制
    }
  }

  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (e) {
      savedTheme = null;
    }

    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme);
    } else {
      // 默认使用素宣纸日间模式
      applyTheme('light');
    }

    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = htmlEl.getAttribute('data-theme');
      const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(nextTheme === 'dark' ? '已切换至松烟夜间模式' : '已切换至宣纸日间模式');
    });
  }

  /* ========================================================================
     2. 轻量化纸笺提示（Toast）
     ======================================================================== */
  function showToast(message) {
    if (!toastTipEl) return;
    toastTipEl.textContent = message;
    toastTipEl.classList.add('show');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toastTipEl.classList.remove('show');
    }, 2400);
  }

  /* ========================================================================
     3. 渲染五大分类筛选栏
     ======================================================================== */
  function renderCategories() {
    if (!Array.isArray(CATEGORIES_DATA) || !categoryListEl) return;

    categoryListEl.innerHTML = '';
    CATEGORIES_DATA.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tab' + (cat.id === currentCategory ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat.id === currentCategory ? 'true' : 'false');
      btn.textContent = cat.label;

      btn.addEventListener('click', () => {
        if (currentCategory === cat.id) return;
        currentCategory = cat.id;
        updateCategoryTabs();
        renderToolsGrid();
      });

      categoryListEl.appendChild(btn);
    });
  }

  function updateCategoryTabs() {
    const tabs = categoryListEl.querySelectorAll('.category-tab');
    tabs.forEach((tab, index) => {
      const cat = CATEGORIES_DATA[index];
      const isActive = cat && cat.id === currentCategory;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  /* ========================================================================
     4. 渲染宋式多宝格工具矩阵
     ======================================================================== */
  function renderToolsGrid() {
    if (!Array.isArray(TOOLS_DATA) || !toolsGridEl) return;

    const filteredTools = currentCategory === 'all'
      ? TOOLS_DATA
      : TOOLS_DATA.filter((tool) => tool.category === currentCategory);

    toolsGridEl.innerHTML = '';

    if (filteredTools.length === 0) {
      const emptyEl = document.createElement('p');
      emptyEl.className = 'tool-desc';
      emptyEl.textContent = '此分类下暂无器物，敬请期待行者造物。';
      toolsGridEl.appendChild(emptyEl);
      return;
    }

    filteredTools.forEach((tool) => {
      const isSoon = tool.statusType === 'soon' || !tool.url;
      const card = document.createElement(isSoon ? 'article' : 'a');
      card.className = 'tool-card' + (isSoon ? ' is-soon' : '');

      if (!isSoon) {
        card.href = tool.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      } else {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        const handleSoonClick = () => {
          showToast(`「${tool.name}」正在潜心打磨中，敬请期待`);
        };
        card.addEventListener('click', handleSoonClick);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSoonClick();
          }
        });
      }

      const tagsHtml = (tool.tags || [])
        .map((tag) => `<span class="tool-tag">${escapeHtml(tag)}</span>`)
        .join('');

      const statusClass = `status-${tool.statusType || 'live'}`;
      const actionHint = isSoon ? '筹备中' : '开启 →';

      card.innerHTML = `
        <div>
          <div class="card-header">
            <div class="card-title-wrap">
              <span class="tool-icon" aria-hidden="true">${escapeHtml(tool.icon || '📦')}</span>
              <h2 class="tool-name">${escapeHtml(tool.name)}</h2>
            </div>
            <span class="status-badge ${escapeHtml(statusClass)}">${escapeHtml(tool.status)}</span>
          </div>
          <p class="tool-desc">${escapeHtml(tool.description)}</p>
        </div>
        <div class="card-footer">
          <div class="tool-tags">${tagsHtml}</div>
          <span class="card-arrow">${actionHint}</span>
        </div>
      `;

      toolsGridEl.appendChild(card);
    });
  }

  /* ========================================================================
     5. 渲染底部社交矩阵与奉茶赞赏弹窗
     ======================================================================== */
  function renderSocialButtons() {
    if (typeof SOCIAL_MODALS_DATA !== 'object' || !socialActionsEl) return;

    socialActionsEl.innerHTML = '';
    Object.values(SOCIAL_MODALS_DATA).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'social-btn' + (item.id === 'tea' ? ' btn-tea' : '');
      btn.innerHTML = `
        <span aria-hidden="true">${escapeHtml(item.btnIcon)}</span>
        <span>${escapeHtml(item.btnLabel)}</span>
      `;
      btn.addEventListener('click', () => openSocialModal(item));
      socialActionsEl.appendChild(btn);
    });
  }

  function openSocialModal(item) {
    modalSealEl.textContent = item.id === 'tea' ? '茶' : '印';
    modalTitleEl.textContent = item.title;
    modalDescEl.textContent = item.tipText;

    // 重置二维码加载状态（若本地图片未上传则平滑显示宋式占位框）
    modalQrImgEl.classList.remove('hidden');
    qrPlaceholderEl.classList.remove('visible');
    modalQrImgEl.alt = item.qrAlt || item.title;
    modalQrImgEl.onerror = () => {
      modalQrImgEl.classList.add('hidden');
      qrPlaceholderEl.classList.add('visible');
    };
    modalQrImgEl.src = item.qrSrc;

    // 账号名与一键复制区控制
    if (item.accountName) {
      accountBoxEl.classList.remove('hidden');
      modalAccountNameEl.textContent = item.accountName;
      modalCopyBtn.style.display = item.copyable ? 'inline-block' : 'none';
      modalCopyBtn.onclick = () => copyText(item.accountName);
    } else {
      accountBoxEl.classList.add('hidden');
    }

    modalBackdropEl.classList.add('open');
    modalBackdropEl.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalBackdropEl.classList.remove('open');
    modalBackdropEl.setAttribute('aria-hidden', 'true');
  }

  function initModalEvents() {
    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdropEl.addEventListener('click', (e) => {
      if (e.target === modalBackdropEl) {
        closeModal();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdropEl.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     6. 剪贴板复制与基础防 XSS 转义
     ======================================================================== */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`已复制：${text}`))
        .catch(() => fallbackCopyText(text));
    } else {
      fallbackCopyText(text);
    }
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`已复制：${text}`);
    } catch (e) {
      showToast('复制失败，请长按手动选择复制');
    }
    document.body.removeChild(textarea);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     7. PWA Service Worker 注册
     ======================================================================== */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // 本地直接双击打开 file:// 协议时会跳过 SW 注册，HTTP 环境下正常生效
        });
      });
    }
  }

  /* ========================================================================
     初始化入口
     ======================================================================== */
  function init() {
    initTheme();
    renderCategories();
    renderToolsGrid();
    renderSocialButtons();
    initModalEvents();
    registerServiceWorker();
  }

  init();
})();
