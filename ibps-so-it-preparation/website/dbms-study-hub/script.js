/* =========================================================================
   DBMS Study Hub — script.js
   Vanilla JS, no dependencies. Loaded with `defer`.
   Modules: storage, theme, reading size, focus mode, sidebar/drawer,
   observers, progress, bookmarks, completion, notes, active recall,
   search, copy, shortcuts, normalization tool, candidate-key widget, reset.
   ========================================================================= */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       0. Constants and small helpers
       ---------------------------------------------------------------------- */
    var KEYS = {
        theme: 'dbmsHub:theme',
        size: 'dbmsHub:size',
        focus: 'dbmsHub:focus',
        sidebar: 'dbmsHub:sidebar',
        groups: 'dbmsHub:groups',
        bookmarks: 'dbmsHub:bookmarks',
        complete: 'dbmsHub:complete',
        notes: 'dbmsHub:notes',
        recall: 'dbmsHub:recall'
    };

    var root = document.documentElement;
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

    /* Polite announcer for copy / save / search status. */
    var announcer = $('[data-announcer]');
    function announce(message) {
        if (!announcer) { return; }
        announcer.textContent = '';
        window.setTimeout(function () { announcer.textContent = message; }, 30);
    }

    /* Chapter registry, built once from the DOM. */
    var chapters = $$('[data-chapter]').map(function (el) {
        return { id: el.id, title: el.getAttribute('data-chapter-title') || el.id, el: el };
    });
    var chapterIds = chapters.map(function (c) { return c.id; });
    var activeChapterId = chapterIds.length ? chapterIds[0] : null;

    function chapterTitle(id) {
        for (var i = 0; i < chapters.length; i += 1) { if (chapters[i].id === id) { return chapters[i].title; } }
        return id;
    }

    function scrollToId(id) {
        var target = document.getElementById(id);
        if (!target) { return; }
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var top = target.getBoundingClientRect().top + window.pageYOffset - (parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 60) - 12;
        window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
        // Move focus for keyboard users without stealing the scroll position.
        if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); }
        target.focus({ preventScroll: true });
    }

    /* ----------------------------------------------------------------------
       1. Theme (light / dark / system)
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
        var next = order[(order.indexOf(current) + 1) % order.length];
        applyTheme(next);
        announce('Theme set to ' + next);
    }

    $$('[data-theme-cycle]').forEach(function (btn) { btn.addEventListener('click', cycleTheme); });

    if (typeof darkQuery.addEventListener === 'function') {
        darkQuery.addEventListener('change', function () {
            if (root.getAttribute('data-theme-pref') === 'system') { applyTheme('system'); }
        });
    }

    /* ----------------------------------------------------------------------
       2. Reading size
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
       3. Focus (distraction-free) mode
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

    function openDrawer() {
        root.setAttribute('data-drawer', 'open');
        if (backdrop) { backdrop.hidden = false; }
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', 'true'); }
        drawerReturnFocus = document.activeElement;
        var firstLink = $('.nav-group__btn, .nav-link', sidebar);
        if (firstLink) { firstLink.focus(); }
    }

    function closeDrawer() {
        root.removeAttribute('data-drawer');
        if (backdrop) { backdrop.hidden = true; }
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', 'false'); }
        if (drawerReturnFocus && typeof drawerReturnFocus.focus === 'function') { drawerReturnFocus.focus(); }
        drawerReturnFocus = null;
    }

    function drawerIsOpen() { return root.getAttribute('data-drawer') === 'open'; }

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

    /* Collapsible navigation groups, state persisted. */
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

    /* Delegated navigation clicks: smooth scroll and close the mobile drawer. */
    if (sidebar) {
        sidebar.addEventListener('click', function (event) {
            var link = event.target.closest('a.nav-link');
            if (!link) { return; }
            var id = (link.getAttribute('href') || '').replace('#', '');
            if (!document.getElementById(id)) { return; }
            event.preventDefault();
            if (!desktopQuery.matches && drawerIsOpen()) { closeDrawer(); }
            scrollToId(id);
            if (history.replaceState) { history.replaceState(null, '', '#' + id); }
        });
    }

    /* ----------------------------------------------------------------------
       5. Active section tracking + on-this-page list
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
        tocList.textContent = '';
        $$('h3[id]', chapter).forEach(function (heading) {
            var li = document.createElement('li');
            var link = document.createElement('a');
            link.href = '#' + heading.id;
            link.textContent = heading.textContent.trim();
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
       6. Reading progress (rAF-throttled, passive)
       ---------------------------------------------------------------------- */
    var progressTexts = $$('[data-progress-text]');
    var progressBar = $('[data-progress-bar]');
    var toTop = $('#to-top');
    var ticking = false;

    function updateProgress() {
        var scrollable = document.documentElement.scrollHeight - window.innerHeight;
        var percent = scrollable > 0 ? Math.round((window.pageYOffset / scrollable) * 100) : 0;
        percent = Math.max(0, Math.min(100, percent));
        progressTexts.forEach(function (node) { node.textContent = percent + '%'; });
        if (progressBar) { progressBar.style.width = percent + '%'; }
        if (toTop) { toTop.hidden = window.pageYOffset < 600; }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    if (toTop) {
        toTop.addEventListener('click', function () {
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            var skip = $('.skip-link');
            if (skip) { skip.focus(); }
        });
    }

    /* ----------------------------------------------------------------------
       7. Bookmarks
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
            bookmarkList.textContent = '';
            ids.forEach(function (id) {
                var li = document.createElement('li');
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.textContent = chapterTitle(id);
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
       8. Chapter completion
       ---------------------------------------------------------------------- */
    var completion = store.readJSON(KEYS.complete, {});
    var completionBar = $('[data-completion-bar]');
    var completionText = $('[data-completion-text]');
    var completionCount = $('[data-completion-count]');

    function updateNavFlags() {
        $$('[data-nav-flag]').forEach(function (flag) {
            var id = flag.getAttribute('data-nav-flag');
            var marks = [];
            if (completion[id]) { marks.push('✓'); }
            if (bookmarks[id]) { marks.push('★'); }
            flag.textContent = marks.join(' ');
            var label = [];
            if (completion[id]) { label.push('completed'); }
            if (bookmarks[id]) { label.push('bookmarked'); }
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
       9. Personal notes with autosave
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
       10. Active recall cards and weak-topic filter
       ---------------------------------------------------------------------- */
    var recallState = store.readJSON(KEYS.recall, {});
    var recallFilter = 'all';
    var recallCount = $('[data-recall-count]');
    var recallEmpty = $('[data-recall-empty]');

    function recallLabel(state) {
        if (state === 'known') { return 'Known'; }
        if (state === 'revise') { return 'Needs revision'; }
        return 'Not attempted';
    }

    function renderRecall() {
        var shown = 0;
        var known = 0;
        var revise = 0;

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

        if (recallCount) {
            recallCount.textContent = 'Showing ' + shown + ' of 25 questions · ' + known + ' known · ' + revise + ' need revision.';
        }
        if (recallEmpty) { recallEmpty.hidden = shown !== 0; }

        $$('[data-recall-filter]').forEach(function (btn) {
            btn.setAttribute('aria-pressed', btn.getAttribute('data-recall-filter') === recallFilter ? 'true' : 'false');
        });
    }

    document.addEventListener('click', function (event) {
        var action = event.target.closest('[data-recall-action]');
        if (action) {
            var id = action.getAttribute('data-recall-id');
            var value = action.getAttribute('data-recall-action');
            if (recallState[id] === value) { delete recallState[id]; } else { recallState[id] = value; }
            store.writeJSON(KEYS.recall, recallState);
            renderRecall();
            announce('Question ' + id.replace('q', '') + ': ' + recallLabel(recallState[id] || 'none'));
            return;
        }
        var filter = event.target.closest('[data-recall-filter]');
        if (filter) {
            recallFilter = filter.getAttribute('data-recall-filter');
            renderRecall();
            return;
        }
        if (event.target.closest('[data-recall-reset]')) {
            recallState = {};
            store.writeJSON(KEYS.recall, recallState);
            recallFilter = 'all';
            renderRecall();
            announce('Active recall status cleared');
        }
    });

    /* ----------------------------------------------------------------------
       11. Copy controls for code, formulas and memory rules
       ---------------------------------------------------------------------- */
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

    $$('.copyable').forEach(function (block) {
        var source = $('[data-copy-text]', block) || block;
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy-btn';
        button.textContent = 'Copy';
        button.setAttribute('data-label', 'Copy');
        button.setAttribute('aria-label', 'Copy this block to the clipboard');
        button.addEventListener('click', function () {
            copyText(source.textContent.trim(), button);
        });
        block.appendChild(button);
    });

    /* ----------------------------------------------------------------------
       12. Client-side search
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

    function buildSearchIndex() {
        var entries = [];
        chapters.forEach(function (chapter) {
            entries.push({
                id: chapter.id,
                title: chapter.title,
                chapter: chapter.title,
                text: normalize(chapter.el.textContent)
            });
            $$('h3[id]', chapter.el).forEach(function (heading) {
                entries.push({
                    id: heading.id,
                    title: normalize(heading.textContent),
                    chapter: chapter.title,
                    text: sectionText(heading)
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
            var mark = document.createElement('mark');
            mark.textContent = text.slice(at, at + query.length);
            container.appendChild(mark);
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
        searchResults.textContent = '';
        var trimmed = query.trim();

        if (trimmed.length < 2) {
            if (searchStatus) { searchStatus.textContent = 'Type at least two characters to search.'; }
            return;
        }
        if (!searchIndex.length) { searchIndex = buildSearchIndex(); }

        var needle = trimmed.toLowerCase();
        var matches = [];
        searchIndex.forEach(function (entry) {
            var titleHit = entry.title.toLowerCase().indexOf(needle);
            var textHit = entry.text.toLowerCase().indexOf(needle);
            if (titleHit === -1 && textHit === -1) { return; }
            matches.push({ entry: entry, score: (titleHit !== -1 ? 0 : 500) + (textHit === -1 ? 999 : textHit) });
        });
        matches.sort(function (a, b) { return a.score - b.score; });
        matches = matches.slice(0, 20);

        if (!matches.length) {
            if (searchStatus) { searchStatus.textContent = 'No results for “' + trimmed + '”. Try a shorter term such as “BCNF”, “closure” or “foreign key”.'; }
            return;
        }

        if (searchStatus) {
            searchStatus.textContent = matches.length + (matches.length === 1 ? ' result' : ' results') + ' for “' + trimmed + '”.';
        }

        matches.forEach(function (match) {
            var li = document.createElement('li');
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'sresult__btn';
            btn.setAttribute('data-search-goto', match.entry.id);

            var chapterEl = document.createElement('span');
            chapterEl.className = 'sresult__chapter';
            chapterEl.textContent = match.entry.chapter;

            var titleEl = document.createElement('span');
            titleEl.className = 'sresult__title';
            highlightInto(titleEl, match.entry.title, trimmed);

            var snippetEl = document.createElement('span');
            snippetEl.className = 'sresult__snippet';
            highlightInto(snippetEl, snippetFor(match.entry.text, trimmed), trimmed);

            btn.appendChild(chapterEl);
            btn.appendChild(titleEl);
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
            closeSearch();
            scrollToId(id);
        });
    }

    /* Focus trap inside the search modal. */
    if (searchModal) {
        searchModal.addEventListener('keydown', function (event) {
            if (event.key !== 'Tab') { return; }
            var focusables = $$('button, [href], input, select, textarea', searchModal).filter(function (el) {
                return !el.disabled && el.offsetParent !== null;
            });
            if (!focusables.length) { return; }
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
    }

    /* ----------------------------------------------------------------------
       13. Previous / next chapter navigation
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

    /* ----------------------------------------------------------------------
       14. Keyboard shortcuts
       ---------------------------------------------------------------------- */
    function isTyping(target) {
        if (!target) { return false; }
        var tag = target.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    }

    document.addEventListener('keydown', function (event) {
        // Ctrl/Cmd+K always opens search, even from a control.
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
       15. Normalization decision tool
       ---------------------------------------------------------------------- */
    var nfOutput = $('[data-nf-output]');

    function readRadio(name) {
        var checked = $('input[name="' + name + '"]:checked');
        return checked ? checked.value : null;
    }

    function renderNfResult(verdict, pass, lines) {
        if (!nfOutput) { return; }
        nfOutput.textContent = '';

        var badge = document.createElement('p');
        badge.className = 'tool__verdict ' + (pass ? 'is-pass' : 'is-fail');
        badge.textContent = 'Likely highest normal form: ' + verdict;
        nfOutput.appendChild(badge);

        var list = document.createElement('ul');
        list.className = 'tool__list';
        lines.forEach(function (line) {
            var li = document.createElement('li');
            li.textContent = line;
            list.appendChild(li);
        });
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
            if (!q2) {
                renderNfResult('1NF (at least)', false, ['Answer question 2 (partial dependency) to test 2NF.']);
                return;
            }
            if (q2 === 'yes') {
                renderNfResult('1NF', false, [
                    'Rule failed: 2NF. A non-prime attribute depends on part of a candidate key, which is a partial dependency.',
                    'Fix: project the partially dependent attributes out with the subset of the key that determines them.',
                    'Remember that partial dependency is only possible when a candidate key is composite.'
                ]);
                return;
            }

            var q3 = readRadio('nfq3');
            if (!q3) {
                renderNfResult('2NF (at least)', false, ['Answer question 3 (non-super-key determining a non-prime attribute) to test 3NF.']);
                return;
            }
            if (q3 === 'yes') {
                renderNfResult('2NF', false, [
                    'Rule failed: 3NF. A determinant that is not a super key determines a non-prime attribute.',
                    'Formal 3NF test: for every non-trivial X → A, X must be a super key or A must be prime. Both conditions fail here.',
                    'Fix: decompose so the determinant becomes the key of its own relation.'
                ]);
                return;
            }

            var q4 = readRadio('nfq4');
            if (!q4) {
                renderNfResult('3NF (at least)', false, ['Answer question 4 (any non-super-key determinant) to test BCNF.']);
                return;
            }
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
                nfOutput.textContent = '';
                var p = document.createElement('p');
                p.className = 'tool__placeholder';
                p.textContent = 'Answers cleared. Answer the questions above, then select Evaluate normal form.';
                nfOutput.appendChild(p);
            }
        });
    }

    /* ----------------------------------------------------------------------
       16. Candidate-key practice widget
       Accepted input format: attribute names separated by commas or spaces.
       Braces are stripped, order and case are ignored.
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
        var ex = currentExample();
        if (ckRelation) { ckRelation.textContent = ex.relation; }
        if (ckFds) { ckFds.textContent = ex.fdText; }
        if (ckInput) { ckInput.value = ''; }
        if (ckOutput) {
            ckOutput.textContent = '';
            var p = document.createElement('p');
            p.className = 'tool__placeholder';
            p.textContent = 'Enter a proposed key and select Check key to see the closure and minimality analysis.';
            ckOutput.appendChild(p);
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
        var p = document.createElement('p');
        if (strongPrefix) {
            var strong = document.createElement('strong');
            strong.textContent = strongPrefix + ' ';
            p.appendChild(strong);
        }
        p.appendChild(document.createTextNode(text));
        parent.appendChild(p);
        return p;
    }

    if (ckForm) {
        ckForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!ckOutput || !ckInput) { return; }
            var ex = currentExample();
            ckOutput.textContent = '';

            var parsed = parseAttributes(ckInput.value, ex.attributes);

            if (!parsed.attrs.length) {
                ckLine(ckOutput, 'No recognised attribute was found. Use names from ' + ex.relation + ', separated by commas or spaces.', 'Input problem:');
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

            var badge = document.createElement('p');
            badge.className = 'tool__verdict ' + (minimal ? 'is-pass' : 'is-fail');
            badge.textContent = minimal ? 'Correct: this is a candidate key' : (superKey ? 'Super key, but not minimal' : 'Not a super key');
            ckOutput.appendChild(badge);

            ckLine(ckOutput, setLabel(proposed) + '⁺ = ' + setLabel(closure) + '.', 'Closure:');

            if (!superKey) {
                var missing = ex.attributes.filter(function (attr) { return closure.indexOf(attr) === -1; });
                ckLine(ckOutput, 'The closure does not reach ' + missing.join(', ') + ', so the set cannot identify every tuple.', 'Why it fails:');
            } else if (!minimal) {
                ckLine(ckOutput, 'Removing ' + redundant.join(' or ') + ' still yields a super key, so the set is not minimal. A candidate key must lose uniqueness when any attribute is dropped.', 'Minimality:');
            } else {
                ckLine(ckOutput, 'The closure covers every attribute and no proper subset does, so both uniqueness and minimality hold.', 'Minimality:');
            }

            var accepted = ex.keys.map(setLabel).join(' and ');
            ckLine(ckOutput, accepted + '.', 'Accepted candidate key(s) for this example:');
            announce(badge.textContent);
        });
    }

    var ckReveal = $('[data-ck-reveal]');
    if (ckReveal) {
        ckReveal.addEventListener('click', function () {
            if (!ckOutput) { return; }
            var ex = currentExample();
            ckOutput.textContent = '';
            ckLine(ckOutput, ex.keys.map(setLabel).join(' and ') + '.', 'Accepted candidate key(s):');
            ckLine(ckOutput, 'Each listed key has a closure equal to all attributes of ' + ex.relation + ', and no proper subset of it is a super key.', 'Reasoning:');
        });
    }

    if (ckSelect) {
        ckSelect.addEventListener('change', function () {
            var value = parseInt(ckSelect.value, 10);
            ckIndex = isNaN(value) || value < 0 || value >= CK_EXAMPLES.length ? 0 : value;
            renderExample();
        });
    }

    /* ----------------------------------------------------------------------
       17. Revision reset (confirmed, local study data only)
       ---------------------------------------------------------------------- */
    var resetBtn = $('#reset-progress');
    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            var confirmed = window.confirm('Delete all saved study data in this browser?\n\nThis clears bookmarks, chapter completion, active-recall status and personal notes. The notes content on the page is not affected.');
            if (!confirmed) { return; }

            bookmarks = {};
            completion = {};
            recallState = {};
            notes = {};
            recallFilter = 'all';

            [KEYS.bookmarks, KEYS.complete, KEYS.recall, KEYS.notes].forEach(function (key) { store.remove(key); });

            $$('[data-note]').forEach(function (area) { area.value = ''; });
            renderNotes();
            renderBookmarks();
            renderCompletion();
            renderRecall();
            announce('All saved study data cleared');
        });
    }

    /* ----------------------------------------------------------------------
       18. Initial render
       ---------------------------------------------------------------------- */
    renderNotes();
    renderBookmarks();
    renderCompletion();
    renderRecall();
    renderExample();

    if (!store.ok) {
        announce('Local storage is unavailable, so progress will not be saved between visits.');
    }

    // Honour an incoming hash after layout settles, so sticky offsets are correct.
    if (window.location.hash) {
        var initialId = window.location.hash.replace('#', '');
        window.setTimeout(function () { scrollToId(initialId); }, 60);
    }

    // Mobile devices should never load with the drawer already open.
    if (!desktopQuery.matches) { closeDrawer(); }
})();