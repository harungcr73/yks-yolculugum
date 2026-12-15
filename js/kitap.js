// Gerçekçi sayfa çevirme: yaprak ince dilimlere bölünür, dilimler zincir halinde döner
// ve kâğıt kıvrılarak çevrilir. Geniş ekranda çift sayfa, dar ekranda tek sayfa.
(() => {
  const DILIM = 14;
  const SURE = 1000;
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yumusat = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const okSol = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const okSag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  class Kitap {
    constructor(kok) {
      this.kok = kok;
      kok.classList.add('flip');
      kok.innerHTML = `
        <div class="flip-sahne">
          <div class="flip-kitap" tabindex="0" aria-label="Kitap önizlemesi. Sağ yarıya dokun ya da sağ ok tuşuyla ileri, sol yarıya dokun ya da sol ok tuşuyla geri çevir.">
            <div class="flip-yan flip-sol"><img alt=""><div class="flip-bos"></div></div>
            <div class="flip-yan flip-sag"><img alt=""><div class="flip-bos"></div></div>
            <div class="flip-golge"></div>
          </div>
        </div>
        <div class="flip-alt">
          <button class="ok-dugme" data-geri aria-label="Önceki sayfa">${okSol}</button>
          <p class="flip-sayac" aria-live="polite"></p>
          <button class="ok-dugme" data-ileri aria-label="Sonraki sayfa">${okSag}</button>
        </div>`;
      this.kitapEl = kok.querySelector('.flip-kitap');
      this.sol = kok.querySelector('.flip-sol');
      this.sag = kok.querySelector('.flip-sag');
      this.golge = kok.querySelector('.flip-golge');
      this.sayac = kok.querySelector('.flip-sayac');
      this.geriBtn = kok.querySelector('[data-geri]');
      this.ileriBtn = kok.querySelector('[data-ileri]');
      this.mesgul = false;
      this.tekMod = this.tekMi();

      this.geriBtn.addEventListener('click', () => this.cevir(-1));
      this.ileriBtn.addEventListener('click', () => this.cevir(1));
      this.kitapEl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); this.cevir(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); this.cevir(-1); }
      });
      let x0 = null;
      this.kitapEl.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
      this.kitapEl.addEventListener('pointerup', (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) { this.cevir(dx < 0 ? 1 : -1); return; }
        const r = this.kitapEl.getBoundingClientRect();
        this.cevir(e.clientX - r.left > r.width / 2 ? 1 : -1);
      });
      new ResizeObserver(() => {
        const tek = this.tekMi();
        if (tek === this.tekMod || this.mesgul || !this.resimler) return;
        const sayfa = this.tekMod ? this.j : Math.max(0, 2 * this.k - 1);
        this.tekMod = tek;
        if (tek) this.j = sayfa; else this.k = Math.ceil(sayfa / 2);
        this.ciz();
      }).observe(kok);
    }

    tekMi() { return this.kok.clientWidth < 700; }

    ac(kimlik, ad) {
      const veri = window.ONIZLEME[kimlik];
      this.kimlik = kimlik;
      this.ad = ad;
      this.toplam = veri.toplam;
      this.numaralar = veri.sayfalar;
      this.resimler = veri.sayfalar.map((_, i) => `assets/onizleme/${kimlik}/${i}.webp`);
      this.resimler.forEach((s) => { const im = new Image(); im.src = s; });
      this.k = 0; this.j = 0;
      this.tekMod = this.tekMi();
      this.ciz();
    }

    etiket(i) { return i === 0 ? 'Kapak' : `Sayfa ${this.numaralar[i]}`; }

    // Görünen sayfalar
    gorunen() {
      const R = this.resimler;
      if (this.tekMod) return { sol: null, sag: this.j };
      return { sol: this.k === 0 ? null : 2 * this.k - 1, sag: 2 * this.k < R.length ? 2 * this.k : null };
    }
    sonMu() { return this.tekMod ? this.j >= this.resimler.length - 1 : 2 * this.k + 1 >= this.resimler.length; }
    basMi() { return this.tekMod ? this.j === 0 : this.k === 0; }

    yanKoy(el, i, bos) {
      const img = el.querySelector('img');
      const b = el.querySelector('.flip-bos');
      if (i === null || i === undefined) {
        img.hidden = true; b.hidden = false; b.innerHTML = bos;
      } else {
        img.hidden = false; b.hidden = true;
        img.src = this.resimler[i];
        img.alt = `${this.ad}, ${this.etiket(i).toLowerCase()}`;
      }
    }

    ciz() {
      this.kok.classList.toggle('tek', this.tekMod);
      const g = this.gorunen();
      this.yanKoy(this.sol, g.sol, `<span>PÜF Akademi</span><strong>${this.ad}</strong>`);
      this.yanKoy(this.sag, g.sag, `<span>Kitabın tamamı ${this.toplam} sayfa.</span><strong>Devamı uygulamada.</strong>`);
      const yazilar = [g.sol, g.sag].filter((x) => x !== null).map((i) => this.etiket(i));
      this.sayac.innerHTML = `<strong>${yazilar.join(' ve ') || 'Son'}</strong>${this.toplam} sayfalık kitaptan kapak ve en iyi ${this.resimler.length - 1} sayfa`;
      this.geriBtn.disabled = this.basMi();
      this.ileriBtn.disabled = this.sonMu();
    }

    yaprakYap(yon, onSrc, arkaSrc, W, H) {
      const y = document.createElement('div');
      y.className = `yaprak ${yon > 0 ? 'yaprak-ileri' : 'yaprak-geri'}`;
      const w = W / DILIM;
      let ebeveyn = y;
      const dilimler = [];
      for (let k = 0; k < DILIM; k++) {
        const d = document.createElement('div');
        d.className = 'yaprak-dilim';
        d.style.width = `${w + 2}px`;
        if (k > 0) d.style[yon > 0 ? 'left' : 'right'] = `${w}px`;
        const on = document.createElement('div');
        const arka = document.createElement('div');
        on.className = 'yuz yuz-on'; arka.className = 'yuz yuz-arka';
        const onDilim = yon > 0 ? k : DILIM - 1 - k;
        const arkaDilim = yon > 0 ? DILIM - 1 - k : k;
        [[on, onSrc, onDilim], [arka, arkaSrc, arkaDilim]].forEach(([el, src, s]) => {
          if (src) {
            el.style.backgroundImage = `url("${src}")`;
            el.style.backgroundSize = `${W}px ${H}px`;
            el.style.backgroundPosition = `${-s * w}px 0`;
          } else el.classList.add('yuz-kagit');
        });
        d.append(on, arka);
        ebeveyn.appendChild(d);
        dilimler.push(d);
        ebeveyn = d;
      }
      return { y, dilimler };
    }

    cevir(yon) {
      if (this.mesgul || !this.resimler) return;
      if (yon > 0 && this.sonMu()) return;
      if (yon < 0 && this.basMi()) return;
      const R = this.resimler;
      const W = this.sag.clientWidth, H = this.sag.clientHeight;
      let onSrc, arkaSrc, bitir, ters = false, yaprakYon = yon;

      if (this.tekMod) {
        if (yon > 0) {
          onSrc = R[this.j]; arkaSrc = null;
          this.j++; this.yanKoy(this.sag, this.j, '');
        } else {
          onSrc = R[this.j - 1]; arkaSrc = null; ters = true; yaprakYon = 1;
          this.j--;
        }
        bitir = () => this.ciz();
      } else if (yon > 0) {
        const k = this.k;
        onSrc = R[2 * k]; arkaSrc = R[2 * k + 1];
        this.k++;
        this.yanKoy(this.sag, 2 * this.k < R.length ? 2 * this.k : null, `<span>Kitabın tamamı ${this.toplam} sayfa.</span><strong>Devamı uygulamada.</strong>`);
        bitir = () => this.ciz();
      } else {
        const k = this.k;
        onSrc = R[2 * k - 1]; arkaSrc = R[2 * k - 2];
        this.k--;
        this.yanKoy(this.sol, this.k === 0 ? null : 2 * this.k - 1, `<span>PÜF Akademi</span><strong>${this.ad}</strong>`);
        bitir = () => this.ciz();
      }

      if (azHareket) { bitir(); return; }
      this.mesgul = true;
      const { y, dilimler } = this.yaprakYap(yaprakYon, onSrc, arkaSrc, W, H);
      this.kitapEl.appendChild(y);
      const golgeSol = yaprakYon > 0 ? (this.tekMod ? 0 : W) : 0;
      this.golge.style.left = `${golgeSol}px`;
      this.golge.style.width = `${W}px`;
      this.golge.classList.toggle('golge-ters', yaprakYon < 0);
      const t0 = performance.now();
      const kare = (t) => {
        let p = Math.min(1, (t - t0) / SURE);
        const e = yumusat(ters ? 1 - p : p);
        const aci = 180 * e;
        const kivrim = 55 * Math.sin(Math.PI * e);
        let onceki = 0;
        dilimler.forEach((d, k) => {
          const oran = Math.pow(k / (DILIM - 1), 1.5);
          const mutlak = Math.min(180, Math.max(0, aci - kivrim * 0.45 + kivrim * oran));
          const goreli = mutlak - onceki;
          onceki = mutlak;
          d.style.transform = `rotateY(${yaprakYon > 0 ? -goreli : goreli}deg)`;
          const isik = Math.sin((mutlak * Math.PI) / 180);
          d.style.setProperty('--golge', (0.42 * isik).toFixed(3));
          d.style.setProperty('--parla', (0.18 * Math.max(0, Math.cos(((mutlak - 40) * Math.PI) / 180)) * isik).toFixed(3));
        });
        this.golge.style.opacity = (0.55 * Math.sin(Math.PI * e)).toFixed(3);
        if (p < 1) requestAnimationFrame(kare);
        else {
          y.remove();
          this.golge.style.opacity = 0;
          this.mesgul = false;
          bitir();
        }
      };
      requestAnimationFrame(kare);
    }
  }
  window.Kitap = Kitap;
})();
