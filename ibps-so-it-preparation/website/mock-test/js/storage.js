/* Persistence layer: active attempt, history, prefs, cross-tab lock */
const Storage = (() => {
    const K = {
        active: 'dbms30:active',
        history: 'dbms30:history',
        prefs: 'dbms30:prefs',
        lock: 'dbms30:lock'
    };
    const TAB_ID = Math.random().toString(36).slice(2, 10);

    const read = (k, fb) => {
        try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; }
        catch (e) { console.warn('storage read fail', k, e); return fb; }
    };
    const write = (k, v) => {
        try { localStorage.setItem(k, JSON.stringify(v)); return true; }
        catch (e) { console.warn('storage write fail', k, e); return false; }
    };

    return {
        TAB_ID,
        getActive: () => read(K.active, null),
        saveActive: (a) => write(K.active, a),
        clearActive: () => localStorage.removeItem(K.active),

        getHistory: () => read(K.history, []),
        addHistory(entry) { const h = read(K.history, []); h.push(entry); write(K.history, h); return h.length; },
        updateHistory(attemptId, mutate) {
            const h = read(K.history, []);
            const i = h.findIndex(e => e.attempt_id === attemptId);
            if (i < 0) return false;
            mutate(h[i]); write(K.history, h); return true;
        },
        latest() { const h = read(K.history, []); return h.length ? h[h.length - 1] : null; },

        getPrefs: () => read(K.prefs, { theme: 'light', fs: 'md' }),
        savePrefs: (p) => write(K.prefs, p),

        /* --- naive multi-tab lock (heartbeat based) --- */
        lockHeld() {
            const l = read(K.lock, null);
            return !!(l && l.tab !== TAB_ID && Date.now() - l.ts < 12000);
        },
        claimLock() { write(K.lock, { tab: TAB_ID, ts: Date.now() }); },
        beatLock() { const l = read(K.lock, null); if (!l || l.tab === TAB_ID) write(K.lock, { tab: TAB_ID, ts: Date.now() }); },
        releaseLock() { const l = read(K.lock, null); if (l && l.tab === TAB_ID) localStorage.removeItem(K.lock); },

        wipe() { Object.values(K).forEach(k => localStorage.removeItem(k)); }
    };
})();