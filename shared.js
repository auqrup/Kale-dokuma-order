/* ============================================================
   shared.js  -  ORTAK SABİTLER (Kale Dokuma)
   index.html, siparis.html ve fabrika.html ÜÇÜ DE bu dosyayı yükler:  <script src="shared.js?v=N"></script>

   KURALLAR (README bölüm 0):
   - FIXED_COLORS (28 sabit renk) DEĞİŞTİRİLEMEZ / SİLİNEMEZ / yeniden adlandırılamaz. Sadece sona yeni sabit renk eklenmesi gerekirse buradan eklenir.
     (Kullanıcının eklediği "ek renkler" Firebase'de kale_colors_v2'dedir, burada değil.)
   - Bu dosyada herhangi bir şeyi değiştirirseniz SHARED_VERSION'ı artırın VE 3 sayfadaki "shared.js?v=N" sayısını aynı yapın
     (python3 check.py bunu kontrol eder). Bu dosyayı GitHub'a diğer dosyalarla AYNI klasöre yükleyin.
   ============================================================ */
const SHARED_VERSION = 3;

/* "0" = renk yok / boş (rengi olmayan kanat). Her sayfa kendi COLORS nesnesini bunlardan kurar:
   index.html / fabrika.html:  { "0": NO_COLOR_HEX, ...FIXED_COLORS }     siparis.html:  { ...FIXED_COLORS }  ("0" listede görünmesin) */
const NO_COLOR_HEX = "#475569";

const FIXED_COLORS = Object.freeze({
  "PETROL":"#084a68","ÖZBEK BORDO":"#300303","LACİVERT":"#090835",
  "AÇIK BORDO":"#ff2e2e","AÇIK GRİ":"#949ca8","PAST GRAY":"#c3c5c6",
  "SP GREY":"#323e3e","KOYU GRİ":"#1e1e1f","SİYAH":"#000000",
  "SİLKY(SARIBEJ)":"#d99b45","SARIBEJ":"#f1bf79","ŞEKER LT":"#fff2c2",
  "IVORY":"#f6f6ef","ŞEKER AYM":"#e9e3ce","VİZON":"#684f2c",
  "KOYU KAHVE":"#24160a","MARON":"#5b010b","ZÜMRÜT":"#073f74",
  "Z-BLUE":"#145090","FOWN (AÇIK BAL)":"#e4d79b","NEFTİ":"#082b16",
  "FISTIK YEŞİL":"#15b300","KREM":"#f5ebd1","GÜL":"#692b49",
  "B.GREEN":"#3a644c","CAM GÖBEĞİ":"#009e7e","SAXMAVİ":"#1100ff",
  "SOĞAN(ALTIN)":"#947400"
});

/* Şubeler (makine numarası = harf + numara: R1..R16, A1..A4, Y1..Y8, K1..K6) */
const BRANCHES = { R: { name: "Rüya", count: 16 }, A: { name: "Acar", count: 4 }, Y: { name: "Y. Acar", count: 8 }, K: { name: "Karaman", count: 6 } };

/* Makine genişlikleri: makine numarasına göre döner: WIDTHS[(num - 1) % 3] */
const WIDTHS = [140, 160, 200];

/* Çözgü (warp) renkleri */
const WARPS = { "SİYAH":"#0f172a", "BEYAZ":"#ffffff", "SARI":"#eab308" };

/* Üretim süresi tahmini: günlük üretim (tezgah boyu, m/gün; yaklaşık).
   200 cm: 240 · 140 cm: SİMLİ 210 / ŞPİNGEL 370 · 160 cm: SİMLİ 210 / ŞPİNGEL 350. Özellik seçilmemişse SİMLİ varsayılır. */
const DAILY = { 200: { simli: 240, spingel: 240 }, 140: { simli: 210, spingel: 370 }, 160: { simli: 210, spingel: 350 } };

