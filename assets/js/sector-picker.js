/**
 * "See your program in 10 seconds": the visitor picks a business type and the hero changes to it —
 * the title, what they gain, a small preview of the app with sample numbers, the figures ribbon and
 * the trial button (which opens the trial on the same sector, so it comes with that sector's sample data).
 * The choice is remembered on this browser; before any choice the page stays as it was.
 */
(function () {
  'use strict';

  var KEY = 'tassis_sector';
  var TRIAL = 'https://tassis.tech/start-trial';

  var S = {
    commercial: {
      title: 'محلك كله في <span class="text-gradient">شاشة واحدة</span>: بيع، مخزن، وحسابات',
      sub: 'فاتورة في ثواني، مخزون مظبوط من غير جرد يدوي، وتعرف كسبت كام النهارده من غير ما تفتح دفتر.',
      gains: ['كاشير سريع بالباركود ويطبع على أي طابعة', 'تنبيه قبل ما الصنف يخلص', 'حسابات العملاء والموردين والآجل أوتوماتيك'],
      cta: 'جرّب برنامج المحلات مجاناً 14 يوم',
      app: {
        title: 'لوحة المحل',
        kpis: [['مبيعات النهارده', '18,450 ج', '+12%'], ['فواتير', '64', '+8'], ['أصناف قربت تخلص', '3', '']],
        rows: [
          ['fa-receipt', 'فاتورة #1042 · أحمد سمير', '1,250 ج', 'g', 'مدفوعة'],
          ['fa-box', 'زيت 1 لتر', '4 باقيين', 'a', 'قرّب يخلص'],
          ['fa-truck', 'مورد النيل للتوريدات', '8,000 ج', 'b', 'آجل'],
        ],
      },
      stats: [['30 ثانية', 'متوسط وقت الفاتورة'], ['0', 'جرد يدوي آخر الشهر'], ['+50', 'تقرير جاهز'], ['14 يوم', 'تجربة مجانية كاملة']],
    },
    cafe: {
      title: 'كافيهك ماشي لوحده: <span class="text-gradient">طلبات، مطبخ، وورديات</span>',
      sub: 'الكاشير يسجّل الطلب، المطبخ يشوفه على الشاشة فوراً، وآخر الوردية تعرف الدرج فيه كام بالظبط.',
      gains: ['مخطط طاولات وطلبات صالة وتيك أواي ودليفري', 'شاشة مطبخ بصوت تنبيه وعداد وقت', 'تقفيل وردية بالدرج ونقاط ولاء للعملاء'],
      cta: 'جرّب برنامج الكافيهات مجاناً 14 يوم',
      app: {
        title: 'الكافيه دلوقتي',
        kpis: [['طلبات النهارده', '128', '+15%'], ['طاولات مشغولة', '9 / 14', ''], ['الأكتر طلباً', 'لاتيه', '']],
        rows: [
          ['fa-chair', 'طاولة 4 · 3 أصناف', '185 ج', 'a', 'في المطبخ'],
          ['fa-motorcycle', 'دليفري · مدينة نصر', '240 ج', 'b', 'في الطريق'],
          ['fa-cash-register', 'وردية الصبح · الدرج', '6,320 ج', 'g', 'مظبوط'],
        ],
      },
      stats: [['3 دقايق', 'متوسط تجهيز الطلب'], ['0', 'طلبات بتضيع بين الكاشير والمطبخ'], ['ثانية واحدة', 'تقفيل الوردية'], ['14 يوم', 'تجربة مجانية كاملة']],
    },
    hospital: {
      title: 'عيادتك منظمة من <span class="text-gradient">الحجز لحد الفاتورة</span>',
      sub: 'استقبال، قايمة انتظار، كشف، معمل، أشعة، وصيدلية في مكان واحد، وكل مريض ملفه قدامك.',
      gains: ['حجز وقايمة انتظار على شاشة', 'ملف المريض بالكشوفات والتحاليل والأشعة', 'فاتورة الخدمات والتأمين في نفس اللحظة'],
      cta: 'جرّب برنامج العيادات مجاناً 14 يوم',
      app: {
        title: 'الاستقبال',
        kpis: [['حجوزات النهارده', '42', '+6'], ['في الانتظار', '7', ''], ['متوسط الانتظار', '11 د', '-4 د']],
        rows: [
          ['fa-user-doctor', 'د. منى · باطنة', 'رقم 12', 'b', 'جوه الكشف'],
          ['fa-flask', 'تحليل صورة دم كاملة', 'محمد علي', 'a', 'في المعمل'],
          ['fa-file-invoice', 'فاتورة كشف + أشعة', '650 ج', 'g', 'مدفوعة'],
        ],
      },
      stats: [['11 دقيقة', 'متوسط الانتظار'], ['ملف واحد', 'لكل مريض بكل تاريخه'], ['0', 'ورق بيضيع'], ['14 يوم', 'تجربة مجانية كاملة']],
    },
    factory: {
      title: 'مصنعك تحت السيطرة: <span class="text-gradient">أوامر إنتاج، خامات، وجودة</span>',
      sub: 'تعرف كل أمر إنتاج واقف فين، الخامة هتكفّي ولا لأ، وتكلفة القطعة الحقيقية.',
      gains: ['أوامر إنتاج وتخطيط على خطوط الإنتاج', 'صرف خامات أوتوماتيك من المخزن', 'فحص جودة وتكلفة فعلية لكل منتج'],
      cta: 'جرّب برنامج المصانع مجاناً 14 يوم',
      app: {
        title: 'أرضية المصنع',
        kpis: [['أوامر شغالة', '6', ''], ['إنتاج النهارده', '1,240 قطعة', '+9%'], ['نسبة الجودة', '98.2%', '']],
        rows: [
          ['fa-gears', 'أمر #MO-118 · كراسي خشب', '70%', 'b', 'خط 2'],
          ['fa-cubes', 'خشب زان', 'يكفي 3 أيام', 'a', 'اطلب'],
          ['fa-clipboard-check', 'فحص دفعة #44', '200 قطعة', 'g', 'مقبولة'],
        ],
      },
      stats: [['تكلفة فعلية', 'لكل قطعة'], ['0', 'أوامر واقفة من غير ما تعرف'], ['لحظي', 'رصيد الخامات'], ['14 يوم', 'تجربة مجانية كاملة']],
    },
    general: {
      title: 'شغلك كله في <span class="text-gradient">برنامج واحد</span> يكبر معاك',
      sub: 'حسابات، مخزن، مبيعات، وموظفين. ابدأ باللي محتاجه النهارده وزوّد بعدين.',
      gains: ['محاسبة كاملة وقوائم مالية جاهزة', 'صلاحيات لكل موظف', 'بتشتغل من الموبايل واللابتوب'],
      cta: 'جرّب تأسيس مجاناً 14 يوم',
      app: {
        title: 'نظرة عامة',
        kpis: [['الإيرادات', '86,300 ج', '+11%'], ['المصروفات', '41,900 ج', ''], ['صافي الربح', '44,400 ج', '+18%']],
        rows: [
          ['fa-file-invoice', 'فاتورة #208', '3,400 ج', 'g', 'مدفوعة'],
          ['fa-user-tie', 'مرتبات الشهر', '22,000 ج', 'b', 'متسجلة'],
          ['fa-scale-balanced', 'ميزان المراجعة', 'متوازن', 'g', 'تمام'],
        ],
      },
      stats: [['+50', 'تقرير جاهز'], ['كل الأجهزة', 'موبايل ولابتوب'], ['24/7', 'دعم فني'], ['14 يوم', 'تجربة مجانية كاملة']],
    },
  };

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function trialUrl(sector) { return TRIAL + '?sector=' + encodeURIComponent(sector); }

  function readSaved() {
    try { var v = localStorage.getItem(KEY); return v && S[v] ? v : null; } catch (e) { return null; }
  }

  function save(sector) {
    try { localStorage.setItem(KEY, sector); } catch (e) { /* private mode */ }
  }

  function animate(el) {
    if (!el) return;
    el.classList.remove('sp-fade');
    void el.offsetWidth; // restart the animation
    el.classList.add('sp-fade');
  }

  function render(sector) {
    var s = S[sector];
    if (!s) return;

    document.querySelectorAll('.sp-chip').forEach(function (b) {
      var on = b.getAttribute('data-sector') === sector;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    $('spSplit').classList.add('picked');
    $('spTitle').innerHTML = s.title;
    $('spSub').textContent = s.sub;
    animate($('spTitle'));
    animate($('spSub'));

    var gains = $('spGains');
    gains.innerHTML = s.gains.map(function (g) { return '<li><i class="fa-solid fa-circle-check"></i>' + esc(g) + '</li>'; }).join('');
    gains.hidden = false;
    animate(gains);

    $('spCtaText').textContent = s.cta;
    $('spFine').hidden = false;

    var a = s.app;
    var app = $('spApp');
    app.innerHTML =
      '<div class="sp-bar"><span></span><span></span><span></span><b>tassis.tech</b></div>' +
      '<div class="sp-body">' +
        '<div class="sp-head"><div><h3>' + esc(a.title) + '</h3><small>صباح الخير، مدير</small></div>' +
        '<span class="sp-tag">بيانات نموذجية</span></div>' +
        '<div class="sp-kpis">' + a.kpis.map(function (k) {
          return '<div class="sp-kpi"><small>' + esc(k[0]) + '</small><strong>' + esc(k[1]) + '</strong>' +
            (k[2] ? ' <em>' + esc(k[2]) + '</em>' : '') + '</div>';
        }).join('') + '</div>' +
        '<div class="sp-rows">' + a.rows.map(function (r) {
          return '<div class="sp-row"><div class="sp-l"><i class="fa-solid ' + r[0] + '"></i>' + esc(r[1]) + '</div>' +
            '<div class="sp-r">' + esc(r[2]) + ' <span class="sp-pill ' + r[3] + '">' + esc(r[4]) + '</span></div></div>';
        }).join('') + '</div>' +
      '</div>';
    app.hidden = false;
    animate(app);

    var stats = $('spStats');
    if (stats) {
      stats.innerHTML = s.stats.map(function (p) {
        return '<div class="stat-item"><span class="stat-number">' + esc(p[0]) + '</span><span class="stat-label">' + esc(p[1]) + '</span></div>';
      }).join('');
      stats.classList.add('sp-stats');
      animate(stats);
    }

    // Every trial button on the page opens the trial on this sector.
    document.querySelectorAll('a[href^="' + TRIAL + '"]').forEach(function (l) { l.setAttribute('href', trialUrl(sector)); });

    // The matching card goes first in "Business sectors".
    var card = document.querySelector('.sector-card[data-sector="' + sector + '"]');
    if (card && card.parentElement && card.parentElement.firstElementChild !== card) {
      card.parentElement.insertBefore(card, card.parentElement.firstElementChild);
    }
    document.querySelectorAll('.sector-card[data-sector]').forEach(function (c) {
      c.classList.toggle('sp-match', c === card);
    });
  }

  function init() {
    var chips = $('spChips');
    if (!chips || !$('spSplit')) return;

    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.sp-chip');
      if (!b) return;
      var sector = b.getAttribute('data-sector');
      save(sector);
      render(sector);
    });

    var saved = readSaved();
    if (saved) render(saved);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
