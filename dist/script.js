/* ==========================================================================
   NỘI THẤT ABC — shared interactions
   ========================================================================== */

(function () {
    'use strict';

    const body = document.body;
    const header = document.querySelector('[data-header]');
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const mobileMenu = document.querySelector('[data-menu]');
    const searchOverlay = document.querySelector('[data-search-overlay]');
    const searchToggles = document.querySelectorAll('[data-search-toggle]');
    const searchClose = document.querySelector('[data-search-close]');
    const searchForm = document.querySelector('[data-search-form]');
    const searchInput = document.querySelector('[data-search-input]');
    const isProjectsPage = body.dataset.page === 'projects';

    /* ---------- Projects mega menu ---------- */
    const primaryNav = document.querySelector('.primary-nav');
    const navTrigger = primaryNav ? primaryNav.querySelector('a') : null;
    let navDropdownItem = null;
    let navDropdownTimer = null;

    const openNavDropdown = () => {
        if (!navDropdownItem) return;
        window.clearTimeout(navDropdownTimer);
        navDropdownItem.classList.add('is-open');
        if (navTrigger) navTrigger.setAttribute('aria-expanded', 'true');
    };

    function closeNavDropdown(immediate) {
        if (!navDropdownItem) return;
        window.clearTimeout(navDropdownTimer);
        const hide = () => {
            navDropdownItem.classList.remove('is-open');
            if (navTrigger) navTrigger.setAttribute('aria-expanded', 'false');
        };
        if (immediate) {
            hide();
        } else {
            navDropdownTimer = window.setTimeout(hide, 180);
        }
    }

    if (primaryNav && navTrigger) {
        const root = (body.dataset.root || '.').replace(/\/$/, '');
        const projectsUrl = root + '/pages/projects/index.html';
        const categories = [
            {
                title: 'Nhà ở',
                image: root + '/pages/project/ModernLivingRoom/1.jpg',
                alt: 'Phòng khách hiện đại',
                href: projectsUrl + '?cat=residential',
                projects: [
                    ['Phòng khách hiện đại', projectsUrl + '#modern-living-room'],
                    ['Phòng ngủ sang trọng', projectsUrl + '#luxury-bedroom'],
                    ['Căn hộ Studio', projectsUrl + '#studio-apartment'],
                    ['Phòng ngủ bố mẹ', projectsUrl + '#parents-bedroom'],
                    ['Bếp liền khối', projectsUrl + '#open-kitchen']
                ]
            },
            {
                title: 'Văn phòng',
                image: root + '/pages/project/FinancialOffice/1.jpg',
                alt: 'Văn phòng tài chính',
                href: projectsUrl + '?cat=office',
                projects: [
                    ['Văn phòng tài chính', projectsUrl + '#financial-office']
                ]
            },
            {
                title: 'Khách sạn & giải trí',
                image: root + '/pages/project/ShanghaiKTV/2.jpg',
                alt: 'Sảnh chính Shanghai KTV',
                href: projectsUrl + '?cat=hospitality',
                projects: [
                    ['Shanghai KTV', root + '/pages/project/ShanghaiKTV/index.html']
                ]
            }
        ];

        const columns = categories
            .map((category) => {
                const links = category.projects
                    .map(([name, href]) => '<li><a href="' + href + '">' + name + '</a></li>')
                    .join('');
                return (
                    '<div class="nav-dropdown-col">' +
                    '<div class="nav-dropdown-figure">' +
                    '<img src="' + category.image + '" alt="' + category.alt + '">' +
                    '</div>' +
                    '<p class="nav-dropdown-title">' + category.title + '</p>' +
                    '<ul class="nav-dropdown-list">' + links + '</ul>' +
                    '<a class="nav-dropdown-more" href="' + category.href + '">Xem tất cả</a>' +
                    '</div>'
                );
            })
            .join('');

        const item = document.createElement('div');
        item.className = 'nav-item nav-item--has-dropdown';

        const dropdown = document.createElement('div');
        dropdown.className = 'nav-dropdown';
        dropdown.id = 'projectsNavDropdown';
        dropdown.innerHTML = '<div class="nav-dropdown-inner">' + columns + '</div>';

        primaryNav.insertBefore(item, navTrigger);
        item.appendChild(navTrigger);
        item.appendChild(dropdown);

        navTrigger.setAttribute('aria-haspopup', 'true');
        navTrigger.setAttribute('aria-expanded', 'false');
        navTrigger.setAttribute('aria-controls', 'projectsNavDropdown');

        navDropdownItem = item;

        item.addEventListener('mouseenter', openNavDropdown);
        item.addEventListener('mouseleave', () => closeNavDropdown());
        item.addEventListener('focusin', openNavDropdown);
        item.addEventListener('focusout', (event) => {
            if (!item.contains(event.relatedTarget)) closeNavDropdown(true);
        });
        dropdown.addEventListener('click', (event) => {
            if (event.target.closest('a')) closeNavDropdown(true);
        });
    }

    /* ---------- Language toggle (VI / EN) ---------- */
    const langToggle = document.querySelector('[data-lang-toggle]');
    const i18n = window.SITE_I18N || {};
    const textOriginals = new WeakMap();
    const attrOriginals = new WeakMap();
    const originalTitle = document.title;
    const originalLang = document.documentElement.lang || 'vi';
    const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];

    let currentLang = 'vi';
    try {
        currentLang = localStorage.getItem('abc-lang') === 'en' ? 'en' : 'vi';
    } catch (error) {
        currentLang = 'vi';
    }

    const lookup = (value, lang) => {
        if (lang !== 'en' || !value) return value;
        const key = value.trim();
        if (!key) return value;
        const sources = [i18n.en, i18n.placeholders, i18n.aria, i18n.titles];
        for (const source of sources) {
            if (source && Object.prototype.hasOwnProperty.call(source, key)) {
                return source[key];
            }
        }
        return value;
    };

    const isTranslatable = (node) => {
        const parent = node.parentElement;
        if (!parent) return false;
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parent.tagName)) return false;
        return !parent.closest('[data-no-i18n]');
    };

    const applyLanguage = (lang) => {
        currentLang = lang === 'en' ? 'en' : 'vi';

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node = walker.nextNode();
        while (node) {
            if (isTranslatable(node)) {
                if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
                const original = textOriginals.get(node);
                if (currentLang === 'en') {
                    const trimmed = original.trim();
                    const translated = lookup(trimmed, 'en');
                    if (translated !== trimmed) {
                        const start = original.indexOf(trimmed);
                        node.nodeValue =
                            original.slice(0, start) + translated + original.slice(start + trimmed.length);
                    } else {
                        node.nodeValue = original;
                    }
                } else {
                    node.nodeValue = original;
                }
            }
            node = walker.nextNode();
        }

        document.querySelectorAll('[placeholder], [aria-label], [title], [alt]').forEach((el) => {
            if (!attrOriginals.has(el)) {
                const saved = {};
                ATTRS.forEach((attr) => {
                    if (el.hasAttribute(attr)) saved[attr] = el.getAttribute(attr);
                });
                attrOriginals.set(el, saved);
            }
            const saved = attrOriginals.get(el);
            ATTRS.forEach((attr) => {
                if (!(attr in saved)) return;
                const original = saved[attr];
                if (currentLang === 'en') {
                    el.setAttribute(attr, lookup(original, 'en'));
                } else {
                    el.setAttribute(attr, original);
                }
            });
        });

        document.title = currentLang === 'en' ? lookup(originalTitle, 'en') : originalTitle;
        document.documentElement.lang = currentLang === 'en' ? 'en' : originalLang;

        if (langToggle) {
            langToggle.textContent = currentLang === 'en' ? 'VN' : 'EN';
            langToggle.dataset.current = currentLang;
            langToggle.setAttribute(
                'aria-label',
                currentLang === 'en' ? 'Chuyển sang tiếng Việt' : 'Chuyển sang tiếng Anh'
            );
        }

        try {
            localStorage.setItem('abc-lang', currentLang);
        } catch (error) {
            /* storage can be unavailable in private mode - the toggle still works */
        }
    };

    applyLanguage(currentLang);

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'vi' : 'en');
            if (projectRows.length) {
                const params = new URLSearchParams(location.search);
                applyProjectFilters(params.get('cat') || 'all', params.get('q') || '', false);
            }
        });
    }

    /* ---------- Header scroll state (hide on scroll down, show on scroll up) ---------- */
    let lastScrollY = window.scrollY;
    let headerTicking = false;

    const updateHeader = () => {
        headerTicking = false;
        if (!header) return;

        const y = window.scrollY;
        const delta = y - lastScrollY;

        if (header.classList.contains('site-header--overlay')) {
            header.classList.toggle('is-scrolled', y > 28);
        }

        const menuOpen = mobileMenu && mobileMenu.classList.contains('is-open');
        if (menuOpen || y < 100) {
            header.classList.remove('is-hidden');
        } else if (delta > 6) {
            header.classList.add('is-hidden');
            closeNavDropdown(true);
        } else if (delta < -2) {
            header.classList.remove('is-hidden');
        }

        lastScrollY = y;
    };

    const onHeaderScroll = () => {
        if (headerTicking) return;
        headerTicking = true;
        window.requestAnimationFrame(updateHeader);
    };

    updateHeader();
    window.addEventListener('scroll', onHeaderScroll, { passive: true });

    if (header) {
        header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    }

    /* ---------- About wordmark scroll scene ---------- */
    const aboutMark = document.querySelector('[data-about-mark]');

    if (aboutMark) {
        const stage = aboutMark.querySelector('[data-about-mark-stage]');
        const topLine = aboutMark.querySelector('[data-about-mark-top]');
        const bottomLine = aboutMark.querySelector('[data-about-mark-bottom]');
        const centerImg = aboutMark.querySelector('[data-about-mark-center]');
        const sideImgs = Array.from(aboutMark.querySelectorAll('[data-about-mark-side]'));

        let coverScale = 1;
        let markTicking = false;

        const clamp01 = (value) => Math.min(1, Math.max(0, value));

        const measureMark = () => {
            if (!centerImg) return;

            // Measure the natural layout (without the transforms applied by
            // the scroll scene) so resize calculations stay accurate.
            if (topLine) topLine.style.transform = '';
            if (bottomLine) bottomLine.style.transform = '';
            centerImg.style.transform = '';
            sideImgs.forEach((img) => {
                img.style.transform = '';
            });

            const rect = centerImg.getBoundingClientRect();
            const offsetX = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2);
            const offsetY = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
            const width = centerImg.offsetWidth || 1;
            const height = centerImg.offsetHeight || 1;

            // Extra room for the header offset so the zoom still covers the
            // whole viewport when the image reaches full size.
            coverScale =
                Math.max(
                    (window.innerWidth + offsetX * 2) / width,
                    (window.innerHeight + offsetY * 2) / height
                ) * 1.02;
        };

        const updateMark = () => {
            markTicking = false;
            if (!stage || !centerImg) return;

            const viewportHeight = window.innerHeight;
            const scrollable = aboutMark.offsetHeight - stage.offsetHeight;
            if (scrollable <= 0) return;

            const rawProgress = clamp01(-aboutMark.getBoundingClientRect().top / scrollable);
            // Finish the zoom at 85% of the pinned distance, then hold the
            // full-screen image briefly before the section unpins.
            const progress = clamp01(rawProgress / 0.85);
            const textShift = progress * viewportHeight * 0.6;

            if (topLine) {
                topLine.style.transform = 'translate3d(0, ' + -textShift + 'px, 0)';
            }
            if (bottomLine) {
                bottomLine.style.transform = 'translate3d(0, ' + textShift + 'px, 0)';
            }

            const centerScale = 1 + Math.pow(progress, 2) * (coverScale - 1);
            centerImg.style.transform = 'scale(' + centerScale + ')';

            const sideScale = 1 + progress * 0.65;
            const sideShift = progress * centerImg.offsetWidth * 0.5;
            sideImgs.forEach((img) => {
                const direction = img.classList.contains('about-mark-img--left') ? 1 : -1;
                img.style.transform =
                    'translate3d(' + direction * sideShift + 'px, 0, 0) scale(' + sideScale + ')';
            });
        };

        const onMarkScroll = () => {
            if (markTicking) return;
            markTicking = true;
            window.requestAnimationFrame(updateMark);
        };

        const refreshMark = () => {
            measureMark();
            updateMark();
        };

        measureMark();
        updateMark();
        window.addEventListener('scroll', onMarkScroll, { passive: true });
        window.addEventListener('resize', refreshMark);
    }

    /* ---------- Mobile menu ---------- */
    const closeMenu = () => {
        if (!mobileMenu || !menuToggle) return;
        mobileMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        if (!searchOverlay || !searchOverlay.classList.contains('is-open')) {
            body.classList.remove('is-locked');
        }
    };

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const open = mobileMenu.classList.toggle('is-open');
            menuToggle.classList.toggle('is-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            body.classList.toggle('is-locked', open);
            if (open && searchOverlay) searchOverlay.classList.remove('is-open');
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ---------- Search overlay ---------- */
    const openSearch = () => {
        if (!searchOverlay) return;
        closeMenu();
        closeNavDropdown(true);
        searchOverlay.classList.add('is-open');
        body.classList.add('is-locked');
        if (searchInput) {
            window.setTimeout(() => searchInput.focus(), 120);
        }
    };

    const closeSearch = () => {
        if (!searchOverlay) return;
        searchOverlay.classList.remove('is-open');
        if (!mobileMenu || !mobileMenu.classList.contains('is-open')) {
            body.classList.remove('is-locked');
        }
    };

    searchToggles.forEach((btn) => btn.addEventListener('click', openSearch));
    if (searchClose) searchClose.addEventListener('click', closeSearch);

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (event) => {
            if (event.target === searchOverlay) closeSearch();
        });
    }

    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const query = (searchInput ? searchInput.value : '').trim();
            if (!query) {
                if (searchInput) searchInput.focus();
                return;
            }

            if (isProjectsPage) {
                closeSearch();
                applyProjectFilters('all', query);
                const list = document.querySelector('[data-projects-list]');
                if (list) {
                    const top = list.getBoundingClientRect().top + window.scrollY - 90;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
                return;
            }

            const root = body.dataset.root || '.';
            window.location.href =
                root.replace(/\/$/, '') + '/pages/projects/index.html?q=' + encodeURIComponent(query);
        });
    }

    /* ---------- Escape key ---------- */
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        closeSearch();
        closeMenu();
        closeNavDropdown(true);
        closeLightbox();
    });

    /* ---------- Reveal on scroll ---------- */
    const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
    if (revealItems.length) {
        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
            );
            revealItems.forEach((item) => revealObserver.observe(item));
        } else {
            revealItems.forEach((item) => item.classList.add('is-visible'));
        }
    }

    /* ---------- Project filtering (projects page) ---------- */
    const projectRows = Array.from(document.querySelectorAll('.project-row'));
    const filterLinks = Array.from(document.querySelectorAll('[data-filter]'));
    const noResults = document.querySelector('[data-no-results]');

    const normalize = (value) =>
        (value || '')
            .toString()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/\s+/g, ' ')
            .trim();

    function applyProjectFilters(category, query, updateUrl) {
        if (!projectRows.length) return;

        const activeCategory = category || 'all';
        const words = normalize(query).split(' ').filter(Boolean);
        let visible = 0;

        projectRows.forEach((row) => {
            const rowCategory = row.dataset.category || '';
            const haystack = normalize(row.dataset.search || row.textContent);
            const categoryMatch = activeCategory === 'all' || rowCategory === activeCategory;
            const queryMatch = !words.length || words.every((word) => haystack.includes(word));
            const show = categoryMatch && queryMatch;

            row.hidden = !show;
            if (show) visible += 1;
        });

        filterLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.filter === activeCategory);
        });

        if (noResults) {
            noResults.classList.toggle('is-visible', visible === 0);
            const prefix = currentLang === 'en'
                ? 'No projects found matching'
                : 'Không tìm thấy dự án phù hợp với';
            noResults.textContent = query
                ? prefix + ' "' + query + '".'
                : currentLang === 'en'
                    ? 'No matching projects found.'
                    : 'Không tìm thấy dự án phù hợp.';
        }

        if (updateUrl) {
            const params = new URLSearchParams();
            if (activeCategory !== 'all') params.set('cat', activeCategory);
            if (query) params.set('q', query);
            const next = location.pathname + (params.toString() ? '?' + params.toString() : '');
            try {
                history.replaceState(null, '', next);
            } catch (error) {
                /* history API can be unavailable on file:// — filtering still works */
            }
        }
    }

    if (projectRows.length) {
        const params = new URLSearchParams(location.search);
        const initialCategory = params.get('cat') || 'all';
        const initialQuery = params.get('q') || '';
        applyProjectFilters(initialCategory, initialQuery, false);

        if (searchInput && initialQuery) {
            searchInput.value = initialQuery;
        }

        filterLinks.forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                applyProjectFilters(link.dataset.filter || 'all', '', true);
                if (searchInput) searchInput.value = '';
            });
        });
    }

    /* ---------- Contact form ---------- */
    const contactForm = document.querySelector('[data-contact-form]');
    if (contactForm) {
        const note = contactForm.querySelector('[data-form-note]');
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!contactForm.reportValidity()) return;

            const nameField = contactForm.querySelector('[name="name"]');
            const name = nameField ? nameField.value.trim() : '';
            if (note) {
                note.textContent = currentLang === 'en'
                    ? 'Thank you, ' + (name || 'there') + '. We will be in touch within 24 hours.'
                    : 'Cảm ơn ' + (name || 'bạn') + '. Chúng tôi sẽ liên hệ trong 24 giờ.';
                note.classList.add('is-success');
            }
            contactForm.reset();
        });
    }

    /* ---------- Newsletter ---------- */
    const newsletter = document.querySelector('[data-newsletter]');
    if (newsletter) {
        const note = newsletter.querySelector('[data-newsletter-note]');
        const email = newsletter.querySelector('input[type="email"]');
        const consent = newsletter.querySelector('input[type="checkbox"]');
        const form = newsletter.matches('form') ? newsletter : newsletter.querySelector('form');

        newsletter.addEventListener('submit', (event) => {
            event.preventDefault();
            if (!note) return;

            if (!email || !email.value.trim() || !email.checkValidity()) {
                note.textContent = currentLang === 'en'
                    ? 'Please enter a valid email address.'
                    : 'Vui lòng nhập một địa chỉ email hợp lệ.';
                return;
            }
            if (consent && !consent.checked) {
                note.textContent = currentLang === 'en'
                    ? 'Please agree to the terms to continue.'
                    : 'Vui lòng đồng ý với điều khoản để tiếp tục.';
                return;
            }

            note.textContent = currentLang === 'en'
                ? 'You are subscribed. Thank you for following ABC.'
                : 'Đã đăng ký. Cảm ơn bạn đã theo dõi ABC.';
            if (form) form.reset();
        });
    }

    /* ---------- Lightbox ---------- */
    const lightbox = document.querySelector('[data-lightbox-root]');
    const galleryLinks = Array.from(document.querySelectorAll('[data-lightbox]'));
    let lightboxIndex = 0;

    function renderLightbox() {
        if (!lightbox || !galleryLinks.length) return;
        const link = galleryLinks[lightboxIndex];
        const image = lightbox.querySelector('img');
        const counter = lightbox.querySelector('[data-lightbox-count]');
        if (image) image.src = link.getAttribute('href');
        if (counter) {
            counter.textContent =
                String(lightboxIndex + 1).padStart(2, '0') +
                ' / ' +
                String(galleryLinks.length).padStart(2, '0');
        }
    }

    function openLightbox(index) {
        if (!lightbox) return;
        lightboxIndex = (index + galleryLinks.length) % galleryLinks.length;
        renderLightbox();
        lightbox.classList.add('is-open');
        body.classList.add('is-locked');
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        if (!mobileMenu || !mobileMenu.classList.contains('is-open')) {
            if (!searchOverlay || !searchOverlay.classList.contains('is-open')) {
                body.classList.remove('is-locked');
            }
        }
    }

    if (lightbox && galleryLinks.length) {
        galleryLinks.forEach((link, index) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                openLightbox(index);
            });
        });

        const closeBtn = lightbox.querySelector('[data-lightbox-close]');
        const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
        const nextBtn = lightbox.querySelector('[data-lightbox-next]');

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(lightboxIndex - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(lightboxIndex + 1));

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (event) => {
            if (!lightbox.classList.contains('is-open')) return;
            if (event.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
            if (event.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
        });
    }

    /* ---------- Current year ---------- */
    document.querySelectorAll('[data-year]').forEach((el) => {
        el.textContent = String(new Date().getFullYear());
    });
})();