/* ============================================================
   PLAN MOTORU v2 (2026-12-06, sahibin yeni kuralı) — ÜÇ SAYFA DA BUNU KULLANIR (siparis.html, index.html, hat.html).
   - Sipariş satırı = ürün + TOPLAM adet (renk zorunlu değil). Ürün makine enini belirler (satırın ln.mt / ln.ok listesi).
   - Makine sayfasında satır bir makineye 🔗 BAĞLANIR ve o makinede yapılacak ADET yazılır:
       ln.bound[m] = bağlanma zamanı (ms),  ln.bq[m] = o makinedeki adet.
     (Eski kayıtlarda bq yoksa: satırın bağlanmamış kalanı, adetsiz bağlı makinelere eşit bölünür.)
   - Her makinenin sırası = bağlanma zamanına göre. İş, bağlandığı an (makine boşsa) ya da önceki iş bitince başlar;
     süre = adet × parça başına tezgah metresi ÷ günlük üretim (DAILY ÷ güvenlik payı). Pazar ve çalışılmayan günler sayılmaz.
     İlerleme ZAMANA göre kabul edilir (günlük "yapılan" girişi gerekmez). o.adj[lineId][m] = elle ± gün.
   - Satır bitti sayılır: yapılan ≥ adet. Atanmamış = adet − Σ bq.
   Saf fonksiyonlar: sayfa verisine dokunmaz, Firebase'e yazmaz.
   ============================================================ */
const PLAN_SAFETY = 1.10;
const planIso = d => { const p = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); };
const planRate = m => (DAILY[m.width] || DAILY[200])[m.extra === "spingel" ? "spingel" : "simli"] / PLAN_SAFETY;   /* m/gün */
function planAddWorkDays(from, days, off) {   /* from (ms) + çalışılan gün → bitiş (ms) */
  let d = new Date(from), left = Math.max(0, days || 0);
  for (let g = 0; g < 5000; g++) {
    const nd = new Date(d); nd.setHours(24, 0, 0, 0);
    if (d.getDay() !== 0 && !(off && off[planIso(d)])) { const av = (nd - d) / 864e5; if (av >= left) return d.getTime() + left * 864e5; left -= av; }
    d = nd;
  }
  return d.getTime();
}
function planWorkDays(a, b, off) {   /* a..b (ms) arası çalışılan gün */
  if (!(b > a)) return 0; let t = 0, d = new Date(a); d.setHours(0, 0, 0, 0);
  for (let g = 0; g < 5000 && d.getTime() < b; g++) { const nd = new Date(d); nd.setDate(nd.getDate() + 1); const s = Math.max(a, d.getTime()), e = Math.min(b, nd.getTime()); if (e > s && d.getDay() !== 0 && !(off && off[planIso(d)])) t += e - s; d = nd; }
  return t / 864e5;
}
function planMpp(ln, m) {   /* bir adedin bu makinedeki tezgah metresi (makine satırın listesinde yoksa satırın ilk uygun değeri) */
  const e = (ln.mt || {})[m.id] || Object.values(ln.mt || {})[0]; if (!e) return 0;
  const ac = +e[0] || 0, len = +e[1] || 0; return ac ? len / ac : len;
}
const planArr = x => Array.isArray(x) ? x : Object.values(x || {});
function planBq(ln) {   /* {makine: adet} — bağlı makineler ve adetleri */
  const B = Object.keys(ln.bound || {}).filter(k => ln.bound[k]), bq = ln.bq || {}, out = {};
  const leg = B.filter(k => !(+bq[k] > 0)); let fixed = 0;
  B.forEach(k => { if (+bq[k] > 0) { out[k] = Math.round(+bq[k]); fixed += out[k]; } });
  if (leg.length) { const rest = Math.max(0, (ln.qty || 0) - fixed); leg.forEach((k, i) => { out[k] = Math.floor(rest / leg.length) + (i < rest % leg.length ? 1 : 0); }); }
  return out;
}
const planOpen = ln => Math.max(0, (ln.qty || 0) - Object.values(planBq(ln)).reduce((a, b) => a + b, 0));   /* atanmamış adet */
/* orders: hesaba girecek siparişler (sayfa süzer: arşiv / iletişim kartları hariç). Dönüş:
   R: Map("orderId|lineId" → {st: "done"|"full"|"part"|"none", parts:[{m, qty, start, end, days, past}], open, end (ms|null), partEnd}),
   queue: {m: [{o, l, qty, start, end, days, past}]}, free: {m: ms} */
/* (2026-12-08) MAKİNE BAZINDA YAPILAN + ONAY + SIRA — makine sayfası yazar:
   ln.bd[m] = bu makinede yapılan (sipariş birimiyle), ln.bdt[m] = son sayım zamanı,
   ln.fin[m] = "✓ Bitti" ONAYLANDIĞI zaman (iş sıradan çıkar, geçmişte kalır), ln.qo[m] = makinedeki sıra no (1, 2, 3…; yoksa bağlanma zamanı).
   Sayım varsa kalan = bq − bd ve süre SON SAYIMDAN itibaren hesaplanır; yoksa bağlanma anından (zamana göre).
   Adet / süre dolunca iş SIRADAN OTOMATİK ÇIKMAZ: ask = true ("Bitti mi?"), çıkarmak için onay gerekir. */
