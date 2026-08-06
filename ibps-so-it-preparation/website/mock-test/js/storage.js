/* Persistence: per-test scopes, global prefs, single global exam lock */
const Storage = (() => {
    const ROOT = 'ibps.mock.v2';
    const SCOPE_PREFIX = `${ROOT}:scope:`;
    const PREFS_KEY = `${ROOT}:global:prefs`;
    const LOCK_KEY = `${ROOT}:global:lock`;
    const TAB_ID = Math.random().toString(36).slice(2, 10);

    let scopeId = null;

    const read = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (error) {
            console.warn('Storage read failed:', key, error);
            return fallback;
        }
    };

    const write = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.warn('Storage write failed:', key, error);
            return false;
        }
    };

    const remove = key => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn('Storage remove failed:', key, error);
        }
    };

    const scopeKey = (id, part) => `${SCOPE_PREFIX}${id}:${part}`;

    function requireScope() {
        if (!scopeId) {
            throw new Error('Storage scope set nahi hua.');
        }

        return scopeId;
    }

    function listScopes() {
        const ids = new Set();

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);

            if (key && key.startsWith(SCOPE_PREFIX)) {
                ids.add(key.slice(SCOPE_PREFIX.length).split(':')[0]);
            }
        }

        return [...ids];
    }

    return {
        TAB_ID,

        useScope(testId) {
            scopeId = testId;
        },

        currentScope: () => scopeId,
        listScopes,

        getActive: () => read(scopeKey(requireScope(), 'active'), null),
        saveActive: attempt => write(scopeKey(requireScope(), 'active'), attempt),
        clearActive: () => remove(scopeKey(requireScope(), 'active')),

        getHistory: () => read(scopeKey(requireScope(), 'history'), []),

        getHistoryFor: testId => read(scopeKey(testId, 'history'), []),

        addHistory(entry) {
            const key = scopeKey(requireScope(), 'history');
            const history = read(key, []);
            history.push(entry);
            write(key, history);
            return history.length;
        },

        updateHistory(attemptId, mutate) {
            const key = scopeKey(requireScope(), 'history');
            const history = read(key, []);
            const index = history.findIndex(e => e.attempt_id === attemptId);

            if (index < 0) {
                return false;
            }

            mutate(history[index]);
            write(key, history);
            return true;
        },

        allHistories() {
            return listScopes().flatMap(id =>
                read(scopeKey(id, 'history'), [])
                    .map(entry => ({ ...entry, scope_id: id }))
            );
        },

        findLiveAttempt() {
            for (const id of listScopes()) {
                const active = read(scopeKey(id, 'active'), null);

                if (active && !active.submitted_at) {
                    return { scope_id: id, attempt: active };
                }
            }

            return null;
        },

        getPrefs: () => read(PREFS_KEY, { theme: 'light', fs: 'md' }),
        savePrefs: prefs => write(PREFS_KEY, prefs),

        lockHeld() {
            const lock = read(LOCK_KEY, null);

            return Boolean(
                lock && lock.tab !== TAB_ID && Date.now() - lock.ts < 12000
            );
        },

        claimLock() {
            write(LOCK_KEY, { tab: TAB_ID, ts: Date.now() });
        },

        beatLock() {
            const lock = read(LOCK_KEY, null);

            if (!lock || lock.tab === TAB_ID) {
                write(LOCK_KEY, { tab: TAB_ID, ts: Date.now() });
            }
        },

        releaseLock() {
            const lock = read(LOCK_KEY, null);

            if (lock && lock.tab === TAB_ID) {
                remove(LOCK_KEY);
            }
        },

        wipeScope(testId) {
            ['active', 'history'].forEach(part =>
                remove(scopeKey(testId || requireScope(), part))
            );
        },

        wipeAll() {
            const keys = [];

            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);

                if (key && key.startsWith(ROOT)) {
                    keys.push(key);
                }
            }

            keys.forEach(remove);
        }
    };
})();