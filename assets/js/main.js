/* ==========================================================================
   editorial-journal — Appearance Toggle, Search Shortcut, TOC, Code Blocks
   ========================================================================== */

(function () {
    'use strict';

    var root = document.documentElement;
    var toastTimer = null;

    function notify(msg) {
        var el = document.getElementById('journal-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove('is-visible');
        }, 2000);
    }

    /* 1. Editorial Light / Midnight Slate Toggle */
    var appBtn = document.getElementById('appearance-toggle');
    if (appBtn) {
        appBtn.addEventListener('click', function () {
            var next = root.getAttribute('data-appearance') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-appearance', next);
            try {
                localStorage.setItem('journal-theme', next);
            } catch (e) {}
            notify(next === 'light' ? 'Editorial Light' : 'Obsidian Dark');
        });
    }

    /* 2. Mobile Menu */
    var mobileBtn = document.getElementById('mobile-nav-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', function () {
            var open = mobileBtn.getAttribute('aria-expanded') === 'true';
            mobileBtn.setAttribute('aria-expanded', String(!open));
            mobileMenu.hidden = open;
        });
    }

    /* 3. Highlight active category in sub-header ribbon on /tag/<slug>/ pages */
    var pathMatch = window.location.pathname.match(/^\/tag\/([^/]+)\/?/);
    if (pathMatch && pathMatch[1]) {
        var activeRibbon = document.querySelector('.ribbon-link[data-tag-slug="' + pathMatch[1] + '"]');
        if (activeRibbon) activeRibbon.classList.add('is-active');
    }

    /* 4. Cmd+K / Ctrl+K -> Native Ghost Search */
    document.addEventListener('keydown', function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            var trigger = document.querySelector('[data-ghost-search]');
            if (trigger) {
                e.preventDefault();
                trigger.click();
            }
        }
    });

    /* 5. Async Load More Stories */
    var loadBtn = document.getElementById('load-more-stories');
    var grid = document.getElementById('stories-grid');
    if (loadBtn && grid) {
        loadBtn.addEventListener('click', function () {
            var nextUrl = loadBtn.getAttribute('data-next-url');
            if (!nextUrl) return;
            loadBtn.disabled = true;
            var label = loadBtn.querySelector('span');
            if (label) label.textContent = 'Loading…';

            fetch(nextUrl)
                .then(function (r) {
                    if (!r.ok) throw new Error('HTTP ' + r.status);
                    return r.text();
                })
                .then(function (html) {
                    var doc = new DOMParser().parseFromString(html, 'text/html');
                    doc.querySelectorAll('#stories-grid .story-card').forEach(function (c) {
                        grid.appendChild(c);
                    });
                    var next = doc.getElementById('load-more-stories');
                    if (next && next.getAttribute('data-next-url')) {
                        loadBtn.setAttribute('data-next-url', next.getAttribute('data-next-url'));
                        loadBtn.disabled = false;
                        if (label) label.textContent = 'Load more stories';
                    } else {
                        loadBtn.parentElement.remove();
                    }
                })
                .catch(function () {
                    window.location.href = nextUrl;
                });
        });
    }

    /* 6. Copy Link Buttons */
    document.querySelectorAll('[data-copy-url]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var url = btn.getAttribute('data-copy-url') || window.location.href;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(function () {
                    notify('Link copied');
                });
            }
        });
    });

    /* 7. Article Enhancements: Reading Progress, Tables, Code Blocks, TOC */
    var prose = document.getElementById('essay-prose');
    var progress = document.getElementById('reading-progress');

    if (progress && prose) {
        var onScroll = function () {
            var rect = prose.getBoundingClientRect();
            var total = prose.offsetHeight - window.innerHeight * 0.55;
            if (total <= 0) {
                progress.style.width = '100%';
                return;
            }
            var val = Math.min(Math.max(-rect.top, 0), total);
            progress.style.width = ((val / total) * 100).toFixed(1) + '%';
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    if (prose) {
        prose.querySelectorAll('table').forEach(function (tbl) {
            if (tbl.parentElement && tbl.parentElement.classList.contains('table-wrapper')) return;
            var wrap = document.createElement('div');
            wrap.className = 'table-wrapper';
            tbl.parentNode.insertBefore(wrap, tbl);
            wrap.appendChild(tbl);
        });

        prose.querySelectorAll('pre').forEach(function (pre) {
            if (pre.parentElement && pre.parentElement.classList.contains('code-block')) return;
            var code = pre.querySelector('code');
            var lang = 'code';
            if (code && code.className) {
                var m = code.className.match(/language-([a-zA-Z0-9_+-]+)/);
                if (m && m[1] && m[1] !== 'none') lang = m[1];
            }

            var block = document.createElement('div');
            block.className = 'code-block';

            var head = document.createElement('div');
            head.className = 'code-block-header';

            var tag = document.createElement('span');
            tag.className = 'code-lang-label';
            tag.textContent = lang;

            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'code-copy-button';
            btn.textContent = 'Copy';
            btn.addEventListener('click', function () {
                var raw = code ? code.textContent : pre.textContent;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(raw || '').then(function () {
                        btn.textContent = 'Copied';
                        btn.classList.add('is-copied');
                        setTimeout(function () {
                            btn.textContent = 'Copy';
                            btn.classList.remove('is-copied');
                        }, 1600);
                    });
                }
            });

            head.appendChild(tag);
            head.appendChild(btn);
            pre.parentNode.insertBefore(block, pre);
            block.appendChild(head);
            block.appendChild(pre);
        });

        var tocBox = document.getElementById('toc-box');
        var tocNav = document.getElementById('toc-nav');
        if (tocBox && tocNav) {
            var heads = Array.from(prose.querySelectorAll('h2, h3'));
            if (heads.length >= 2) {
                var used = {};
                var map = {};
                heads.forEach(function (h) {
                    if (!h.id) {
                        var s = (h.textContent || 'section')
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, '-')
                            .replace(/^-|-$/g, '') || 'section';
                        used[s] = (used[s] || 0) + 1;
                        h.id = used[s] > 1 ? s + '-' + used[s] : s;
                    }
                    var a = document.createElement('a');
                    a.href = '#' + h.id;
                    a.className = 'toc-item' + (h.tagName === 'H3' ? ' toc-item-sub' : '');
                    a.textContent = h.textContent;
                    tocNav.appendChild(a);
                    map[h.id] = a;
                });
                tocBox.hidden = false;

                if ('IntersectionObserver' in window) {
                    var setActive = function (id) {
                        Object.keys(map).forEach(function (k) {
                            map[k].classList.toggle('is-active', k === id);
                        });
                    };
                    setActive(heads[0].id);
                    var obs = new IntersectionObserver(
                        function (entries) {
                            entries.forEach(function (entry) {
                                if (entry.isIntersecting) setActive(entry.target.id);
                            });
                        },
                        { rootMargin: '-92px 0px -70% 0px', threshold: 0 }
                    );
                    heads.forEach(function (h) { obs.observe(h); });
                }
            }
        }
    }

    /* 8. Diagram Lightbox */
    var lb = document.getElementById('figure-lightbox');
    var lbImg = document.getElementById('lightbox-img');
    var lbCap = document.getElementById('lightbox-caption');

    function openLb(img) {
        if (!lb || !lbImg || !img) return;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '';
        var fig = img.closest('figure');
        var cap = fig ? fig.querySelector('figcaption') : null;
        if (lbCap) lbCap.textContent = (cap && cap.textContent) || img.alt || '';
        lb.hidden = false;
        document.body.style.overflow = 'hidden';
    }

    function closeLb() {
        if (!lb) return;
        lb.hidden = true;
        if (lbImg) lbImg.src = '';
        document.body.style.overflow = '';
    }

    if (lb) {
        document.querySelectorAll('[data-zoomable] img, #essay-prose figure img').forEach(function (img) {
            img.addEventListener('click', function () { openLb(img); });
        });
        lb.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
            el.addEventListener('click', closeLb);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !lb.hidden) closeLb();
        });
    }

    /* 9. Directory & Archive Live Filters */
    var topicSearch = document.getElementById('topic-search');
    if (topicSearch) {
        var tiles = document.querySelectorAll('#subjects-grid .subject-tile');
        topicSearch.addEventListener('input', function () {
            var q = topicSearch.value.trim().toLowerCase();
            tiles.forEach(function (t) {
                var hay = (t.getAttribute('data-subject') || '').toLowerCase();
                t.style.display = !q || hay.indexOf(q) !== -1 ? '' : 'none';
            });
        });
    }

    var archiveSearch = document.getElementById('archive-search');
    if (archiveSearch) {
        var rows = document.querySelectorAll('#catalog-list .catalog-item');
        archiveSearch.addEventListener('input', function () {
            var q = archiveSearch.value.trim().toLowerCase();
            rows.forEach(function (r) {
                var hay = (r.getAttribute('data-catalog') || '').toLowerCase();
                r.style.display = !q || hay.indexOf(q) !== -1 ? '' : 'none';
            });
        });
    }
})();