const planBd = (ln, m) => Math.max(0, Math.round(+((ln.bd || {})[m]) || 0));
const planDone = ln => Math.max(+ln.done || 0, Object.values(ln.bd || {}).reduce((s, v) => s + (+v || 0), 0));   /* satırın yapılanı: elle girilen ile makine sayımlarının toplamından büyüğü */
function planCompute(looms, orders, off, now) {
  now = now || Date.now(); const R = new Map(), queue = {}, free = {}, jobs = [], fins = new Map();
  Object.keys(looms).forEach(id => { queue[id] = []; free[id] = 0; });
  orders.forEach(o => planArr(o.lines).forEach(l => {
    if (l.comp) return; const k = o.id + "|" + l.id;
    Object.entries(planBq(l)).forEach(([m, q]) => {
      if (!looms[m] || !(q > 0)) return;
      if ((l.fin || {})[m]) { if (!fins.has(k)) fins.set(k, []); fins.get(k).push({ m, qty: q, done: planBd(l, m), at: +l.fin[m] }); return; }
      const qo = +((l.qo || {})[m]); jobs.push({ o, l, m, q, at: +l.bound[m] || now, key: qo > 0 ? qo : 1e6 + (+l.bound[m] || now) / 1e13 });
    });
  }));
  jobs.sort((a, b) => a.key - b.key || a.at - b.at || (a.o.created || 0) - (b.o.created || 0));
  const parts = new Map();
  jobs.forEach(j => {
    const m = looms[j.m], adj = +((((j.o.adj || {})[j.l.id]) || {})[j.m]) || 0, bd = planBd(j.l, j.m), bdt = +((j.l.bdt || {})[j.m]) || 0;
    const left = Math.max(0, j.q - bd), anchor = bd > 0 && bdt ? bdt : j.at, d = Math.max(0, left * planMpp(j.l, m) / planRate(m) + adj);
    const start = Math.max(anchor, free[j.m] || 0), end = planAddWorkDays(start, d, off);
    const p = { m: j.m, qty: j.q, done: bd, left, start, end, days: d, past: end <= now, ask: end <= now || left <= 0, counted: bd > 0 };
    free[j.m] = end; queue[j.m].push({ o: j.o, l: j.l, ...p });
    const k = j.o.id + "|" + j.l.id; if (!parts.has(k)) parts.set(k, []); parts.get(k).push(p);
  });
  orders.forEach(o => planArr(o.lines).forEach(l => {
    const k = o.id + "|" + l.id; if (l.comp) return;
    const ps = parts.get(k) || [], fn = fins.get(k) || [], open = planOpen(l), pe = ps.length ? Math.max(...ps.map(p => p.end)) : null;
    if ((l.qty || 0) - planDone(l) <= 0 && !ps.length) { R.set(k, { st: "done", parts: [], fin: fn, open: 0, end: null, partEnd: null }); return; }
    R.set(k, { st: !ps.length && !fn.length ? "none" : open > 0 ? "part" : "full", parts: ps, fin: fn, open, end: open > 0 ? null : (pe || (fn.length ? Math.max(...fn.map(f => f.at)) : null)), partEnd: pe });
  }));
  Object.keys(free).forEach(id => { if (!(free[id] > now)) free[id] = now; });
  return { R, queue, free };
}
function planOrder(P, o) {   /* siparişin özeti: bitiş (hepsi atanmışsa), atanmamış satır sayısı */
  const xs = planArr(o.lines).filter(l => !l.comp && ((l.qty || 0) - planDone(l) > 0 || (P.R.get(o.id + "|" + l.id) || {}).parts?.length)).map(l => P.R.get(o.id + "|" + l.id)).filter(Boolean);
  if (!xs.length) return null;
  const open = xs.filter(x => x.open > 0).length, ends = xs.map(x => x.partEnd).filter(Boolean), pe = ends.length ? Math.max(...ends) : null;
  return { end: open ? null : (pe ? new Date(pe) : null), partEnd: pe ? new Date(pe) : null, open, n: xs.length, xs, openQty: xs.reduce((s, x) => s + x.open, 0) };
}
