/* =========================================================================
   DBMS Study Hub — script.js
   Vanilla JS, no dependencies. Loaded with `defer` after documents.js.

   One shared controller for every study-notes document in the folder.
   Global preferences (theme, reading size, focus mode, sidebar) are shared.
   Progress, bookmarks, notes, recall, practice and test data are namespaced
   per document, so one document never overwrites another.

   Page-specific tools initialise only when their data-attribute hooks exist,
   so the same file serves both documents without page detection branches.
   ========================================================================= */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       0. Document identity, constants and helpers
       ---------------------------------------------------------------------- */
    var root = document.documentElement;
    var DOC_KEY = root.getAttribute('data-doc') || 'dbms-foundations';
    var MANIFEST = (window.STUDY_HUB && window.STUDY_HUB.documents) || [];

    var thisDoc = null;
    for (var m = 0; m < MANIFEST.length; m += 1) {
        if (MANIFEST[m].key === DOC_KEY) { thisDoc = MANIFEST[m]; }
    }

    /* Document 1 keeps its original key names so existing saved data survives.
       Every other document is namespaced under dbmsHub:doc:<key>:<name>. */
    function docKey(name) {
        return DOC_KEY === 'dbms-foundations'
            ? 'dbmsHub:' + name
            : 'dbmsHub:doc:' + DOC_KEY + ':' + name;
    }

    var KEYS = {
        theme: 'dbmsHub:theme',
        size: 'dbmsHub:size',
        focus: 'dbmsHub:focus',
        sidebar: 'dbmsHub:sidebar',
        groups: docKey('groups'),
        bookmarks: docKey('bookmarks'),
        complete: docKey('complete'),
        notes: docKey('notes'),
        recall: docKey('recall'),
        practice: docKey('practice'),
        minitest: docKey('minitest')
    };

    var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
    var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

    /* Storage wrapper: never throws if localStorage is unavailable or corrupt. */
    var store = {
        ok: (function () {
            try {
                var probe = '__dbmsHubProbe__';
                window.localStorage.setItem(probe, '1');
                window.localStorage.removeItem(probe);
                return true;
            } catch (err) { return false; }
        })(),
        readRaw: function (key, fallback) {
            if (!this.ok) { return fallback; }
            try {
                var value = window.localStorage.getItem(key);
                return value === null ? fallback : value;
            } catch (err) { return fallback; }
        },
        writeRaw: function (key, value) {
            if (!this.ok) { return; }
            try { window.localStorage.setItem(key, String(value)); } catch (err) { /* quota or privacy mode */ }
        },
        readJSON: function (key, fallback) {
            if (!this.ok) { return fallback; }
            try {
                var raw = window.localStorage.getItem(key);
                if (raw === null) { return fallback; }
                var parsed = JSON.parse(raw);
                if (parsed === null || typeof parsed !== 'object') { return fallback; }
                return parsed;
            } catch (err) { return fallback; }
        },
        writeJSON: function (key, value) {
            if (!this.ok) { return; }
            try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* ignore */ }
        },
        remove: function (key) {
            if (!this.ok) { return; }
            try { window.localStorage.removeItem(key); } catch (err) { /* ignore */ }
        }
    };

    /* Polite announcer for copy / save / quiz status. */
    var announcer = $('[data-announcer]');
    function announce(message) {
        if (!announcer) { return; }
        announcer.textContent = '';
        window.setTimeout(function () { announcer.textContent = message; }, 30);
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) { node.className = className; }
        if (text !== undefined && text !== null) { node.textContent = text; }
        return node;
    }

    function clear(node) { if (node) { node.textContent = ''; } }

    function shuffle(list) {
        var copy = list.slice();
        for (var i = copy.length - 1; i > 0; i -= 1) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
        }
        return copy;
    }

    function reduceMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    /* Chapter registry, built once from the DOM. */
    var chapters = $$('[data-chapter]').map(function (node) {
        return {
            id: node.id,
            title: node.getAttribute('data-chapter-title') || node.id,
            type: node.getAttribute('data-search-type') || '',
            el: node
        };
    });
    var chapterIds = chapters.map(function (c) { return c.id; });
    var activeChapterId = chapterIds.length ? chapterIds[0] : null;

    function chapterTitle(id) {
        for (var i = 0; i < chapters.length; i += 1) { if (chapters[i].id === id) { return chapters[i].title; } }
        return id;
    }

    function headerOffset() {
        return (parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 60) + 12;
    }

    function scrollToId(id) {
        var target = document.getElementById(id);
        if (!target) { return; }
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();
        window.scrollTo({ top: top, behavior: reduceMotion() ? 'auto' : 'smooth' });
        if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); }
        target.focus({ preventScroll: true });
    }

    /* ----------------------------------------------------------------------
       1. Theme (light / dark / system) — shared across documents
       ---------------------------------------------------------------------- */
    var themeSelect = $('#theme-select');
    var themeLabel = $('[data-theme-label]');
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function applyTheme(pref) {
        var valid = pref === 'light' || pref === 'dark' || pref === 'system' ? pref : 'system';
        root.setAttribute('data-theme-pref', valid);
        root.setAttribute('data-theme', valid === 'system' ? (darkQuery.matches ? 'dark' : 'light') : valid);
        store.writeRaw(KEYS.theme, valid);
        if (themeSelect) { themeSelect.value = valid; }
        if (themeLabel) { themeLabel.textContent = valid.charAt(0).toUpperCase() + valid.slice(1); }
    }

    applyTheme(store.readRaw(KEYS.theme, 'system'));

    if (themeSelect) {
        themeSelect.addEventListener('change', function () { applyTheme(themeSelect.value); });
    }

    function cycleTheme() {
        var order = ['light', 'dark', 'system'];
        var current = root.getAttribute('data-theme-pref') || 'system';
        applyTheme(order[(order.indexOf(current) + 1) % order.length]);
        announce('Theme set to ' + root.getAttribute('data-theme-pref'));
    }

    $$('[data-theme-cycle]').forEach(function (btn) { btn.addEventListener('click', cycleTheme); });

    if (typeof darkQuery.addEventListener === 'function') {
        darkQuery.addEventListener('change', function () {
            if (root.getAttribute('data-theme-pref') === 'system') { applyTheme('system'); }
        });
    }

    /* ----------------------------------------------------------------------
       2. Reading size — shared across documents
       ---------------------------------------------------------------------- */
    var sizeSelect = $('#size-select');
    function applySize(size) {
        var valid = size === 'sm' || size === 'lg' ? size : 'md';
        root.setAttribute('data-size', valid);
        store.writeRaw(KEYS.size, valid);
        if (sizeSelect) { sizeSelect.value = valid; }
    }
    applySize(store.readRaw(KEYS.size, 'md'));
    if (sizeSelect) {
        sizeSelect.addEventListener('change', function () { applySize(sizeSelect.value); });
    }

    /* ----------------------------------------------------------------------
       3. Focus mode — shared across documents
       ---------------------------------------------------------------------- */
    var focusToggle = $('#focus-toggle');
    function applyFocus(on) {
        if (on) { root.setAttribute('data-focus', 'on'); } else { root.removeAttribute('data-focus'); }
        store.writeRaw(KEYS.focus, on ? '1' : '0');
        if (focusToggle) { focusToggle.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    }
    applyFocus(store.readRaw(KEYS.focus, '0') === '1');
    if (focusToggle) {
        focusToggle.addEventListener('click', function () {
            var next = root.getAttribute('data-focus') !== 'on';
            applyFocus(next);
            announce(next ? 'Focus mode on' : 'Focus mode off');
        });
    }

    /* ----------------------------------------------------------------------
       4. Sidebar (desktop collapse) and drawer (mobile)
       ---------------------------------------------------------------------- */
    var sidebar = $('#sidebar');
    var sidebarToggle = $('#sidebar-toggle');
    var backdrop = $('.backdrop');
    var desktopQuery = window.matchMedia('(min-width: 1024px)');
    var drawerReturnFocus = null;

    function setSidebarState(state) {
        root.setAttribute('data-sidebar', state);
        store.writeRaw(KEYS.sidebar, state);
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', state === 'open' ? 'true' : 'false'); }
    }

    function drawerIsOpen() { return root.getAttribute('data-drawer') === 'open'; }

    function openDrawer() {
        root.setAttribute('data-drawer', 'open');
        if (backdrop) { backdrop.hidden = false; }
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', 'true'); }
        drawerReturnFocus = document.activeElement;
        var first = $('.doc-list a, .nav-group__btn, .nav-link', sidebar);
        if (first) { first.focus(); }
    }

    function closeDrawer() {
        root.removeAttribute('data-drawer');
        if (backdrop) { backdrop.hidden = true; }
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', 'false'); }
        if (drawerReturnFocus && typeof drawerReturnFocus.focus === 'function') { drawerReturnFocus.focus(); }
        drawerReturnFocus = null;
    }

    setSidebarState(store.readRaw(KEYS.sidebar, 'open') === 'closed' ? 'closed' : 'open');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function () {
            if (desktopQuery.matches) {
                setSidebarState(root.getAttribute('data-sidebar') === 'closed' ? 'open' : 'closed');
            } else if (drawerIsOpen()) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }

    $$('[data-drawer-open]').forEach(function (btn) { btn.addEventListener('click', openDrawer); });
    $$('[data-drawer-close]').forEach(function (btn) { btn.addEventListener('click', closeDrawer); });

    if (typeof desktopQuery.addEventListener === 'function') {
        desktopQuery.addEventListener('change', function (event) { if (event.matches) { closeDrawer(); } });
    }

    /* Keep the drawer trapped while it is open on small screens. */
    if (sidebar) {
        sidebar.addEventListener('keydown', function (event) {
            if (event.key !== 'Tab' || !drawerIsOpen()) { return; }
            var items = $$('a[href], button, input, select, textarea', sidebar).filter(function (node) {
                return !node.disabled && node.offsetParent !== null;
            });
            if (!items.length) { return; }
            var first = items[0];
            var last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
    }

    /* Collapsible navigation groups, state persisted per document. */
    var groupState = store.readJSON(KEYS.groups, {});
    $$('[data-group-toggle]').forEach(function (btn) {
        var name = btn.getAttribute('data-group-toggle');
        if (groupState[name] === false) { btn.setAttribute('aria-expanded', 'false'); }
        btn.addEventListener('click', function () {
            var expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            groupState[name] = !expanded;
            store.writeJSON(KEYS.groups, groupState);
        });
    });

    /* Delegated in-page navigation: smooth scroll, close the mobile drawer.
       Cross-document links keep their default behaviour. */
    if (sidebar) {
        sidebar.addEventListener('click', function (event) {
            var link = event.target.closest('a.nav-link');
            if (!link) {
                if (event.target.closest('.doc-list a') && !desktopQuery.matches) { closeDrawer(); }
                return;
            }
            var id = (link.getAttribute('href') || '').replace('#', '');
            if (!document.getElementById(id)) { return; }
            event.preventDefault();
            if (!desktopQuery.matches && drawerIsOpen()) { closeDrawer(); }
            scrollToId(id);
            if (history.replaceState) { history.replaceState(null, '', '#' + id); }
        });
    }

    /* ----------------------------------------------------------------------
       5. Active section tracking and the on-this-page list
       ---------------------------------------------------------------------- */
    var navLinks = {};
    $$('.nav-link').forEach(function (link) {
        navLinks[(link.getAttribute('href') || '').replace('#', '')] = link;
    });

    var tocList = $('[data-toc-list]');
    var tocChapter = $('[data-toc-chapter]');

    function buildToc(id) {
        if (!tocList) { return; }
        var chapter = document.getElementById(id);
        if (!chapter) { return; }
        if (tocChapter) { tocChapter.textContent = chapterTitle(id); }
        clear(tocList);
        $$('h3[id]', chapter).forEach(function (heading) {
            var li = el('li');
            var link = el('a', null, heading.textContent.trim());
            link.href = '#' + heading.id;
            li.appendChild(link);
            tocList.appendChild(li);
        });
    }

    function setActiveChapter(id) {
        if (!id || id === activeChapterId) { return; }
        activeChapterId = id;
        Object.keys(navLinks).forEach(function (key) {
            navLinks[key].classList.toggle('is-active', key === id);
            if (key === id) { navLinks[key].setAttribute('aria-current', 'true'); }
            else { navLinks[key].removeAttribute('aria-current'); }
        });
        buildToc(id);
    }

    if ('IntersectionObserver' in window && chapters.length) {
        var visible = {};
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
            });
            var best = null;
            var bestRatio = 0;
            chapterIds.forEach(function (id) {
                if ((visible[id] || 0) > bestRatio) { bestRatio = visible[id]; best = id; }
            });
            if (best) { setActiveChapter(best); }
        }, { rootMargin: '-15% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6, 1] });
        chapters.forEach(function (c) { observer.observe(c.el); });
    }
    buildToc(activeChapterId);
    if (navLinks[activeChapterId]) { navLinks[activeChapterId].classList.add('is-active'); }

    /* ----------------------------------------------------------------------
       6. Scroll progress (rAF-throttled, passive)
       ---------------------------------------------------------------------- */
    var progressTexts = $$('[data-progress-text]');
    var progressBar = $('[data-progress-bar]');
    var toTop = $('#to-top');
    var ticking = false;
    var scrollPercent = 0;

    function updateProgress() {
        var scrollable = document.documentElement.scrollHeight - window.innerHeight;
        scrollPercent = scrollable > 0 ? Math.round((window.pageYOffset / scrollable) * 100) : 0;
        scrollPercent = Math.max(0, Math.min(100, scrollPercent));
        progressTexts.forEach(function (node) { node.textContent = scrollPercent + '%'; });
        if (progressBar) { progressBar.style.width = scrollPercent + '%'; }
        if (toTop) { toTop.hidden = window.pageYOffset < 600; }
        var dashScroll = $('[data-dash-scroll]');
        if (dashScroll) { dashScroll.textContent = scrollPercent + '%'; }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    if (toTop) {
        toTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
            var skip = $('.skip-link');
            if (skip) { skip.focus(); }
        });
    }

    /* ----------------------------------------------------------------------
       7. Bookmarks (per document)
       ---------------------------------------------------------------------- */
    var bookmarks = store.readJSON(KEYS.bookmarks, {});
    var bookmarkList = $('[data-bookmark-list]');
    var bookmarkEmpty = $('[data-bookmark-empty]');
    var bookmarkCount = $('[data-bookmark-count]');

    function renderBookmarks() {
        var ids = chapterIds.filter(function (id) { return bookmarks[id] === true; });
        if (bookmarkCount) { bookmarkCount.textContent = String(ids.length); }
        if (bookmarkEmpty) { bookmarkEmpty.hidden = ids.length > 0; }
        if (bookmarkList) {
            clear(bookmarkList);
            ids.forEach(function (id) {
                var li = el('li');
                var btn = el('button', null, chapterTitle(id));
                btn.type = 'button';
                btn.setAttribute('data-jump', id);
                li.appendChild(btn);
                bookmarkList.appendChild(li);
            });
        }
        $$('[data-bookmark]').forEach(function (btn) {
            var id = btn.getAttribute('data-bookmark');
            var on = bookmarks[id] === true;
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
            var icon = $('.pill-btn__icon', btn);
            var text = $('.pill-btn__text', btn);
            if (icon) { icon.textContent = on ? '★' : '☆'; }
            if (text) { text.textContent = on ? 'Bookmarked' : 'Bookmark'; }
        });
        updateNavFlags();
    }

    function toggleBookmark(id) {
        if (!id) { return; }
        if (bookmarks[id]) { delete bookmarks[id]; announce(chapterTitle(id) + ' removed from bookmarks'); }
        else { bookmarks[id] = true; announce(chapterTitle(id) + ' bookmarked'); }
        store.writeJSON(KEYS.bookmarks, bookmarks);
        renderBookmarks();
    }

    document.addEventListener('click', function (event) {
        var bookmarkBtn = event.target.closest('[data-bookmark]');
        if (bookmarkBtn) { toggleBookmark(bookmarkBtn.getAttribute('data-bookmark')); return; }
        var jump = event.target.closest('[data-jump]');
        if (jump) {
            if (!desktopQuery.matches && drawerIsOpen()) { closeDrawer(); }
            scrollToId(jump.getAttribute('data-jump'));
        }
    });

    /* ----------------------------------------------------------------------
       8. Chapter completion (per document)
       ---------------------------------------------------------------------- */
    var completion = store.readJSON(KEYS.complete, {});
    var completionBar = $('[data-completion-bar]');
    var completionText = $('[data-completion-text]');
    var completionCount = $('[data-completion-count]');

    function updateNavFlags() {
        $$('[data-nav-flag]').forEach(function (flag) {
            var id = flag.getAttribute('data-nav-flag');
            var marks = [];
            var label = [];
            if (completion[id]) { marks.push('✓'); label.push('completed'); }
            if (bookmarks[id]) { marks.push('★'); label.push('bookmarked'); }
            flag.textContent = marks.join(' ');
            if (label.length) { flag.setAttribute('title', label.join(', ')); }
            else { flag.removeAttribute('title'); }
        });
    }

    function renderCompletion() {
        var done = chapterIds.filter(function (id) { return completion[id] === true; }).length;
        var total = chapterIds.length || 1;
        var percent = Math.round((done / total) * 100);
        if (completionBar) { completionBar.style.width = percent + '%'; }
        if (completionText) { completionText.textContent = percent + '% complete'; }
        if (completionCount) { completionCount.textContent = ' — ' + done + ' of ' + chapterIds.length + ' chapters'; }
        $$('[data-complete]').forEach(function (box) {
            box.checked = completion[box.getAttribute('data-complete')] === true;
        });
        var dash = $('[data-dash-chapters]');
        if (dash) { dash.textContent = percent + '%'; }
        var dashNote = $('[data-dash-chapters-note]');
        if (dashNote) { dashNote.textContent = done + ' of ' + chapterIds.length + ' chapters marked complete'; }
        updateNavFlags();
    }

    document.addEventListener('change', function (event) {
        var box = event.target.closest('[data-complete]');
        if (!box) { return; }
        var id = box.getAttribute('data-complete');
        if (box.checked) { completion[id] = true; } else { delete completion[id]; }
        store.writeJSON(KEYS.complete, completion);
        renderCompletion();
        announce(chapterTitle(id) + (box.checked ? ' marked complete' : ' marked incomplete'));
    });

    /* ----------------------------------------------------------------------
       9. Personal notes with autosave (per document)
       ---------------------------------------------------------------------- */
    var notes = store.readJSON(KEYS.notes, {});
    var noteTimers = {};

    function renderNotes() {
        $$('[data-note]').forEach(function (area) {
            var id = area.getAttribute('data-note');
            area.value = typeof notes[id] === 'string' ? notes[id] : '';
            var status = $('[data-note-status="' + id + '"]');
            if (status) { status.textContent = ''; status.classList.remove('is-saved'); }
        });
    }

    document.addEventListener('input', function (event) {
        var area = event.target.closest('[data-note]');
        if (!area) { return; }
        var id = area.getAttribute('data-note');
        var status = $('[data-note-status="' + id + '"]');
        if (status) { status.classList.remove('is-saved'); status.textContent = 'Saving…'; }
        window.clearTimeout(noteTimers[id]);
        noteTimers[id] = window.setTimeout(function () {
            notes[id] = area.value;
            store.writeJSON(KEYS.notes, notes);
            if (status) {
                status.classList.add('is-saved');
                status.textContent = store.ok ? 'Saved in this browser' : 'Storage unavailable — notes are session-only';
            }
        }, 450);
    });

    /* ----------------------------------------------------------------------
       10. Active recall cards and weak-topic filter (per document)
       ---------------------------------------------------------------------- */
    var recallState = store.readJSON(KEYS.recall, {});
    var recallFilter = 'all';
    var recallCountEl = $('[data-recall-count]');
    var recallEmpty = $('[data-recall-empty]');
    var recallTotal = $$('[data-recall-card]').length;

    function recallLabel(state) {
        if (state === 'known') { return 'Known'; }
        if (state === 'revise') { return 'Needs revision'; }
        return 'Not attempted';
    }

    function renderRecall() {
        var shown = 0, known = 0, revise = 0;

        $$('[data-recall-card]').forEach(function (card) {
            var id = card.getAttribute('data-recall-card');
            var state = recallState[id] === 'known' || recallState[id] === 'revise' ? recallState[id] : 'none';
            if (state === 'known') { known += 1; }
            if (state === 'revise') { revise += 1; }

            card.classList.toggle('is-known', state === 'known');
            card.classList.toggle('is-revise', state === 'revise');

            var status = $('[data-recall-status="' + id + '"]', card);
            if (status) {
                status.textContent = recallLabel(state);
                status.classList.toggle('is-known', state === 'known');
                status.classList.toggle('is-revise', state === 'revise');
            }
            $$('[data-recall-action]', card).forEach(function (btn) {
                btn.setAttribute('aria-pressed', btn.getAttribute('data-recall-action') === state ? 'true' : 'false');
            });

            var match = recallFilter === 'all' || recallFilter === state;
            card.hidden = !match;
            if (match) { shown += 1; }
        });

        if (recallCountEl) {
            recallCountEl.textContent = 'Showing ' + shown + ' of ' + recallTotal + ' questions · '
                + (recallTotal - known - revise) + ' unreviewed · ' + known + ' known · ' + revise + ' need revision.';
        }
        if (recallEmpty) { recallEmpty.hidden = shown !== 0; }

        $$('[data-recall-filter]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-recall-filter') === recallFilter ? 'true' : 'false');
        });

        var dash = $('[data-dash-recall]');
        if (dash) { dash.textContent = known + ' / ' + recallTotal; }
        var dashNote = $('[data-dash-recall-note]');
        if (dashNote) { dashNote.textContent = revise + ' marked for revision'; }
    }

    document.addEventListener('click', function (event) {
        var action = event.target.closest('[data-recall-action]');
        if (action) {
            var id = action.getAttribute('data-recall-id');
            var value = action.getAttribute('data-recall-action');
            if (recallState[id] === value) { delete recallState[id]; } else { recallState[id] = value; }
            store.writeJSON(KEYS.recall, recallState);
            renderRecall();
            announce('Question ' + id.replace(/^q/, '') + ': ' + recallLabel(recallState[id] || 'none'));
            return;
        }
        var filter = event.target.closest('[data-recall-filter]');
        if (filter) { recallFilter = filter.getAttribute('data-recall-filter'); renderRecall(); return; }
        if (event.target.closest('[data-recall-reset]')) {
            recallState = {};
            store.writeJSON(KEYS.recall, recallState);
            recallFilter = 'all';
            renderRecall();
            announce('Active recall status cleared');
        }
    });

    /* ----------------------------------------------------------------------
       11. Timed practice cards (per document)
       ---------------------------------------------------------------------- */
    var practiceState = store.readJSON(KEYS.practice, {});
    var practiceTotal = $$('[data-practice-card]').length;
    var practiceCountEl = $('[data-practice-count]');
    var practiceFilter = 'all';

    function practiceLabel(state) {
        if (state === 'correct') { return 'Correct'; }
        if (state === 'incorrect') { return 'Incorrect'; }
        if (state === 'revise') { return 'Needs revision'; }
        return 'Not attempted';
    }

    function renderPractice() {
        if (!practiceTotal) { return; }
        var correct = 0, incorrect = 0, revise = 0, shown = 0;

        $$('[data-practice-card]').forEach(function (card) {
            var id = card.getAttribute('data-practice-card');
            var raw = practiceState[id];
            var state = raw === 'correct' || raw === 'incorrect' || raw === 'revise' ? raw : 'none';
            if (state === 'correct') { correct += 1; }
            if (state === 'incorrect') { incorrect += 1; }
            if (state === 'revise') { revise += 1; }

            card.classList.toggle('is-correct', state === 'correct');
            card.classList.toggle('is-incorrect', state === 'incorrect');
            card.classList.toggle('is-revise', state === 'revise');

            var status = $('[data-practice-status="' + id + '"]', card);
            if (status) {
                status.textContent = practiceLabel(state);
                status.classList.toggle('is-correct', state === 'correct');
                status.classList.toggle('is-incorrect', state === 'incorrect');
                status.classList.toggle('is-revise', state === 'revise');
            }
            $$('[data-practice-action]', card).forEach(function (btn) {
                btn.setAttribute('aria-pressed', btn.getAttribute('data-practice-action') === state ? 'true' : 'false');
            });

            var match = practiceFilter === 'all' || practiceFilter === state;
            card.hidden = !match;
            if (match) { shown += 1; }
        });

        if (practiceCountEl) {
            practiceCountEl.textContent = 'Showing ' + shown + ' of ' + practiceTotal + ' queries · '
                + correct + ' correct · ' + incorrect + ' incorrect · ' + revise + ' need revision.';
        }
        $$('[data-practice-filter]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-practice-filter') === practiceFilter ? 'true' : 'false');
        });

        var dash = $('[data-dash-practice]');
        if (dash) { dash.textContent = (correct + incorrect + revise) + ' / ' + practiceTotal; }
        var dashNote = $('[data-dash-practice-note]');
        if (dashNote) { dashNote.textContent = correct + ' answered correctly'; }
    }

    document.addEventListener('click', function (event) {
        var action = event.target.closest('[data-practice-action]');
        if (action) {
            var id = action.getAttribute('data-practice-id');
            var value = action.getAttribute('data-practice-action');
            if (practiceState[id] === value) { delete practiceState[id]; } else { practiceState[id] = value; }
            store.writeJSON(KEYS.practice, practiceState);
            renderPractice();
            announce('Query ' + id.replace(/^p/, '') + ': ' + practiceLabel(practiceState[id] || 'none'));
            return;
        }
        var pf = event.target.closest('[data-practice-filter]');
        if (pf) { practiceFilter = pf.getAttribute('data-practice-filter'); renderPractice(); return; }
        if (event.target.closest('[data-practice-reset]')) {
            practiceState = {};
            store.writeJSON(KEYS.practice, practiceState);
            practiceFilter = 'all';
            renderPractice();
            announce('Timed practice status cleared');
        }
    });

    /* Manual timer for the practice section. */
    (function initTimer() {
        var display = $('[data-timer-display]');
        if (!display) { return; }
        var startBtn = $('[data-timer-start]');
        var pauseBtn = $('[data-timer-pause]');
        var resetBtn = $('[data-timer-reset]');
        var seconds = 0;
        var handle = null;

        function paint() {
            var mm = String(Math.floor(seconds / 60)).padStart(2, '0');
            var ss = String(seconds % 60).padStart(2, '0');
            display.textContent = mm + ':' + ss;
        }
        function stop() {
            if (handle) { window.clearInterval(handle); handle = null; }
            if (startBtn) { startBtn.disabled = false; }
            if (pauseBtn) { pauseBtn.disabled = true; }
        }
        paint();
        if (pauseBtn) { pauseBtn.disabled = true; }

        if (startBtn) {
            startBtn.addEventListener('click', function () {
                if (handle) { return; }
                startBtn.disabled = true;
                if (pauseBtn) { pauseBtn.disabled = false; }
                handle = window.setInterval(function () { seconds += 1; paint(); }, 1000);
                announce('Timer started');
            });
        }
        if (pauseBtn) {
            pauseBtn.addEventListener('click', function () { stop(); announce('Timer paused at ' + display.textContent); });
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', function () { stop(); seconds = 0; paint(); announce('Timer reset'); });
        }
    }());

    /* ----------------------------------------------------------------------
       12. Copy controls for code, formulas and memory rules
       ---------------------------------------------------------------------- */
    function fallbackCopy(text, done) {
        var temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', 'readonly');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try { document.execCommand('copy'); done(); } catch (err) { announce('Copying is not supported in this browser'); }
        document.body.removeChild(temp);
    }

    function copyText(text, button) {
        function done() {
            button.classList.add('is-copied');
            var original = button.getAttribute('data-label') || 'Copy';
            button.textContent = 'Copied';
            announce('Copied to clipboard');
            window.setTimeout(function () {
                button.classList.remove('is-copied');
                button.textContent = original;
            }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
        } else {
            fallbackCopy(text, done);
        }
    }

    $$('.copyable').forEach(function (block) {
        var source = $('[data-copy-text]', block) || block;
        var button = el('button', 'copy-btn', 'Copy');
        button.type = 'button';
        button.setAttribute('data-label', 'Copy');
        button.setAttribute('aria-label', 'Copy this block to the clipboard');
        button.addEventListener('click', function () { copyText(source.textContent.trim(), button); });
        block.appendChild(button);
    });

    /* ----------------------------------------------------------------------
       13. Search — current document in full, other documents via the manifest
       ---------------------------------------------------------------------- */
    var searchModal = $('#search-modal');
    var searchInput = $('#search-input');
    var searchResults = $('[data-search-results]');
    var searchStatus = $('[data-search-status]');
    var searchReturnFocus = null;
    var searchIndex = [];

    function normalize(text) { return text.replace(/\s+/g, ' ').trim(); }

    function sectionText(heading) {
        var text = '';
        var node = heading.nextElementSibling;
        while (node && !/^H[23]$/.test(node.tagName)) {
            text += ' ' + node.textContent;
            node = node.nextElementSibling;
        }
        return normalize(text);
    }

    function manifestType(id) {
        if (!thisDoc) { return ''; }
        for (var i = 0; i < thisDoc.sections.length; i += 1) {
            if (thisDoc.sections[i].id === id) { return thisDoc.sections[i].type; }
        }
        return thisDoc.defaultType || '';
    }

    function buildSearchIndex() {
        var entries = [];
        chapters.forEach(function (chapter) {
            var type = chapter.type || manifestType(chapter.id);
            entries.push({
                id: chapter.id,
                title: chapter.title,
                chapter: chapter.title,
                type: type,
                text: normalize(chapter.el.textContent),
                url: ''
            });
            $$('h3[id]', chapter.el).forEach(function (heading) {
                entries.push({
                    id: heading.id,
                    title: normalize(heading.textContent),
                    chapter: chapter.title,
                    type: type,
                    text: sectionText(heading),
                    url: ''
                });
            });
        });
        /* Other documents: titles and short summaries only, no page fetch. */
        MANIFEST.forEach(function (doc) {
            if (doc.key === DOC_KEY) { return; }
            doc.sections.forEach(function (section) {
                entries.push({
                    id: section.id,
                    title: section.title,
                    chapter: doc.short,
                    type: section.type || doc.defaultType || '',
                    text: normalize(section.summary || ''),
                    url: doc.url
                });
            });
        });
        return entries;
    }

    function highlightInto(container, text, query) {
        var lower = text.toLowerCase();
        var needle = query.toLowerCase();
        var from = 0;
        var at = lower.indexOf(needle, from);
        if (at === -1) { container.textContent = text; return; }
        while (at !== -1) {
            container.appendChild(document.createTextNode(text.slice(from, at)));
            container.appendChild(el('mark', null, text.slice(at, at + query.length)));
            from = at + query.length;
            at = lower.indexOf(needle, from);
        }
        container.appendChild(document.createTextNode(text.slice(from)));
    }

    function snippetFor(text, query) {
        var at = text.toLowerCase().indexOf(query.toLowerCase());
        if (at === -1) { return text.slice(0, 140) + (text.length > 140 ? '…' : ''); }
        var start = Math.max(0, at - 60);
        var end = Math.min(text.length, at + query.length + 90);
        return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
    }

    function runSearch(query) {
        if (!searchResults) { return; }
        clear(searchResults);
        var trimmed = query.trim();

        if (trimmed.length < 2) {
            if (searchStatus) {
                searchStatus.textContent = 'Type at least two characters. This document is searched in full; '
                    + 'other documents are matched on section titles and summaries.';
            }
            return;
        }
        if (!searchIndex.length) { searchIndex = buildSearchIndex(); }

        var needle = trimmed.toLowerCase();
        var matches = [];
        searchIndex.forEach(function (entry) {
            var titleHit = entry.title.toLowerCase().indexOf(needle);
            var textHit = entry.text.toLowerCase().indexOf(needle);
            if (titleHit === -1 && textHit === -1) { return; }
            var score = (titleHit !== -1 ? 0 : 500) + (textHit === -1 ? 999 : textHit) + (entry.url ? 1500 : 0);
            matches.push({ entry: entry, score: score });
        });
        matches.sort(function (a, b) { return a.score - b.score; });
        matches = matches.slice(0, 24);

        if (!matches.length) {
            if (searchStatus) {
                searchStatus.textContent = 'No results for “' + trimmed + '”. Try a shorter term such as '
                    + '“HAVING”, “phantom”, “B+ tree” or “division”.';
            }
            return;
        }
        if (searchStatus) {
            searchStatus.textContent = matches.length + (matches.length === 1 ? ' result' : ' results')
                + ' for “' + trimmed + '”.';
        }

        matches.forEach(function (match) {
            var entry = match.entry;
            var li = el('li');
            var btn = el('button', 'sresult__btn');
            btn.type = 'button';
            btn.setAttribute('data-search-goto', entry.id);
            if (entry.url) { btn.setAttribute('data-search-doc', entry.url); }

            btn.appendChild(el('span', 'sresult__chapter', entry.chapter));

            var titleEl = el('span', 'sresult__title');
            highlightInto(titleEl, entry.title, trimmed);
            if (entry.type) { titleEl.appendChild(el('span', 'sresult__type', entry.type)); }
            btn.appendChild(titleEl);

            var snippetEl = el('span', 'sresult__snippet');
            highlightInto(snippetEl, snippetFor(entry.text, trimmed), trimmed);
            btn.appendChild(snippetEl);

            li.appendChild(btn);
            searchResults.appendChild(li);
        });
    }

    function openSearch() {
        if (!searchModal) { return; }
        searchReturnFocus = document.activeElement;
        searchModal.hidden = false;
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        runSearch('');
    }

    function closeSearch() {
        if (!searchModal || searchModal.hidden) { return; }
        searchModal.hidden = true;
        if (searchReturnFocus && typeof searchReturnFocus.focus === 'function') { searchReturnFocus.focus(); }
        searchReturnFocus = null;
    }

    var searchOpenBtn = $('#search-open');
    if (searchOpenBtn) { searchOpenBtn.addEventListener('click', openSearch); }
    $$('[data-search-close]').forEach(function (btn) { btn.addEventListener('click', closeSearch); });

    if (searchInput) {
        var searchTimer = null;
        searchInput.addEventListener('input', function () {
            window.clearTimeout(searchTimer);
            searchTimer = window.setTimeout(function () { runSearch(searchInput.value); }, 120);
        });
    }

    if (searchResults) {
        searchResults.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-search-goto]');
            if (!btn) { return; }
            var id = btn.getAttribute('data-search-goto');
            var url = btn.getAttribute('data-search-doc');
            closeSearch();
            if (url) { window.location.href = url + '#' + id; return; }
            scrollToId(id);
        });
    }

    if (searchModal) {
        searchModal.addEventListener('keydown', function (event) {
            if (event.key !== 'Tab') { return; }
            var focusables = $$('button, [href], input, select, textarea', searchModal).filter(function (node) {
                return !node.disabled && node.offsetParent !== null;
            });
            if (!focusables.length) { return; }
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
    }

    /* ----------------------------------------------------------------------
       14. Previous / next chapter navigation and keyboard shortcuts
       ---------------------------------------------------------------------- */
    function gotoChapter(direction) {
        var index = chapterIds.indexOf(activeChapterId);
        if (index === -1) { index = 0; }
        var next = direction === 'next' ? index + 1 : index - 1;
        if (next < 0 || next >= chapterIds.length) { return; }
        scrollToId(chapterIds[next]);
        announce(chapterTitle(chapterIds[next]));
    }

    $$('[data-goto]').forEach(function (btn) {
        btn.addEventListener('click', function () { gotoChapter(btn.getAttribute('data-goto')); });
    });

    function isTyping(target) {
        if (!target) { return false; }
        var tag = target.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    }

    document.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            openSearch();
            return;
        }
        if (event.key === 'Escape') {
            if (searchModal && !searchModal.hidden) { closeSearch(); return; }
            if (drawerIsOpen()) { closeDrawer(); return; }
            return;
        }
        if (isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) { return; }

        switch (event.key.toLowerCase()) {
            case 't': cycleTheme(); break;
            case 'f':
                applyFocus(root.getAttribute('data-focus') !== 'on');
                announce(root.getAttribute('data-focus') === 'on' ? 'Focus mode on' : 'Focus mode off');
                break;
            case 'b': toggleBookmark(activeChapterId); break;
            case 'n': gotoChapter('next'); break;
            case 'p': gotoChapter('prev'); break;
            default: break;
        }
    });

    /* ----------------------------------------------------------------------
       15. Normalization decision tool (document 1)
       ---------------------------------------------------------------------- */
    var nfOutput = $('[data-nf-output]');

    function readRadio(name) {
        var checked = $('input[name="' + name + '"]:checked');
        return checked ? checked.value : null;
    }

    function renderNfResult(verdict, pass, lines) {
        if (!nfOutput) { return; }
        clear(nfOutput);
        var badge = el('p', 'tool__verdict ' + (pass ? 'is-pass' : 'is-fail'), 'Likely highest normal form: ' + verdict);
        nfOutput.appendChild(badge);
        var list = el('ul', 'tool__list');
        lines.forEach(function (line) { list.appendChild(el('li', null, line)); });
        nfOutput.appendChild(list);
        announce('Result: ' + verdict);
    }

    var nfEvaluate = $('[data-nf-evaluate]');
    if (nfEvaluate) {
        nfEvaluate.addEventListener('click', function () {
            var q1 = readRadio('nfq1');
            if (!q1) {
                renderNfResult('Not determined', false, ['Answer question 1 to begin: a relation must be in 1NF before any higher form can be checked.']);
                return;
            }
            if (q1 === 'no') {
                renderNfResult('Not 1NF', false, [
                    'Rule failed: atomicity. At least one attribute holds multiple values or a repeating group.',
                    'Fix: move the repeating group into a separate relation keyed by the original key plus the repeating attribute.',
                    'No higher normal form can be claimed until 1NF holds.'
                ]);
                return;
            }
            var q2 = readRadio('nfq2');
            if (!q2) { renderNfResult('1NF (at least)', false, ['Answer question 2 (partial dependency) to test 2NF.']); return; }
            if (q2 === 'yes') {
                renderNfResult('1NF', false, [
                    'Rule failed: 2NF. A non-prime attribute depends on part of a candidate key, which is a partial dependency.',
                    'Fix: project the partially dependent attributes out with the subset of the key that determines them.',
                    'Remember that partial dependency is only possible when a candidate key is composite.'
                ]);
                return;
            }
            var q3 = readRadio('nfq3');
            if (!q3) { renderNfResult('2NF (at least)', false, ['Answer question 3 (non-super-key determining a non-prime attribute) to test 3NF.']); return; }
            if (q3 === 'yes') {
                renderNfResult('2NF', false, [
                    'Rule failed: 3NF. A determinant that is not a super key determines a non-prime attribute.',
                    'Formal 3NF test: for every non-trivial X → A, X must be a super key or A must be prime. Both conditions fail here.',
                    'Fix: decompose so the determinant becomes the key of its own relation.'
                ]);
                return;
            }
            var q4 = readRadio('nfq4');
            if (!q4) { renderNfResult('3NF (at least)', false, ['Answer question 4 (any non-super-key determinant) to test BCNF.']); return; }
            if (q4 === 'yes') {
                renderNfResult('3NF', false, [
                    'Rule failed: BCNF. A non-super-key determines an attribute non-trivially.',
                    'BCNF has no prime-attribute exception, so the dependency is allowed by 3NF but not by BCNF.',
                    'A BCNF decomposition can be made lossless, but it may not preserve every dependency.'
                ]);
                return;
            }
            renderNfResult('BCNF', true, [
                'Every non-trivial determinant you identified is a super key, so the relation satisfies BCNF.',
                'BCNF implies 3NF, 2NF and 1NF.',
                'If a decomposition was applied, still verify the lossless-join condition on the common attributes.'
            ]);
        });
    }

    var nfClear = $('[data-nf-clear]');
    if (nfClear) {
        nfClear.addEventListener('click', function () {
            $$('#normal-form-tool input[type="radio"]').forEach(function (radio) { radio.checked = false; });
            if (nfOutput) {
                clear(nfOutput);
                nfOutput.appendChild(el('p', 'tool__placeholder',
                    'Answers cleared. Answer the questions above, then select Evaluate normal form.'));
            }
        });
    }

    /* ----------------------------------------------------------------------
       16. Candidate-key practice widget (document 1)
       ---------------------------------------------------------------------- */
    var CK_EXAMPLES = [
        {
            relation: 'R(A, B, C, D, E)',
            attributes: ['A', 'B', 'C', 'D', 'E'],
            fds: [
                { left: ['A'], right: ['B'] },
                { left: ['B'], right: ['C'] },
                { left: ['A', 'C'], right: ['D'] },
                { left: ['D'], right: ['E'] }
            ],
            fdText: 'A → B, B → C, AC → D, D → E',
            keys: [['A']]
        },
        {
            relation: 'R(A, B, C, D)',
            attributes: ['A', 'B', 'C', 'D'],
            fds: [
                { left: ['A'], right: ['B'] },
                { left: ['B'], right: ['A'] },
                { left: ['C'], right: ['D'] }
            ],
            fdText: 'A → B, B → A, C → D',
            keys: [['A', 'C'], ['B', 'C']]
        },
        {
            relation: 'R(Student, Course, Instructor)',
            attributes: ['Student', 'Course', 'Instructor'],
            fds: [
                { left: ['Student', 'Course'], right: ['Instructor'] },
                { left: ['Instructor'], right: ['Course'] }
            ],
            fdText: '{Student, Course} → Instructor, Instructor → Course',
            keys: [['Student', 'Course'], ['Student', 'Instructor']]
        }
    ];

    var ckSelect = $('[data-ck-example]');
    var ckRelation = $('[data-ck-relation]');
    var ckFds = $('[data-ck-fds]');
    var ckForm = $('[data-ck-form]');
    var ckInput = $('[data-ck-input]');
    var ckOutput = $('[data-ck-output]');
    var ckIndex = 0;

    function currentExample() { return CK_EXAMPLES[ckIndex] || CK_EXAMPLES[0]; }

    function renderExample() {
        if (!ckRelation && !ckFds && !ckOutput) { return; }
        var ex = currentExample();
        if (ckRelation) { ckRelation.textContent = ex.relation; }
        if (ckFds) { ckFds.textContent = ex.fdText; }
        if (ckInput) { ckInput.value = ''; }
        if (ckOutput) {
            clear(ckOutput);
            ckOutput.appendChild(el('p', 'tool__placeholder',
                'Enter a proposed key and select Check key to see the closure and minimality analysis.'));
        }
    }

    function parseAttributes(raw, attributes) {
        var tokens = raw.replace(/[{}]/g, ' ').split(/[\s,;+]+/).filter(Boolean);
        var resolved = [];
        var unknown = [];
        tokens.forEach(function (token) {
            var match = null;
            attributes.forEach(function (attr) {
                if (attr.toLowerCase() === token.toLowerCase()) { match = attr; }
            });
            if (match) { if (resolved.indexOf(match) === -1) { resolved.push(match); } }
            else { unknown.push(token); }
        });
        return { attrs: resolved, unknown: unknown };
    }

    function closureOf(set, fds) {
        var result = set.slice();
        var changed = true;
        while (changed) {
            changed = false;
            fds.forEach(function (fd) {
                var covered = fd.left.every(function (attr) { return result.indexOf(attr) !== -1; });
                if (!covered) { return; }
                fd.right.forEach(function (attr) {
                    if (result.indexOf(attr) === -1) { result.push(attr); changed = true; }
                });
            });
        }
        return result;
    }

    function isSuperKey(set, ex) {
        var closure = closureOf(set, ex.fds);
        return ex.attributes.every(function (attr) { return closure.indexOf(attr) !== -1; });
    }

    function setLabel(set) { return '{' + set.join(', ') + '}'; }

    function ckLine(parent, text, strongPrefix) {
        var p = el('p');
        if (strongPrefix) { p.appendChild(el('strong', null, strongPrefix + ' ')); }
        p.appendChild(document.createTextNode(text));
        parent.appendChild(p);
        return p;
    }

    if (ckForm) {
        ckForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!ckOutput || !ckInput) { return; }
            var ex = currentExample();
            clear(ckOutput);

            var parsed = parseAttributes(ckInput.value, ex.attributes);
            if (!parsed.attrs.length) {
                ckLine(ckOutput, 'No recognised attribute was found. Use names from ' + ex.relation
                    + ', separated by commas or spaces.', 'Input problem:');
                announce('Input not recognised');
                return;
            }
            if (parsed.unknown.length) {
                ckLine(ckOutput, 'Ignored unrecognised token(s): ' + parsed.unknown.join(', ') + '.', 'Note:');
            }

            var proposed = parsed.attrs;
            var closure = closureOf(proposed, ex.fds);
            var superKey = ex.attributes.every(function (attr) { return closure.indexOf(attr) !== -1; });

            var redundant = [];
            if (superKey && proposed.length > 1) {
                proposed.forEach(function (attr) {
                    var subset = proposed.filter(function (other) { return other !== attr; });
                    if (subset.length && isSuperKey(subset, ex)) { redundant.push(attr); }
                });
            }
            var minimal = superKey && redundant.length === 0;

            var badge = el('p', 'tool__verdict ' + (minimal ? 'is-pass' : 'is-fail'),
                minimal ? 'Correct: this is a candidate key'
                    : (superKey ? 'Super key, but not minimal' : 'Not a super key'));
            ckOutput.appendChild(badge);

            ckLine(ckOutput, setLabel(proposed) + '⁺ = ' + setLabel(closure) + '.', 'Closure:');

            if (!superKey) {
                var missing = ex.attributes.filter(function (attr) { return closure.indexOf(attr) === -1; });
                ckLine(ckOutput, 'The closure does not reach ' + missing.join(', ')
                    + ', so the set cannot identify every tuple.', 'Why it fails:');
            } else if (!minimal) {
                ckLine(ckOutput, 'Removing ' + redundant.join(' or ') + ' still yields a super key, so the set is not '
                    + 'minimal. A candidate key must lose uniqueness when any attribute is dropped.', 'Minimality:');
            } else {
                ckLine(ckOutput, 'The closure covers every attribute and no proper subset does, so both uniqueness '
                    + 'and minimality hold.', 'Minimality:');
            }

            ckLine(ckOutput, ex.keys.map(setLabel).join(' and ') + '.', 'Accepted candidate key(s) for this example:');
            announce(badge.textContent);
        });
    }

    var ckReveal = $('[data-ck-reveal]');
    if (ckReveal) {
        ckReveal.addEventListener('click', function () {
            if (!ckOutput) { return; }
            var ex = currentExample();
            clear(ckOutput);
            ckLine(ckOutput, ex.keys.map(setLabel).join(' and ') + '.', 'Accepted candidate key(s):');
            ckLine(ckOutput, 'Each listed key has a closure equal to all attributes of ' + ex.relation
                + ', and no proper subset of it is a super key.', 'Reasoning:');
        });
    }

    if (ckSelect) {
        ckSelect.addEventListener('change', function () {
            var value = parseInt(ckSelect.value, 10);
            ckIndex = isNaN(value) || value < 0 || value >= CK_EXAMPLES.length ? 0 : value;
            renderExample();
        });
    }

    /* ======================================================================
       17. SQL-document tools. Each one initialises only if its hook exists.
       ====================================================================== */

    /* --- 17.1 SQL logical-order trainer --------------------------------- */
    (function orderTrainer() {
        var host = $('[data-order-trainer]');
        if (!host) { return; }
        var output = $('[data-order-output]');
        var CLAUSES = [
            { key: 'from', label: 'FROM / JOIN', why: 'Source tables are identified and combined first.' },
            { key: 'on', label: 'ON', why: 'The join predicate is applied while rows are being matched.' },
            { key: 'where', label: 'WHERE', why: 'Individual rows are filtered before any grouping happens.' },
            { key: 'group', label: 'GROUP BY', why: 'Surviving rows are collapsed into groups.' },
            { key: 'having', label: 'HAVING', why: 'Whole groups are filtered, so aggregates are available here.' },
            { key: 'select', label: 'SELECT', why: 'Output expressions and aliases are produced at this point.' },
            { key: 'distinct', label: 'DISTINCT', why: 'Duplicate output rows are removed after SELECT builds them.' },
            { key: 'order', label: 'ORDER BY', why: 'Sorting happens on the finished result, so SELECT aliases work.' },
            { key: 'limit', label: 'LIMIT / FETCH', why: 'Row restriction is applied last, after ordering.' }
        ];
        var ORDER = CLAUSES.map(function (c) { return c.key; });

        var pool = shuffle(CLAUSES);
        var poolNote = $('[data-order-pool]');
        if (poolNote) {
            poolNote.textContent = 'Shuffled clauses: ' + pool.map(function (c) { return c.label; }).join(' · ');
        }

        var list = el('ol', 'tool__list');
        list.style.paddingLeft = '1.4rem';
        ORDER.forEach(function (unused, index) {
            var li = el('li');
            var field = el('div', 'field');
            var label = el('label', null, 'Step ' + (index + 1));
            var id = 'order-step-' + (index + 1);
            label.setAttribute('for', id);
            var select = el('select', 'select select--block');
            select.id = id;
            select.setAttribute('data-order-slot', String(index));
            select.appendChild(new Option('Choose a clause', ''));
            pool.forEach(function (clause) { select.appendChild(new Option(clause.label, clause.key)); });
            field.appendChild(label);
            field.appendChild(select);
            var mark = el('span', 'quiz__mark');
            mark.setAttribute('data-order-mark', String(index));
            mark.hidden = true;
            field.appendChild(mark);
            li.appendChild(field);
            list.appendChild(li);
        });
        host.appendChild(list);

        function clauseByKey(key) {
            for (var i = 0; i < CLAUSES.length; i += 1) { if (CLAUSES[i].key === key) { return CLAUSES[i]; } }
            return null;
        }

        var checkBtn = $('[data-order-check]');
        if (checkBtn) {
            checkBtn.addEventListener('click', function () {
                var correct = 0;
                var blank = 0;
                $$('[data-order-slot]', host).forEach(function (select) {
                    var index = parseInt(select.getAttribute('data-order-slot'), 10);
                    var mark = $('[data-order-mark="' + index + '"]', host);
                    var expected = ORDER[index];
                    var clause = clauseByKey(expected);
                    if (!mark) { return; }
                    mark.hidden = false;
                    mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                    if (!select.value) {
                        blank += 1;
                        mark.classList.add('is-blank');
                        mark.textContent = 'step ' + (index + 1) + ' is ' + clause.label + '. ' + clause.why;
                    } else if (select.value === expected) {
                        correct += 1;
                        mark.classList.add('is-correct');
                        mark.textContent = clause.why;
                    } else {
                        mark.classList.add('is-incorrect');
                        mark.textContent = 'step ' + (index + 1) + ' is ' + clause.label + '. ' + clause.why;
                    }
                });
                if (output) {
                    clear(output);
                    var badge = el('p', 'tool__verdict ' + (correct === ORDER.length ? 'is-pass' : 'is-fail'),
                        correct + ' of ' + ORDER.length + ' positions correct');
                    output.appendChild(badge);
                    output.appendChild(el('p', null, 'The full logical processing order is FROM/JOIN, ON, WHERE, '
                        + 'GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, then LIMIT or FETCH. This is why a SELECT '
                        + 'alias is generally not available in WHERE at the same query level, while ORDER BY can '
                        + 'usually use it.'));
                    if (blank) { output.appendChild(el('p', null, blank + ' step(s) were left unanswered.')); }
                }
                announce(correct + ' of ' + ORDER.length + ' positions correct');
            });
        }

        var resetBtn = $('[data-order-reset]');
        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                $$('[data-order-slot]', host).forEach(function (select) { select.value = ''; });
                $$('[data-order-mark]', host).forEach(function (mark) {
                    mark.hidden = true;
                    mark.textContent = '';
                    mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                });
                if (output) {
                    clear(output);
                    output.appendChild(el('p', 'tool__placeholder', 'Answers cleared. Choose a clause for each step, '
                        + 'then select Check order.'));
                }
                announce('Trainer reset');
            });
        }
    }());

    /* --- 17.2 Join row-count calculator -------------------------------- */
    (function joinCalculator() {
        var form = $('[data-join-form]');
        if (!form) { return; }
        var output = $('[data-join-output]');
        var freqA = $('#join-freq-a');
        var freqB = $('#join-freq-b');

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!output) { return; }
            clear(output);

            var a = freqA ? Number(freqA.value) : NaN;
            var b = freqB ? Number(freqB.value) : NaN;
            var typeInput = $('input[name="join-type"]:checked', form);
            var type = typeInput ? typeInput.value : 'inner';

            var problems = [];
            if (freqA && (freqA.value === '' || !isFinite(a) || a < 0 || Math.floor(a) !== a)) {
                problems.push('Frequency in table A must be a whole number of 0 or more.');
            }
            if (freqB && (freqB.value === '' || !isFinite(b) || b < 0 || Math.floor(b) !== b)) {
                problems.push('Frequency in table B must be a whole number of 0 or more.');
            }
            if (problems.length) {
                problems.forEach(function (text) { output.appendChild(el('p', 'tool__error', text)); });
                announce('Input rejected: ' + problems[0]);
                return;
            }

            var inner = a * b;
            var rows = inner;
            var explanation;

            if (type === 'left') {
                rows = b === 0 ? a : inner;
                explanation = b === 0
                    ? 'No matching row exists in table B, so each of the ' + a + ' left row(s) is preserved once with '
                    + 'NULL-extended right-side columns. A left join output count is therefore never smaller than the '
                    + 'left-table count.'
                    : 'Each of the ' + a + ' left row(s) matches ' + b + ' right row(s), so this key multiplies to '
                    + inner + ' row(s). Unmatched left rows would still appear once with NULL right-side columns.';
            } else {
                explanation = inner === 0
                    ? 'One side has no row for this key, so an inner join contributes nothing for it. Unmatched rows '
                    + 'are discarded by an inner join.'
                    : 'Each of the ' + a + ' row(s) in A pairs with each of the ' + b + ' row(s) in B, so the key '
                    + 'contributes ' + a + ' × ' + b + ' = ' + inner + ' row(s).';
            }

            output.appendChild(el('p', 'tool__verdict is-pass',
                'Rows contributed by this key: ' + rows));
            output.appendChild(el('p', null, explanation));
            output.appendChild(el('p', null, 'Total join size is the sum of this product across every distinct key '
                + 'value, which is why duplicate join keys multiply the result rather than adding to it.'));
            announce('Rows contributed by this key: ' + rows);
        });

        var resetBtn = $('[data-join-reset]');
        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                form.reset();
                if (output) {
                    clear(output);
                    output.appendChild(el('p', 'tool__placeholder',
                        'Enter both frequencies and select Calculate rows.'));
                }
            });
        }
    }());

    /* --- 17.3 NULL and COUNT simulator --------------------------------- */
    (function nullSimulator() {
        var host = $('[data-null-sim]');
        if (!host) { return; }
        var output = $('[data-null-output]');

        /* Sample data exactly as supplied in the notes. */
        var EMP = [
            { id: 1, name: 'Amit', dept: 10, bonus: 5000 },
            { id: 2, name: 'Neha', dept: 20, bonus: null },
            { id: 3, name: 'Ravi', dept: 10, bonus: 7000 },
            { id: 4, name: 'Simran', dept: 30, bonus: null },
            { id: 5, name: 'Kabir', dept: null, bonus: 3000 }
        ];

        var EXPR = [
            {
                key: 'count-star', label: 'COUNT(*)',
                run: function () { return EMP.length; },
                why: 'COUNT(*) counts rows, so every one of the 5 rows is counted even where a column holds NULL.'
            },
            {
                key: 'count-dept', label: 'COUNT(DepartmentID)',
                run: function () { return EMP.filter(function (r) { return r.dept !== null; }).length; },
                why: 'COUNT(column) counts only non-NULL values. Kabir has a NULL DepartmentID, so 4 rows qualify.'
            },
            {
                key: 'count-bonus', label: 'COUNT(Bonus)',
                run: function () { return EMP.filter(function (r) { return r.bonus !== null; }).length; },
                why: 'Neha and Simran have a NULL Bonus, so only the 3 non-NULL bonuses are counted.'
            },
            {
                key: 'avg-bonus', label: 'AVG(Bonus)',
                run: function () {
                    var vals = EMP.filter(function (r) { return r.bonus !== null; }).map(function (r) { return r.bonus; });
                    var sum = vals.reduce(function (a, b) { return a + b; }, 0);
                    return sum / vals.length;
                },
                why: 'The aggregate ignores NULL entirely, so the denominator is 3, not 5: 15000 ÷ 3 = 5000.'
            },
            {
                key: 'avg-coalesce', label: 'AVG(COALESCE(Bonus, 0))',
                run: function () {
                    var sum = EMP.reduce(function (a, r) { return a + (r.bonus === null ? 0 : r.bonus); }, 0);
                    return sum / EMP.length;
                },
                why: 'COALESCE turns each NULL into 0, so those rows now participate and the denominator becomes 5: '
                    + '15000 ÷ 5 = 3000.'
            }
        ];

        var wrap = el('div', 'tool__actions');
        EXPR.forEach(function (item) {
            var btn = el('button', 'chip-btn', item.label);
            btn.type = 'button';
            btn.setAttribute('data-null-expr', item.key);
            wrap.appendChild(btn);
        });
        var allBtn = el('button', 'btn btn--primary', 'Compare all five');
        allBtn.type = 'button';
        allBtn.setAttribute('data-null-expr', 'all');
        wrap.appendChild(allBtn);
        host.appendChild(wrap);

        function renderRows(items) {
            clear(output);
            var table = el('table');
            var thead = el('thead');
            var hrow = el('tr');
            ['Expression', 'Result'].forEach(function (text) {
                var th = el('th', null, text);
                th.scope = 'col';
                hrow.appendChild(th);
            });
            thead.appendChild(hrow);
            table.appendChild(thead);
            var tbody = el('tbody');
            items.forEach(function (item) {
                var tr = el('tr');
                var th = el('th');
                th.scope = 'row';
                th.appendChild(el('code', null, item.label));
                var td = el('td', 'num', String(item.run()));
                tr.appendChild(th);
                tr.appendChild(td);
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            var region = el('div', 'table-wrap');
            region.setAttribute('tabindex', '0');
            region.setAttribute('role', 'region');
            region.setAttribute('aria-label', 'NULL and COUNT simulator results');
            region.appendChild(table);
            output.appendChild(region);
            items.forEach(function (item) {
                var p = el('p');
                p.appendChild(el('strong', null, item.label + ' — '));
                p.appendChild(document.createTextNode(item.why));
                output.appendChild(p);
            });
        }

        host.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-null-expr]');
            if (!btn || !output) { return; }
            var key = btn.getAttribute('data-null-expr');
            if (key === 'all') { renderRows(EXPR); announce('All five expressions compared'); return; }
            var picked = EXPR.filter(function (item) { return item.key === key; });
            renderRows(picked);
            announce(picked[0].label + ' is ' + picked[0].run());
        });
    }());

    /* --- 17.4 Isolation-level matrix ----------------------------------- */
    (function isolationMatrix() {
        var table = $('[data-iso-table]');
        if (!table) { return; }
        var selects = $$('[data-iso-anomaly]');
        var output = $('[data-iso-output]');

        var INFO = {
            dirty: {
                label: 'Dirty read',
                prevented: ['Read Committed', 'Repeatable Read', 'Serializable'],
                note: 'A dirty read means reading a value written by a transaction that has not committed. '
                    + 'Read Uncommitted allows it; every higher standard level prevents it.'
            },
            nonrepeatable: {
                label: 'Non-repeatable read',
                prevented: ['Repeatable Read', 'Serializable'],
                note: 'The same row is read twice and another committed transaction changed it in between. '
                    + 'Read Committed still permits this; Repeatable Read and Serializable prevent it.'
            },
            phantom: {
                label: 'Phantom read',
                prevented: ['Serializable'],
                note: 'The set of rows matching a predicate changes because another transaction inserted or deleted '
                    + 'rows. By the standard definition only Serializable prevents phantoms; Repeatable Read may '
                    + 'still allow them.'
            }
        };

        function apply(key) {
            var info = INFO[key];
            $$('tbody tr', table).forEach(function (row) {
                var level = row.getAttribute('data-iso-level') || '';
                var on = !!info && info.prevented.indexOf(level) !== -1;
                row.classList.toggle('is-highlight', on);
            });
            if (!output) { return; }
            clear(output);
            if (!info) {
                output.appendChild(el('p', 'tool__placeholder', 'Choose an anomaly to highlight the levels that '
                    + 'prevent it.'));
                return;
            }
            output.appendChild(el('p', 'tool__verdict is-pass',
                info.label + ' prevented by: ' + info.prevented.join(', ')));
            output.appendChild(el('p', null, info.note));
            output.appendChild(el('p', null, 'Highlighted rows are also marked in the Prevents column, so the '
                + 'information is not carried by colour alone.'));
            announce(info.label + ' prevented by ' + info.prevented.join(', '));
        }

        selects.forEach(function (control) {
            control.addEventListener('change', function () { apply(control.value); });
        });
        var clearBtn = $('[data-iso-clear]');
        if (clearBtn) {
            clearBtn.addEventListener('click', function () {
                selects.forEach(function (control) { control.value = ''; });
                apply('');
            });
        }
    }());

    /* --- 17.5 Lock-compatibility quiz ---------------------------------- */
    (function lockQuiz() {
        var host = $('[data-lock-quiz]');
        if (!host) { return; }
        var prompt = $('[data-lock-prompt]');
        var output = $('[data-lock-output]');

        var CASES = [
            {
                held: 'shared', want: 'shared', compatible: true,
                why: 'Two shared locks may coexist because both transactions only read the item, and reads do not '
                    + 'conflict with reads.'
            },
            {
                held: 'shared', want: 'exclusive', compatible: false,
                why: 'An exclusive lock request must wait while a shared lock is held, because a write conflicts with '
                    + 'a concurrent read.'
            },
            {
                held: 'exclusive', want: 'shared', compatible: false,
                why: 'A shared lock cannot be granted while an exclusive lock is held, because the reader could see a '
                    + 'value the writer has not finalised.'
            },
            {
                held: 'exclusive', want: 'exclusive', compatible: false,
                why: 'Two exclusive locks on the same item are never compatible; write-write is a conflicting pair.'
            }
        ];
        var current = null;

        function name(kind) { return kind === 'shared' ? 'shared (S)' : 'exclusive (X)'; }

        function nextQuestion() {
            current = CASES[Math.floor(Math.random() * CASES.length)];
            if (prompt) {
                prompt.textContent = 'Transaction T1 already holds a ' + name(current.held)
                    + ' lock on item A. Transaction T2 now requests a ' + name(current.want)
                    + ' lock on the same item. Is the request compatible?';
            }
            if (output) {
                clear(output);
                output.appendChild(el('p', 'tool__placeholder', 'Choose Compatible or Not compatible.'));
            }
            $$('[data-lock-answer]', host).forEach(function (btn) { btn.setAttribute('aria-pressed', 'false'); });
        }

        host.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-lock-answer]');
            if (!btn || !current) { return; }
            var said = btn.getAttribute('data-lock-answer') === 'yes';
            var right = said === current.compatible;
            if (output) {
                clear(output);
                output.appendChild(el('p', 'tool__verdict ' + (right ? 'is-pass' : 'is-fail'),
                    (right ? 'Correct' : 'Incorrect') + ' — the request is '
                    + (current.compatible ? 'compatible' : 'not compatible')));
                output.appendChild(el('p', null, current.why));
            }
            btn.setAttribute('aria-pressed', 'true');
            announce((right ? 'Correct. ' : 'Incorrect. ') + current.why);
        });

        var nextBtn = $('[data-lock-next]');
        if (nextBtn) { nextBtn.addEventListener('click', nextQuestion); }
        nextQuestion();
    }());

    /* --- 17.6 Index recommender ---------------------------------------- */
    (function indexRecommender() {
        var select = $('[data-index-scenario]');
        if (!select) { return; }
        var output = $('[data-index-output]');

        var SCENARIOS = {
            equality: {
                title: 'Equality lookup on a highly selective column',
                verdict: 'Hash index, or a B+ tree if range and ordering are also needed',
                why: 'A hash index gives excellent average-case equality lookup. A B+ tree also handles equality well, '
                    + 'so it is the safer single choice when the same column is used for ranges or sorting too.'
            },
            range: {
                title: 'Range query such as BETWEEN or a date window',
                verdict: 'B+ tree',
                why: 'Hash values are not ordered, so a hash index cannot serve ranges. A B+ tree keeps keys in order '
                    + 'and links its leaves, which makes range scans efficient.'
            },
            ordered: {
                title: 'Ordered traversal for ORDER BY or grouped output',
                verdict: 'B+ tree',
                why: 'Linked leaf nodes allow sequential access in key order, so sorting work can be avoided. A hash '
                    + 'index offers no ordered traversal.'
            },
            small: {
                title: 'Very small table',
                verdict: 'Index may not be useful',
                why: 'When the whole table occupies very few pages, reading it directly can be cheaper than the extra '
                    + 'index lookup, and the index still costs storage and write overhead.'
            },
            lowcard: {
                title: 'Frequently updated column with few distinct values',
                verdict: 'Index may not be useful',
                why: 'Low cardinality means the predicate is not selective, so most rows still qualify. Frequent '
                    + 'updates additionally force index maintenance on every write.'
            },
            composite: {
                title: 'Composite index used without its leading column',
                verdict: 'Composite B-tree, but reorder or add a separate index',
                why: 'By the leftmost-prefix rule, an index on (DepartmentID, Salary) supports DepartmentID alone and '
                    + 'DepartmentID with Salary. A predicate on Salary alone cannot use the composite ordering '
                    + 'effectively, so a different leading column or an additional index is needed.'
            }
        };

        select.addEventListener('change', function () {
            if (!output) { return; }
            clear(output);
            var picked = SCENARIOS[select.value];
            if (!picked) {
                output.appendChild(el('p', 'tool__placeholder', 'Choose a scenario to see an exam-focused '
                    + 'recommendation.'));
                return;
            }
            output.appendChild(el('p', 'tool__verdict is-pass', 'Recommendation: ' + picked.verdict));
            var p = el('p');
            p.appendChild(el('strong', null, picked.title + ' — '));
            p.appendChild(document.createTextNode(picked.why));
            output.appendChild(p);
            announce('Recommendation: ' + picked.verdict);
        });
    }());

    /* --- 17.7 Concurrency-anomaly classifier --------------------------- */
    (function anomalyClassifier() {
        var host = $('[data-anomaly-quiz]');
        if (!host) { return; }
        var prompt = $('[data-anomaly-prompt]');
        var output = $('[data-anomaly-output]');
        var select = $('[data-anomaly-answer]');

        var ITEMS = [
            {
                text: 'Balance is 1000. T1 reads 1000 and T2 reads 1000. T1 writes 900, then T2 writes 1200.',
                answer: 'lost-update',
                why: 'Both transactions read the same original value, so T2 overwrites the update made by T1. That '
                    + 'is a lost update.'
            },
            {
                text: 'T1 updates a balance to 500 without committing. T2 reads 500. T1 then rolls back.',
                answer: 'dirty-read',
                why: 'T2 read a value that was never committed, so it used data that logically never existed. That '
                    + 'is a dirty read.'
            },
            {
                text: 'T1 reads a salary of 50000. T2 changes it to 60000 and commits. T1 reads the same row again '
                    + 'and sees 60000.',
                answer: 'non-repeatable-read',
                why: 'A single row gave two different committed values inside one transaction, which is a '
                    + 'non-repeatable read.'
            },
            {
                text: 'T1 runs SELECT COUNT(*) FROM Employee WHERE Salary > 50000. T2 inserts a matching row and '
                    + 'commits. T1 repeats the query and gets a larger count.',
                answer: 'phantom-read',
                why: 'The set of rows satisfying the predicate changed, not the contents of one row, so this is a '
                    + 'phantom read.'
            },
            {
                text: 'T1 is summing balances across accounts while T2 transfers money between two of those accounts '
                    + 'and commits. T1 counts the debited value and the pre-credit value.',
                answer: 'incorrect-summary',
                why: 'The aggregate mixed old and new values, producing an incorrect summary, also described as '
                    + 'inconsistent analysis.'
            },
            {
                text: 'T1 writes a new value for item A but has not committed. T2 writes its own value over the same '
                    + 'uncommitted item A.',
                answer: 'dirty-write',
                why: 'One transaction overwrote another transaction\'s uncommitted write, which is a dirty write. '
                    + 'Most practical database systems prevent this.'
            }
        ];
        var current = null;

        function nextItem() {
            current = ITEMS[Math.floor(Math.random() * ITEMS.length)];
            if (prompt) { prompt.textContent = current.text; }
            if (select) { select.value = ''; }
            if (output) {
                clear(output);
                output.appendChild(el('p', 'tool__placeholder', 'Choose the anomaly, then select Check answer.'));
            }
        }

        var checkBtn = $('[data-anomaly-check]');
        if (checkBtn) {
            checkBtn.addEventListener('click', function () {
                if (!current || !output) { return; }
                clear(output);
                var chosen = select ? select.value : '';
                if (!chosen) {
                    output.appendChild(el('p', 'tool__error', 'Choose an anomaly before checking the answer.'));
                    announce('Choose an anomaly first');
                    return;
                }
                var right = chosen === current.answer;
                var label = select.options[select.selectedIndex].text;
                var correctLabel = '';
                $$('option', select).forEach(function (opt) {
                    if (opt.value === current.answer) { correctLabel = opt.textContent; }
                });
                output.appendChild(el('p', 'tool__verdict ' + (right ? 'is-pass' : 'is-fail'),
                    (right ? 'Correct: ' : 'Incorrect — the answer is ') + correctLabel));
                if (!right) { output.appendChild(el('p', null, 'You selected ' + label + '.')); }
                output.appendChild(el('p', null, current.why));
                announce((right ? 'Correct. ' : 'Incorrect. ') + current.why);
            });
        }

        var nextBtn = $('[data-anomaly-next]');
        if (nextBtn) { nextBtn.addEventListener('click', nextItem); }
        nextItem();
    }());

    /* --- 17.8 Relational-algebra matcher ------------------------------- */
    (function algebraMatcher() {
        var form = $('[data-ra-form]');
        if (!form) { return; }
        var output = $('[data-ra-output]');

        var PAIRS = {
            selection: { value: 'rows', why: 'Selection (σ) filters rows using a predicate, like SQL WHERE.' },
            projection: { value: 'columns', why: 'Projection (π) chooses columns and, in algebra, removes duplicates.' },
            product: { value: 'combinations', why: 'Cartesian product (×) pairs every tuple of one relation with every tuple of the other.' },
            join: { value: 'matching', why: 'Join keeps only the combinations that satisfy the join condition, which equals a product followed by a selection.' },
            division: { value: 'forall', why: 'Division (÷) answers "for all" questions, such as students enrolled in every required course.' }
        };

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!output) { return; }
            clear(output);
            var correct = 0;
            var total = 0;
            Object.keys(PAIRS).forEach(function (key) {
                total += 1;
                var select = $('[data-ra-op="' + key + '"]', form);
                if (!select) { return; }
                var mark = $('[data-ra-mark="' + key + '"]', form);
                var right = select.value === PAIRS[key].value;
                if (right) { correct += 1; }
                if (mark) {
                    mark.hidden = false;
                    mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                    mark.classList.add(!select.value ? 'is-blank' : (right ? 'is-correct' : 'is-incorrect'));
                    mark.textContent = PAIRS[key].why;
                }
            });
            output.appendChild(el('p', 'tool__verdict ' + (correct === total ? 'is-pass' : 'is-fail'),
                correct + ' of ' + total + ' matched correctly'));
            output.appendChild(el('p', null, 'Each row shows the correct pairing and the reason, so the result is '
                + 'readable without relying on colour.'));
            announce(correct + ' of ' + total + ' matched correctly');
        });

        var resetBtn = $('[data-ra-reset]');
        if (resetBtn) {
            resetBtn.addEventListener('click', function () {
                form.reset();
                $$('[data-ra-mark]', form).forEach(function (mark) {
                    mark.hidden = true;
                    mark.textContent = '';
                    mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                });
                if (output) {
                    clear(output);
                    output.appendChild(el('p', 'tool__placeholder', 'Match every operator, then select Check '
                        + 'matches.'));
                }
            });
        }
    }());

    /* --- 17.9 Transaction mini-test ------------------------------------ */
    (function miniTest() {
        var form = $('[data-minitest]');
        if (!form) { return; }
        var output = $('[data-minitest-output]');
        var bestBox = $('[data-minitest-best]');

        var ANSWERS = {
            mt1: { value: 'dirty', why: 'T2 read a value written by an uncommitted transaction, which is a dirty read.' },
            mt2: { value: 'nonrepeatable', why: 'The same row returned two different committed values inside one transaction, which is a non-repeatable read.' },
            mt3: { value: 'phantom', why: 'The set of rows matching the predicate changed because of an insert, which is a phantom read.' },
            mt4: { value: 'conflict', why: 'Basic two-phase locking guarantees conflict serializability.' },
            mt5: { value: 'no', why: 'No. Basic 2PL does not prevent deadlocks; a deadlock is still possible.' },
            mt6: { value: 'deadlock', why: 'A cycle in the wait-for graph indicates a deadlock in a single-instance resource setting.' },
            mt7: { value: 'shared', why: 'Only another shared lock is compatible with a held shared lock.' },
            mt8: { value: 'serial', why: 'Serializable isolation aims to make concurrent execution equivalent to some serial order.' },
            mt9: { value: 'uncommitted', why: 'A strict schedule stops any other transaction from reading or writing an item until the writer commits or aborts, so no transaction can depend on an uncommitted write.' },
            mt10: { value: 't1first', why: 'In a recoverable schedule COMMIT(T1) must occur before COMMIT(T2), because T2 read data written by T1.' }
        };
        var names = Object.keys(ANSWERS);

        var saved = store.readJSON(KEYS.minitest, {});
        function paintBest() {
            if (!bestBox) { return; }
            clear(bestBox);
            if (typeof saved.best === 'number') {
                bestBox.appendChild(el('span', 'score__value', saved.best + ' / ' + names.length));
                bestBox.appendChild(el('span', 'score__meta', saved.completed
                    ? 'Best score saved in this browser. Only the best score and completion are stored, not your individual answers.'
                    : 'Best score saved in this browser.'));
            } else {
                bestBox.appendChild(el('span', 'score__meta', 'No attempt recorded yet. Answer the questions and '
                    + 'select Check answers.'));
            }
            var dash = $('[data-dash-test]');
            if (dash) { dash.textContent = typeof saved.best === 'number' ? saved.best + ' / ' + names.length : '—'; }
            var dashNote = $('[data-dash-test-note]');
            if (dashNote) {
                dashNote.textContent = saved.completed ? 'Mini-test completed at least once' : 'Mini-test not yet completed';
            }
        }
        paintBest();

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var score = 0;
            var unanswered = 0;

            names.forEach(function (name) {
                var picked = $('input[name="' + name + '"]:checked', form);
                var mark = $('[data-minitest-mark="' + name + '"]', form);
                var expected = ANSWERS[name];
                if (!mark) { return; }
                mark.hidden = false;
                mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                if (!picked) {
                    unanswered += 1;
                    mark.classList.add('is-blank');
                    mark.textContent = expected.why;
                } else if (picked.value === expected.value) {
                    score += 1;
                    mark.classList.add('is-correct');
                    mark.textContent = expected.why;
                } else {
                    mark.classList.add('is-incorrect');
                    mark.textContent = expected.why;
                }
            });

            if (output) {
                clear(output);
                var box = el('p', 'score');
                box.appendChild(el('span', 'score__value', score + ' / ' + names.length));
                box.appendChild(el('span', 'score__meta', unanswered
                    ? unanswered + ' question(s) were left unanswered. The correct answer and explanation are shown '
                    + 'under each question.'
                    : 'The correct answer and explanation are shown under each question.'));
                output.appendChild(box);
            }

            saved.completed = true;
            if (typeof saved.best !== 'number' || score > saved.best) { saved.best = score; }
            store.writeJSON(KEYS.minitest, saved);
            paintBest();
            announce('Mini-test score ' + score + ' out of ' + names.length);
        });

        var retakeBtn = $('[data-minitest-retake]');
        if (retakeBtn) {
            retakeBtn.addEventListener('click', function () {
                form.reset();
                $$('[data-minitest-mark]', form).forEach(function (mark) {
                    mark.hidden = true;
                    mark.textContent = '';
                    mark.classList.remove('is-correct', 'is-incorrect', 'is-blank');
                });
                if (output) {
                    clear(output);
                    output.appendChild(el('p', 'tool__placeholder', 'Answers cleared. Your best score is kept.'));
                }
                var first = $('input[name="mt1"]', form);
                if (first) { first.focus(); }
                announce('Mini-test reset. Best score kept.');
            });
        }
    }());

    /* ----------------------------------------------------------------------
       18. Print handling: reveal collapsed answers, then restore
       ---------------------------------------------------------------------- */
    var reopened = [];
    window.addEventListener('beforeprint', function () {
        reopened = [];
        $$('details').forEach(function (node) {
            if (!node.open) { reopened.push(node); node.open = true; }
        });
    });
    window.addEventListener('afterprint', function () {
        reopened.forEach(function (node) { node.open = false; });
        reopened = [];
    });

    /* ----------------------------------------------------------------------
       19. Revision reset (confirmed, current document only)
       ---------------------------------------------------------------------- */
    var resetBtn = $('#reset-progress');
    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            var name = thisDoc ? thisDoc.title : 'this document';
            var confirmed = window.confirm('Delete saved study data for “' + name + '” in this browser?\n\n'
                + 'This clears bookmarks, chapter completion, active-recall status, practice status, the mini-test '
                + 'best score and personal notes for this document only. The other document is not affected, and the '
                + 'notes text printed on the page is unchanged.');
            if (!confirmed) { return; }

            bookmarks = {};
            completion = {};
            recallState = {};
            practiceState = {};
            notes = {};
            recallFilter = 'all';
            practiceFilter = 'all';

            [KEYS.bookmarks, KEYS.complete, KEYS.recall, KEYS.practice, KEYS.notes, KEYS.minitest]
                .forEach(function (key) { store.remove(key); });

            $$('[data-note]').forEach(function (area) { area.value = ''; });
            renderNotes();
            renderBookmarks();
            renderCompletion();
            renderRecall();
            renderPractice();
            var bestBox = $('[data-minitest-best]');
            if (bestBox) {
                clear(bestBox);
                bestBox.appendChild(el('span', 'score__meta', 'No attempt recorded yet.'));
            }
            var dashTest = $('[data-dash-test]');
            if (dashTest) { dashTest.textContent = '—'; }
            announce('Saved study data cleared for this document');
        });
    }

    /* ----------------------------------------------------------------------
       20. Initial render
       ---------------------------------------------------------------------- */
    renderNotes();
    renderBookmarks();
    renderCompletion();
    renderRecall();
    renderPractice();
    renderExample();

    if (!store.ok) {
        announce('Local storage is unavailable, so progress will not be saved between visits.');
    }

    if (window.location.hash) {
        var initialId = window.location.hash.replace('#', '');
        window.setTimeout(function () { scrollToId(initialId); }, 60);
    }

    if (!desktopQuery.matches) { closeDrawer(); }
}());