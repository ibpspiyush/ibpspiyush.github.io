/* Timestamp-driven countdown: refresh/tab-switch se drift nahi hota */
class ExamTimer {
    constructor({ endsAt, onTick, onWarning, onExpire }) {
        this.endsAt = endsAt;                    // epoch ms
        this.onTick = onTick || (() => { });
        this.onWarning = onWarning || (() => { });
        this.onExpire = onExpire || (() => { });
        this.warnPoints = [600, 300, 60];        // 10 / 5 / 1 minute
        this.fired = new Set();
        const r0 = this.remaining();
        this.warnPoints.forEach(w => { if (r0 <= w) this.fired.add(w); }); // resume ke baad purane warnings skip
        this._id = null; this._last = null; this._done = false;
    }
    remaining() { return Math.max(0, Math.ceil((this.endsAt - Date.now()) / 1000)); }
    start() { if (this._id) return; this._id = setInterval(() => this._tick(), 250); this._tick(); }
    stop() { clearInterval(this._id); this._id = null; }
    _tick() {
        if (this._done) return;
        const r = this.remaining();
        if (r !== this._last) { this._last = r; this.onTick(r); }
        this.warnPoints.forEach(w => {
            if (r <= w && r > 0 && !this.fired.has(w)) { this.fired.add(w); this.onWarning(w); }
        });
        if (r <= 0) { this._done = true; this.stop(); this.onExpire(); }
    }
    static fmt(s) {
        s = Math.max(0, Math.round(s));
        const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
        const p = n => String(n).padStart(2, '0');
        return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`;
    }
    static human(s) {
        s = Math.max(0, Math.round(s));
        const m = Math.floor(s / 60), x = s % 60;
        return `${m}m ${String(x).padStart(2, '0')}s`;
    }
}