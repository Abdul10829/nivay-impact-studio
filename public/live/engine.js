/* الأثر الحي: كل دائرة طالب أو طالبة، وارتفاعها هو الدرجة. يستخدمه live.html ولوحة التجهيز. */
(() => {
  const GOOD = 80, LOW = 50;
  const INK = "#0E1F2C", GREEN = "#006C35", SKY = "#C7E6FD", PEACH = "#F6B99B";
  const ar = (x) => String(x).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]).replace(".", "٫");
  const round1 = (x) => Math.round(x * 10) / 10;
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;

  /* البيانات داخل الرابط نفسه: ما تنحفظ في أي مكان. الصيغة: الدرجة العظمى;العنوان;قبلي,بعدي,قبلي,بعدي… */
  const encode = (d) => {
    const bytes = new TextEncoder().encode([d.max, d.title.replace(/;/g, "،"), d.p.flat().join(",")].join(";"));
    return "1" + btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const decode = (s) => {
    try {
      if (s[0] !== "1") return null;
      const text = new TextDecoder().decode(Uint8Array.from(atob(s.slice(1).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
      const [max, title, list] = text.split(";"), n = list.split(",").map(Number), p = [];
      for (let i = 0; i + 1 < n.length; i += 2) p.push([n[i], n[i + 1]]);
      const d = { max: +max, title, p };
      return valid(d) ? d : null;
    } catch { return null; }
  };
  const valid = (d) => d.max > 0 && d.p.length >= 3 && d.p.length <= 60 && d.p.every((r) => r.every((v) => Number.isFinite(v) && v >= 0 && v <= d.max));

  const stats = (d) => {
    const pct = (v) => (v / d.max) * 100, pre = mean(d.p.map((r) => r[0])), post = mean(d.p.map((r) => r[1]));
    const good = (k) => d.p.filter((r) => pct(r[k]) >= GOOD).length;
    const a = round1(pre), b = round1(post), gain = pre > 0 ? Math.round(((post - pre) / pre) * 100) : null;
    const low = d.p.map((r, i) => [i + 1, pct(r[1])]).filter((r) => r[1] < LOW).map((r) => r[0]);
    const up = post > pre, n = d.p.length;
    const line = `${up ? "ارتفع" : post < pre ? "انخفض" : "ثبت"} متوسط الفصل من ${ar(a)} إلى ${ar(b)} من ${ar(d.max)}` +
      `${up && gain !== null ? `، بنسبة تحسّن ${ar(gain)}٪` : ""}، وعدد من وصلوا للإتقان من ${ar(good(0))} إلى ${ar(good(1))} من أصل ${ar(n)}.`;
    return { a, b, gain, good0: good(0), good1: good(1), low, n, line, up };
  };

  /* مكان كل دائرة: الارتفاع ثابت على الدرجة، والعرض أقرب مكان فاضي للوسط */
  const swarm = (vals, w, h, r) => {
    const y = vals.map((v) => Math.max(r + 3, Math.min(h - r - 3, h - (v / 100) * h))), out = [], gap = 2 * r + 2, half = w / 2 - r - 5;
    vals.map((_, i) => i).sort((i, j) => y[j] - y[i] || i - j).forEach((i) => {
      const lean = ((i * 37) % 11 - 5) * r * 1.35;
      let best = null, bestHit = Infinity;
      for (let k = 0; k <= half * 2; k += 2) {
        for (const sgn of [1, -1]) {
          const x = lean + sgn * k;
          if (Math.abs(x) > half) continue;
          let hit = 0;
          for (const o of out) if (o) hit += Math.max(0, gap - Math.hypot(o.x - x, o.y - y[i]));
          if (hit < bestHit) { bestHit = hit; best = x; }
          if (!hit) { k = 1e9; break; }
        }
      }
      out[i] = { x: best ?? 0, y: y[i] };
    });
    return out.map((o) => ({ x: o.x + w / 2, y: o.y }));
  };
  const radius = (n, w, h) => Math.max(9, Math.min(24, Math.sqrt((w * h) / n) * 0.17));

  const bands = (c, w, h, labels = true) => {
    const y = (s) => h - (s / 100) * h;
    c.fillStyle = PEACH; c.fillRect(0, y(LOW), w, h);
    c.fillStyle = SKY; c.fillRect(0, y(GOOD), w, y(LOW) - y(GOOD));
    c.fillStyle = GREEN; c.fillRect(0, 0, w, y(GOOD));
    if (!labels) return;
    const f = Math.max(14, Math.min(19, w / 24));
    c.font = `700 ${f}px Plex,"IBM Plex Sans Arabic",Tahoma`; c.textAlign = "right"; c.direction = "rtl"; c.textBaseline = "top";
    c.fillStyle = "#fff"; c.fillText("متقن", w - 12, 9);
    c.fillStyle = INK; c.fillText("في الطريق", w - 12, y(GOOD) + 7); c.fillText("يحتاج دعم", w - 12, y(LOW) + 7);
  };
  const dot = (c, x, y, r, n, lift = 0) => {
    c.beginPath(); c.arc(x, y + 2, r, 0, 7); c.fillStyle = "#0e1f2c33"; c.fill();
    c.beginPath(); c.arc(x, y, r * (1 + lift * 0.18), 0, 7); c.fillStyle = "#fff"; c.fill();
    c.lineWidth = Math.max(1.5, r / 9); c.strokeStyle = INK; c.stroke();
    c.font = `700 ${r * 1.02}px Plex,"IBM Plex Sans Arabic",Tahoma`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(ar(n), x, y + r * 0.06);
  };

  class Stage {
    constructor(canvas, data) { this.cv = canvas; this.d = data; this.t = 0; this.size(); }
    size() {
      const b = this.cv.getBoundingClientRect(), k = Math.min(3, window.devicePixelRatio || 1);
      this.w = b.width; this.h = b.height; this.k = k; this.cv.width = Math.round(b.width * k); this.cv.height = Math.round(b.height * k);
      const pct = (i) => this.d.p.map((r) => (r[i] / this.d.max) * 100);
      this.r = radius(this.d.p.length, this.w, this.h);
      this.A = swarm(pct(0), this.w, this.h, this.r); this.B = swarm(pct(1), this.w, this.h, this.r); this.draw();
    }
    /* t بالملي ثانية من بداية الحركة */
    get step() { return Math.min(290, 7000 / this.d.p.length); }
    get total() { return this.step * (this.d.p.length - 1) + 950; }
    prog(i) { return Math.max(0, Math.min(1, (this.t - i * this.step) / 950)); }
    average() { return mean(this.d.p.map((r, i) => r[0] + (r[1] - r[0]) * ease(this.prog(i)))); }
    draw() {
      const c = this.cv.getContext("2d"); c.setTransform(this.k, 0, 0, this.k, 0, 0); bands(c, this.w, this.h);
      const moving = [];
      this.d.p.forEach((_, i) => {
        const q = this.prog(i), e = ease(q), a = this.A[i], b = this.B[i], x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e;
        if (q > 0 && q < 1) moving.push([a, x, y, i, Math.sin(q * Math.PI)]); else dot(c, x, y, this.r, i + 1);
      });
      for (const [a, x, y, i, s] of moving) {
        const g = c.createLinearGradient(a.x, a.y, x, y); g.addColorStop(0, "#ffffff00"); g.addColorStop(1, "#ffffffd0");
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(x, y); c.lineWidth = this.r * 1.1; c.lineCap = "round"; c.strokeStyle = g; c.stroke();
        dot(c, x, y, this.r, i + 1, s);
      }
    }
  }
  const ease = (q) => (q <= 0 ? 0 : q >= 1 ? 1 : 1 + 2.2 * (q - 1) ** 3 + 1.2 * (q - 1) ** 2);

  /* نغمة لكل دائرة: كل ما ارتفعت الدرجة ارتفعت النغمة */
  const SCALE = [0, 2, 4, 7, 9];
  const note = (ac, pct, at, vol = 0.16, len = 0.55) => {
    const s = Math.round((pct / 100) * 14), f = 262 * 2 ** ((SCALE[s % 5] + 12 * Math.floor(s / 5)) / 12);
    for (const [mul, v] of [[1, vol], [2, vol * 0.35]]) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.value = f * mul;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, at + len);
      o.connect(g).connect(ac.destination); o.start(at); o.stop(at + len + 0.02);
    }
  };
  /** كل النغمات تنجدول مرة وحدة عشان تبقى متزامنة مع الحركة. */
  const score = (ac, stage) => {
    const t0 = ac.currentTime + 0.03;
    stage.d.p.forEach((r, i) => note(ac, (r[1] / stage.d.max) * 100, t0 + (i * stage.step + 380) / 1000));
    if (stats(stage.d).up) for (const p of [40, 58, 72, 100]) note(ac, p, t0 + stage.total / 1000 + 0.12, 0.13, 1.8);
  };

  const DEMO = { max: 100, title: "رياضيات، فصل تجريبي", p: [[42,78],[35,82],[58,88],[28,46],[61,91],[47,84],[52,86],[39,72],[66,94],[31,64],[45,81],[55,83],[24,41],[49,87],[62,90],[37,76],[53,85],[44,68],[70,96],[33,81],[57,89],[29,44],[48,82],[82,95]] };
  window.Live = { ar, encode, decode, valid, stats, swarm, radius, bands, dot, Stage, score, DEMO };
})();
