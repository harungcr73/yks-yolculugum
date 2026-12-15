// YKS Yolculuğum tanıtım sitesi
document.documentElement.classList.add('js');

const MAGAZA = {
  APP_STORE_URL: 'https://apps.apple.com/tr/app/yks-yolculu%C4%9Fum/id6837981255',
  PLAY_URL: 'https://play.google.com/store/apps/details?id=com.yksyolculugum.yks_yolculugum',
};
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sayi = (n) => n.toLocaleString('tr-TR');
const sinirla = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const yumusak = (a, b, v) => { const t = sinirla((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---------- Sınav geri sayımı (ÖSYM: TYT 19 Haziran 2027) ----------
const TYT = new Date(2027, 5, 19);
const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
const kalan = Math.max(0, Math.round((TYT - bugun) / 86400000));
$$('[data-geri-sayim]').forEach((el) => { el.textContent = sayi(kalan); });

// ---------- Mağaza düğmeleri ----------
const appleSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
const playSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4de9e2" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#ffc94a" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.8 2.2c1.1.6 1.1 1.8 0 2.4z"/><path fill="#d86cff" d="M13.4 12 3.6 21.7c.4.2.9.2 1.4-.1l11.8-6.2z"/><path fill="#a14cff" d="M3.6 2.3 13.4 12l3.4-3.4L5 2.4c-.5-.3-1-.3-1.4-.1z"/></svg>';
const magazaDugmesi = (url, svg, ust, alt) => `<a class="magaza" href="${url}" target="_blank" rel="noopener">${svg}<span><small>${ust}</small>${alt}</span></a>`;
$$('[data-magaza]').forEach((el) => {
  el.innerHTML = magazaDugmesi(MAGAZA.APP_STORE_URL, appleSvg, "App Store'dan", 'İndir') + magazaDugmesi(MAGAZA.PLAY_URL, playSvg, "Google Play'den", 'İndir');
});

// ---------- PÜF Akademi kütüphanesi (uygulamadaki lib/shop.dart ile aynı) ----------
const K = (id, ad, sayfa, soru = 0) => ({ id, ad, sayfa, soru });
const KITAP = Object.fromEntries([
  K('tyt_dil_bilgisi', 'TYT Türkçe: Dil Bilgisi', 59, 173), K('tyt_paragraf', 'TYT Paragraf Soru Bankası', 367, 906),
  K('tyt_matematik', 'TYT Matematik', 81, 220), K('tyt_problemler', 'TYT Problemler Soru Bankası', 54, 150),
  K('tyt_geometri', 'TYT Geometri', 60, 157), K('tyt_fizik', 'TYT Fizik', 32, 81), K('tyt_kimya', 'TYT Kimya', 28, 71),
  K('tyt_biyoloji', 'TYT Biyoloji', 28, 68), K('tyt_tarih', 'TYT Tarih', 27, 61), K('tyt_cografya', 'TYT Coğrafya', 22, 49),
  K('tyt_felsefe', 'TYT Felsefe', 21, 49), K('tyt_din', 'TYT Din Kültürü', 21, 49),
  K('ayt_matematik', 'AYT Matematik', 53, 144), K('ayt_geometri', 'AYT Geometri', 30, 94), K('ayt_fizik', 'AYT Fizik', 38, 100),
  K('ayt_kimya', 'AYT Kimya', 39, 100), K('ayt_biyoloji', 'AYT Biyoloji', 45, 100), K('ayt_edebiyat', 'AYT Edebiyat', 59, 168),
  K('ayt_tarih', 'AYT Tarih', 33, 90), K('ayt_cografya', 'AYT Coğrafya', 32, 90), K('ayt_felsefe', 'AYT Felsefe Grubu', 31, 90),
  K('ayt_din', 'AYT Din Kültürü', 26, 80),
  K('ydt_grammar', 'YDT Grammar', 67, 225), K('ydt_vocabulary', 'YDT Vocabulary', 76, 179), K('ydt_reading', 'YDT Reading ve Soru Tipleri', 61, 175),
].map((k) => [k.id, k]));
const BUYUK = new Set(['tyt_dil_bilgisi', 'tyt_paragraf', 'tyt_matematik', 'tyt_problemler', 'tyt_geometri', 'ayt_matematik', 'ayt_edebiyat', 'ydt_grammar', 'ydt_vocabulary', 'ydt_reading']);
const tekFiyat = (id) => (BUYUK.has(id) ? 79 : 49);
const DENEME_SET = 79;

const ALAN = {
  tyt: { ad: 'TYT', plan: ['tyt_master_plan', 'TYT Master Plan', 57], kitaplar: ['tyt_dil_bilgisi', 'tyt_paragraf', 'tyt_matematik', 'tyt_problemler', 'tyt_geometri', 'tyt_fizik', 'tyt_kimya', 'tyt_biyoloji', 'tyt_tarih', 'tyt_cografya', 'tyt_felsefe', 'tyt_din'], deneme: ['tyt', 'TYT Genel Deneme', 120, 165, [35, 35, 36, 35, 35]] },
  say: { ad: 'AYT Sayısal', plan: ['ayt_say_master_plan', 'AYT Sayısal Master Plan', 58], kitaplar: ['ayt_matematik', 'ayt_geometri', 'ayt_fizik', 'ayt_kimya', 'ayt_biyoloji'], deneme: ['ayt_say', 'AYT Sayısal Deneme', 80, 180, [25, 26, 24, 26, 25]] },
  ea: { ad: 'AYT Eşit Ağırlık', plan: ['ayt_ea_master_plan', 'AYT Eşit Ağırlık Master Plan', 58], kitaplar: ['ayt_matematik', 'ayt_geometri', 'ayt_edebiyat', 'ayt_tarih', 'ayt_cografya'], deneme: ['ayt_ea', 'AYT Eşit Ağırlık Deneme', 80, 180, [27, 26, 25, 27, 26]] },
  soz: { ad: 'AYT Sözel', plan: ['ayt_soz_master_plan', 'AYT Sözel Master Plan', 58], kitaplar: ['ayt_edebiyat', 'ayt_tarih', 'ayt_cografya', 'ayt_felsefe', 'ayt_din'], deneme: ['ayt_soz', 'AYT Sözel Deneme', 80, 180, [29, 28, 27, 28, 29]] },
  dil: { ad: 'YDT', plan: ['ydt_master_plan', 'YDT İngilizce Master Plan', 58], kitaplar: ['ydt_grammar', 'ydt_vocabulary', 'ydt_reading'], deneme: ['ydt', 'YDT Deneme', 80, 180, [31, 30, 28, 27, 28]] },
};

function ozet(anahtar) {
  const a = ALAN[anahtar];
  const kitaplar = a.kitaplar.map((k) => KITAP[k]);
  const [, , soru, , dSayfa] = a.deneme;
  const sayfa = a.plan[2] + kitaplar.reduce((t, k) => t + k.sayfa, 0) + dSayfa.reduce((t, s) => t + s, 0);
  const soruTop = kitaplar.reduce((t, k) => t + k.soru, 0) + soru * 5;
  const ayri = kitaplar.reduce((t, k) => t + tekFiyat(k.id), 0) + DENEME_SET;
  return { a, kitaplar, sayfa, soru: soruTop, ayri };
}

const kapak = (id, ad, bilgi) => `<figure class="kitap">
  <button class="kitap-ac" type="button" data-kitap="${id}" data-ad="${ad}" aria-label="${ad}: kapağı ve en iyi 6 sayfasını aç"><img src="assets/kapak/${id}.webp" alt="" width="300" height="424" loading="lazy"></button>
  <figcaption><span class="kitap-ad">${ad}</span><span class="kitap-bilgi">${bilgi}</span></figcaption>
</figure>`;

function rafiCiz(anahtar) {
  const o = ozet(anahtar);
  const [pId, pAd, pSayfa] = o.a.plan;
  const [dId, dAd, dSoru, dSure, dSayfa] = o.a.deneme;
  $('[data-raf-ozet]').innerHTML = `<strong>${o.a.ad}</strong> rafında 1 Master Plan, ${o.kitaplar.length} konu ve soru kitabı ve 5 deneme var: toplam <strong>${sayi(o.sayfa)} sayfa</strong>, <strong>${sayi(o.soru)} özgün soru</strong>.`;
  $('[data-raf]').innerHTML = `
    <div>
      <div class="raf-baslik"><h3>Çalışma programı</h3><span>Yazdırılabilir, ${pSayfa} sayfa</span></div>
      <div class="plan-kart">
        ${kapak(pId, pAd, '')}
        <div>
          <h4>${pAd}</h4>
          <p>Sınava kadar haftalık programın ve takip sayfaların. Uygulamadaki planla aynı mantıkla hazırlandı; istersen yazdırıp masana as.</p>
          <ul><li>Sınav tanıtımı ve puan hesabı</li><li>Hedef belirleme ve başlangıç seviyesi</li><li>Haftalık programlar ve tekrar takvimi</li><li>Net takip çizelgeleri</li></ul>
        </div>
      </div>
    </div>
    <div>
      <div class="raf-baslik"><h3>Konu ve soru kitapları</h3><span>${o.kitaplar.length} kitap, hepsi çözümlü</span></div>
      <div class="raf">${o.kitaplar.map((k) => kapak(k.id, k.ad, `${sayi(k.soru)} özgün soru, ${k.sayfa} sayfa`)).join('')}</div>
    </div>
    <div>
      <div class="raf-baslik"><h3>Denemeler</h3><span>Her biri ${dSoru} soru ve ${dSure} dakika, net analizi ve çözümleriyle</span></div>
      <div class="raf">${dSayfa.map((s, i) => kapak(`${dId}_deneme_${i + 1}`, `${dAd} ${i + 1}`, `${dSoru} soru, ${s} sayfa`)).join('')}</div>
    </div>`;

  const tyt = ozet('tyt');
  let html = '';
  if (anahtar === 'tyt') {
    html += paketKart('TYT Paketi', 249, tyt.ayri, `TYT Master Plan, ${tyt.kitaplar.length} kitap ve 5 TYT denemesi`, true, 'Sadece TYT ve önlisans için yeterli');
    html += `<p class="paket-ipucu">AYT ya da YDT'ye de hazırlanıyorsan yukarıdan alanını seç: TYT ile birlikte aldığın paket daha avantajlı.</p>`;
  } else {
    html += paketKart(`TYT + ${o.a.ad} Paketi`, 349, tyt.ayri + o.ayri, `İki Master Plan, ${tyt.kitaplar.length + o.kitaplar.length} kitap ve 10 deneme`, true, 'En avantajlı seçenek');
    html += paketKart(`${o.a.ad} Paketi`, 199, o.ayri, `Master Plan, ${o.kitaplar.length} kitap ve 5 deneme`);
    html += paketKart('TYT Paketi', 249, tyt.ayri, `Master Plan, ${tyt.kitaplar.length} kitap ve 5 deneme`);
  }
  $('[data-paketler]').innerHTML = html;
}
function paketKart(ad, fiyat, ayri, icerik, one = false, not = '') {
  const fark = ayri - fiyat;
  return `<div class="paket ${one ? 'paket-one' : ''}">
    <div class="paket-ust"><h4>${ad}</h4>${not ? `<p class="paket-not">${not}</p>` : ''}</div>
    <p class="paket-icerik">${icerik}</p>
    <p class="paket-fiyat"><span class="tutar">${fiyat} TL</span>${fark > 0 ? `<span class="ayri">Tek tek ${sayi(ayri)} TL, pakette ${sayi(fark)} TL daha az</span>` : ''}</p>
  </div>`;
}

function sekmeGrubu(grup, secince) {
  const sekmeler = $$('button[role="tab"]', grup);
  const sec = (s) => {
    sekmeler.forEach((x) => { const v = x === s; x.setAttribute('aria-selected', String(v)); x.tabIndex = v ? 0 : -1; });
    secince(s);
  };
  sekmeler.forEach((s, i) => {
    s.tabIndex = i === 0 ? 0 : -1;
    s.addEventListener('click', () => sec(s));
    s.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = sekmeler[(i + (e.key === 'ArrowRight' ? 1 : -1) + sekmeler.length) % sekmeler.length];
      sec(n); n.focus();
    });
  });
}
sekmeGrubu($('.alan-sec'), (s) => rafiCiz(s.dataset.alan));
rafiCiz('tyt');

// ---------- Kitabın içi: sayfa çeviren kitap ----------
const iciKitap = new Kitap($('[data-ici-kitap]'));
iciKitap.ac('tyt_matematik', 'TYT Matematik');
sekmeGrubu($('.ici-sekmeler'), (s) => iciKitap.ac(s.dataset.kitap, s.textContent.trim()));

// ---------- Raftaki kitaba dokununca: kapak ve en iyi 6 sayfa ----------
const pencere = $('.kitap-pencere');
const pencereKitap = new Kitap($('[data-pencere-kitap]'));
let sonOdak = null;
document.addEventListener('click', (e) => {
  const b = e.target.closest('.kitap-ac');
  if (!b || !window.ONIZLEME[b.dataset.kitap]) return;
  sonOdak = b;
  const veri = window.ONIZLEME[b.dataset.kitap];
  $('[data-pencere-baslik]').textContent = b.dataset.ad;
  $('[data-pencere-alt]').textContent = `Kapak ve en iyi ${veri.sayfalar.length - 1} sayfa. Kitabın tamamı ${veri.toplam} sayfa.`;
  pencere.showModal();
  pencereKitap.ac(b.dataset.kitap, b.dataset.ad);
  $('.flip-kitap', pencere).focus();
});
$('[data-kapat]').addEventListener('click', () => pencere.close());
pencere.addEventListener('click', (e) => { if (e.target === pencere) pencere.close(); });
pencere.addEventListener('close', () => { if (sonOdak) sonOdak.focus(); });

// ---------- Hikâye metinleri ekrana girince gelir ----------
const hikayeler = $$('.hikaye-ic');
function hikayeKontrol() {
  hikayeler.forEach((el) => { if (!el.classList.contains('gorunur') && el.getBoundingClientRect().top < innerHeight * 0.88) el.classList.add('gorunur'); });
}
addEventListener('scroll', hikayeKontrol, { passive: true });
hikayeKontrol();

// Rakamlar sayarak gelir
const sayac = new IntersectionObserver((girdiler) => {
  girdiler.forEach((g) => {
    if (!g.isIntersecting) return;
    sayac.unobserve(g.target);
    const hedef = +g.target.dataset.say;
    if (azHareket) return;
    const t0 = performance.now();
    const adim = (t) => {
      const p = sinirla((t - t0) / 1400);
      g.target.textContent = sayi(Math.round(hedef * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  });
}, { threshold: 0.6 });
$$('[data-say]').forEach((el) => sayac.observe(el));

// ---------- SAHNE: kaydırdıkça ilerleyen hikâye ----------
const svg = $('.sahne-svg');
if (svg) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (id) => svg.getElementById(id);
  const oda = el('sahne-oda'), sinav = el('sahne-sinav'), sonuc = el('sahne-sonuc'), kampus = el('sahne-kampus');

  // Takvim çarpıları (7 x 5)
  const takvim = el('oda-takvim');
  const carpilar = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    if (r === 4 && c === 6) continue;
    const x = 492 + c * 22, y = 186 + r * 28;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${x} ${y}l12 14M${x + 12} ${y}l-12 14`);
    p.style.opacity = 0;
    takvim.appendChild(p); carpilar.push(p);
  }
  // Konfeti
  const konfeti = el('sonuc-konfeti');
  const renkler = ['#ffc94a', '#4de9e2', '#d86cff', '#ff7aa8', '#ffffff', '#a14cff'];
  for (let i = 0; i < 70; i++) {
    const r = document.createElementNS(NS, 'rect');
    r.setAttribute('width', 8 + Math.random() * 8); r.setAttribute('height', 4 + Math.random() * 6);
    r.setAttribute('fill', renkler[i % renkler.length]); r.setAttribute('class', 'konfeti');
    r.style.setProperty('--x', `${Math.random() * 1600}px`);
    r.style.setProperty('--kay', `${(Math.random() - 0.5) * 240}px`);
    r.style.setProperty('--sure', `${4 + Math.random() * 5}s`);
    r.style.setProperty('--gecikme', `${-Math.random() * 9}s`);
    if (azHareket) r.setAttribute('transform', `translate(${Math.random() * 1600} ${Math.random() * 900})`);
    konfeti.appendChild(r);
  }

  const kitaplar = [...el('oda-kitaplar').children];
  const barlar = [...el('oda-grafik').children];
  const parcalar = {
    duvar: el('oda-duvar-sabah'), gokSabah: el('oda-gok-sabah'), yildiz: el('oda-yildiz'), sehirIsik: el('oda-sehir-isik'),
    lamba: el('oda-lamba-isik'), huzme: el('oda-huzme'), kahve: el('oda-kahve'), akrep: el('oda-akrep'), yelkovan: el('oda-yelkovan'),
    pomodoro: el('oda-pomodoro'), sinavOgr: el('sinav-ogrenci'),
  };
  const kamera = (g, s, x = 800, y = 500) => g.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`);

  let capalar = [];
  const capalariOlc = () => {
    capalar = $$('[data-sahne]').map((b) => {
      const r = b.getBoundingClientRect();
      return { y: r.top + scrollY + Math.min(r.height, innerHeight) / 2, v: +b.dataset.sahne };
    }).sort((a, b) => a.y - b.y);
  };
  const ilerlemeCubugu = $('.ilerleme span');

  function ciz() {
    const merkez = scrollY + innerHeight / 2;
    let f = capalar[0].v;
    for (let i = 0; i < capalar.length - 1; i++) {
      const a = capalar[i], b = capalar[i + 1];
      if (merkez >= a.y && merkez <= b.y) { f = a.v + (b.v - a.v) * ((merkez - a.y) / (b.y - a.y)); break; }
      if (merkez > b.y) f = b.v;
    }
    ilerlemeCubugu.style.transform = `scaleX(${sinirla(scrollY / (document.documentElement.scrollHeight - innerHeight))})`;

    // Oda: gece -> sabah
    const t = sinirla(f / 2);
    oda.style.opacity = 1 - yumusak(2.3, 2.8, f);
    const kayX = innerWidth > 900 ? 300 * (1 - yumusak(0, 0.45, f)) : 0;
    oda.setAttribute('transform', `translate(${kayX} 0) translate(820 520) scale(${1 + 0.07 * t}) translate(-820 -520)`);
    parcalar.duvar.style.opacity = yumusak(0.2, 1, t) * 0.9;
    parcalar.gokSabah.style.opacity = yumusak(0.35, 1, t);
    parcalar.yildiz.style.opacity = 1 - yumusak(0.2, 0.7, t);
    parcalar.sehirIsik.style.opacity = 1 - yumusak(0.4, 0.9, t);
    parcalar.lamba.style.opacity = 1 - 0.75 * yumusak(0.4, 1, t);
    parcalar.huzme.style.opacity = yumusak(0.55, 1, t);
    parcalar.kahve.style.opacity = yumusak(0.6, 0.85, t);
    const kitapSay = Math.round(3 + t * (kitaplar.length - 3));
    kitaplar.forEach((k, i) => { k.style.opacity = i < kitapSay ? 1 : 0; });
    const carpiSay = Math.round(2 + t * 30);
    carpilar.forEach((c, i) => { c.style.opacity = i < carpiSay ? 1 : 0; });
    barlar.forEach((b, i) => { const h = (10 + i * 7) * (0.35 + 0.95 * t); b.setAttribute('y', 306 - h); b.setAttribute('height', h); });
    const dakika = (23 * 60 + 40 + t * 410) % 1440;
    parcalar.akrep.setAttribute('transform', `rotate(${((dakika / 60) % 12) * 30} 905 190)`);
    parcalar.yelkovan.setAttribute('transform', `rotate(${(dakika % 60) * 6} 905 190)`);
    parcalar.pomodoro.setAttribute('stroke-dashoffset', 94.2 * ((f * 3) % 1));

    // Sınav günü
    const sGir = yumusak(2.3, 2.8, f), sCik = yumusak(3.4, 3.9, f);
    sinav.style.opacity = sGir * (1 - sCik);
    kamera(sinav, 1 + 0.06 * sinirla((f - 2.3) / 1.6));
    parcalar.sinavOgr.setAttribute('transform', `translate(${260 + sinirla((f - 2.3) / 1.6) * 560} 0)`);

    // Sonuç
    const rGir = yumusak(3.4, 3.9, f), rCik = yumusak(4.4, 4.9, f);
    sonuc.style.opacity = rGir * (1 - rCik);
    kamera(sonuc, 1.06 - 0.06 * sinirla((f - 3.4) / 1.5));

    // Kampüs
    kampus.style.opacity = yumusak(4.4, 4.9, f);
    const kS = 1 + 0.08 * sinirla((f - 4.4) / 0.8);
    kampus.setAttribute('transform', `translate(0 110) translate(800 600) scale(${kS}) translate(-800 -600)`);

    // Görünmeyen sahneyi çizdirme
    [oda, sinav, sonuc, kampus].forEach((g) => { g.style.visibility = +g.style.opacity < 0.01 ? 'hidden' : 'visible'; });
  }

  let bekliyor = false;
  const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(() => { bekliyor = false; ciz(); }); } };
  addEventListener('scroll', iste, { passive: true });
  addEventListener('resize', () => { capalariOlc(); iste(); });
  addEventListener('load', () => { capalariOlc(); ciz(); });
  capalariOlc(); ciz();
}
