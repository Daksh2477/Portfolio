/* Daksh Parmar — Portfolio Interactions */
(function () {
  'use strict';

  const ICONS = {
    github:
      '<svg class="icon icon-fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>',
    external:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
    arrow:
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------
     Theme Toggle
  ------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('dp-theme', next);
      } catch (e) {
        // ignore storage errors
      }
      showToast(next === 'dark' ? 'Switched to dark theme' : 'Switched to light theme');
    });
  }

  /* ------------------------------------------------------------------
     Mobile Drawer
  ------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll Progress & Active Section Spy
  ------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const sectionIds = navLinks
    .map(function (link) {
      return link.getAttribute('href').replace('#', '');
    })
    .filter(Boolean);

  function updateScrollState() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = pct.toFixed(2) + '%';
    }

    let currentSection = '';
    const offset = scrollTop + 140;
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.offsetTop <= offset) {
        currentSection = id;
      }
    });

    navLinks.forEach(function (link) {
      const matches = link.getAttribute('href') === '#' + currentSection;
      link.classList.toggle('active', matches);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  /* ------------------------------------------------------------------
     Toast Notification
  ------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  /* ------------------------------------------------------------------
     Reveal Animations
  ------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  function revealVisibleInViewport() {
    const threshold = window.innerHeight + 60;
    revealItems.forEach(function (item) {
      if (item.classList.contains('is-visible')) return;
      const rect = item.getBoundingClientRect();
      if (rect.top <= threshold) {
        item.classList.add('is-visible');
      }
    });
  }
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
    window.addEventListener('hashchange', function () {
      window.setTimeout(revealVisibleInViewport, 60);
    });
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    revealVisibleInViewport();
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------
     Projects Rendering & Filtering
  ------------------------------------------------------------------ */
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const filtered =
      filter === 'all'
        ? projects
        : projects.filter(function (project) {
            return project.category === filter;
          });

    projectsGrid.innerHTML = filtered
      .map(function (project) {
        const isFeatured = filter === 'all' && project.featured;
        const highlightsHtml = project.highlights
          .slice(0, isFeatured ? 3 : 2)
          .map(function (point) {
            return '<li>' + escapeHtml(point) + '</li>';
          })
          .join('');
        const tagsHtml = project.stack
          .slice(0, isFeatured ? 8 : 6)
          .map(function (tag) {
            return '<span>' + escapeHtml(tag) + '</span>';
          })
          .join('');

        const githubLink = project.github
          ? '<a class="project-link" href="' +
            escapeHtml(project.github) +
            '" target="_blank" rel="noopener noreferrer">' +
            ICONS.github +
            '<span>Code</span></a>'
          : '';
        const demoLink = project.demo
          ? '<a class="project-link" href="' +
            escapeHtml(project.demo) +
            '" target="_blank" rel="noopener noreferrer">' +
            ICONS.external +
            '<span>Live</span></a>'
          : '';

        return (
          '<article class="project-card' +
          (isFeatured ? ' featured' : '') +
          '">' +
          '<div class="project-media">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt) +
          '" loading="lazy" />' +
          '</div>' +
          '<div class="project-body">' +
          '<div class="project-meta-line">' +
          '<span>' +
          escapeHtml(project.categoryLabel) +
          '</span>' +
          '<span class="project-meta-right">' +
          '<span class="project-badge' +
          (project.badgeLive ? ' live' : '') +
          '">' +
          escapeHtml(project.badge) +
          '</span>' +
          '<span>' +
          escapeHtml(project.year) +
          '</span>' +
          '</span>' +
          '</div>' +
          '<h3 class="project-title">' +
          escapeHtml(project.title) +
          '</h3>' +
          '<p class="project-summary">' +
          escapeHtml(project.summary) +
          '</p>' +
          '<ul class="project-highlights">' +
          highlightsHtml +
          '</ul>' +
          '<div class="project-tags">' +
          tagsHtml +
          '</div>' +
          '<div class="project-actions">' +
          '<button class="btn btn-sm btn-outline" type="button" data-project-id="' +
          escapeHtml(project.id) +
          '">Case Study ' +
          ICONS.arrow +
          '</button>' +
          githubLink +
          demoLink +
          '<span class="project-note">' +
          escapeHtml(project.note) +
          '</span>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const selected = btn.dataset.filter || 'all';
      filterBtns.forEach(function (item) {
        const active = item === btn;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      renderProjects(selected);
    });
  });

  renderProjects('all');

  /* ------------------------------------------------------------------
     Accessible Case Study Modal
  ------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  let lastTrigger = null;

  function openProjectModal(projectId, trigger) {
    const project = projects.find(function (item) {
      return item.id === projectId;
    });
    if (!project || !modal || !modalContent) return;

    lastTrigger = trigger || null;
    const gallery = Array.isArray(project.gallery) && project.gallery.length ? project.gallery : [];
    const firstSlide = gallery[0] || { src: project.image, caption: project.imageAlt, label: 'Preview' };

    const thumbsHtml =
      gallery.length > 1
        ? '<div class="modal-thumbs">' +
          gallery
            .map(function (slide, index) {
              return (
                '<button class="modal-thumb-btn' +
                (index === 0 ? ' active' : '') +
                '" type="button" data-slide-index="' +
                index +
                '">' +
                escapeHtml(slide.label) +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        : '';

    const metricsHtml = project.metrics
      .map(function (m) {
        return '<div class="modal-metric"><strong>' + escapeHtml(m.value) + '</strong><span>' + escapeHtml(m.label) + '</span></div>';
      })
      .join('');

    const approachHtml = project.approach
      .map(function (step) {
        return '<li>' + escapeHtml(step) + '</li>';
      })
      .join('');

    const stackHtml = project.stack
      .map(function (tag) {
        return '<span>' + escapeHtml(tag) + '</span>';
      })
      .join('');

    const githubBtn = project.github
      ? '<a class="btn btn-primary" href="' +
        escapeHtml(project.github) +
        '" target="_blank" rel="noopener noreferrer">' +
        ICONS.github +
        '<span>View on GitHub</span></a>'
      : '';
    const demoBtn = project.demo
      ? '<a class="btn btn-secondary" href="' +
        escapeHtml(project.demo) +
        '" target="_blank" rel="noopener noreferrer">' +
        ICONS.external +
        '<span>Open Live Demo</span></a>'
      : '';

    modalContent.innerHTML =
      '<div class="modal-eyebrow">' +
      escapeHtml(project.categoryLabel) +
      ' · ' +
      escapeHtml(project.year) +
      '</div>' +
      '<h3 class="modal-title" id="modal-title">' +
      escapeHtml(project.title) +
      '</h3>' +
      '<p class="modal-lead">' +
      escapeHtml(project.summary) +
      '</p>' +
      '<div class="modal-gallery">' +
      '<div class="modal-gallery-frame">' +
      '<img id="modal-slide-img" src="' +
      escapeHtml(firstSlide.src) +
      '" alt="' +
      escapeHtml(firstSlide.caption || project.imageAlt) +
      '" />' +
      '</div>' +
      '<p class="modal-caption" id="modal-slide-caption">' +
      escapeHtml(firstSlide.caption || '') +
      '</p>' +
      thumbsHtml +
      '</div>' +
      '<div class="modal-metrics">' +
      metricsHtml +
      '</div>' +
      '<div class="modal-section"><h4>Problem &amp; Context</h4><p>' +
      escapeHtml(project.problem) +
      '</p></div>' +
      '<div class="modal-section"><h4>Engineering Approach</h4><ul>' +
      approachHtml +
      '</ul></div>' +
      '<div class="modal-section"><h4>Stack &amp; Tooling</h4><div class="project-tags">' +
      stackHtml +
      '</div></div>' +
      '<div class="modal-footer">' +
      githubBtn +
      demoBtn +
      '</div>';

    if (gallery.length > 1) {
      const slideImg = document.getElementById('modal-slide-img');
      const slideCaption = document.getElementById('modal-slide-caption');
      const thumbButtons = Array.from(modalContent.querySelectorAll('.modal-thumb-btn'));
      thumbButtons.forEach(function (thumb) {
        thumb.addEventListener('click', function () {
          const idx = Number(thumb.dataset.slideIndex);
          const slide = gallery[idx];
          if (!slide || !slideImg) return;
          slideImg.src = slide.src;
          slideImg.alt = slide.caption || project.title;
          if (slideCaption) slideCaption.textContent = slide.caption || '';
          thumbButtons.forEach(function (btn) {
            btn.classList.toggle('active', btn === thumb);
          });
        });
      });
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-project-id]');
      if (!trigger) return;
      openProjectModal(trigger.dataset.projectId, trigger);
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------
     Copy Email Button
  ------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.dataset.email || 'daksh2477@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            copyEmailBtn.textContent = 'Copied';
            showToast('Email copied: ' + email);
            window.setTimeout(function () {
              copyEmailBtn.textContent = 'Copy';
            }, 2000);
          })
          .catch(function () {
            showToast('Copy failed — please use ' + email);
          });
      } else {
        showToast('Email: ' + email);
      }
    });
  }

  /* ------------------------------------------------------------------
     Contact Form -> Pre-filled Mailto Draft
  ------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      const bodyLines = [
        'Hi Daksh,',
        '',
        message,
        '',
        '---',
        'From: ' + name + ' (' + email + ')'
      ];
      const mailtoUrl =
        'mailto:daksh2477@gmail.com?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyLines.join('\n'));

      window.location.href = mailtoUrl;
      showToast('Opening your email app with draft ready');
    });
  }
})();
