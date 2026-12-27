'use strict';
(() => {
  const costs = document.querySelectorAll('.g-cost');
  if (costs.length) {
    const changeAt = Date.parse("2027-01-15T00:00:00+03:00");
    let timer;
    const refresh = () => {
      clearTimeout(timer);
      const remaining = changeAt - Date.now();
      const current = remaining > 0 ? 'now' : 'next';
      costs.forEach(box => {
        if (box.dataset.period === current) return;
        box.dataset.period = current;
        box.querySelector('output').textContent = current === 'now'
          ? 'Bugünkü fiyatlar 14 Ocak 2027 sonuna kadar geçerli.'
          : 'Şu anda 15 Ocak 2027 tarifesi uygulanıyor.';
      });
      if (remaining > 0) timer = setTimeout(refresh, Math.min(remaining, 86400000));
    };
    refresh();
    window.addEventListener('pageshow',refresh);
    document.addEventListener('visibilitychange',refresh);
  }
  const list = document.querySelector('.g-check');
  if (list) {
    const boxes = Array.from(list.querySelectorAll('input'));
    const summarize = () => {
      const n = boxes.filter(field => field.checked).length;
      list.querySelector('output').textContent = n === boxes.length
        ? 'Tüm kontroller tamamlandı.' : n + ' / ' + boxes.length + ' kontrol tamamlandı';
    };
    list.addEventListener('change',summarize);
    window.addEventListener('pageshow',summarize);
    summarize();
  }
  const day = document.querySelector('#trDate');
  if (day) {
    const hour = document.querySelector('#trTime');
    const result = document.querySelector('#deTime');
    const dateParts = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const tr = Object.fromEntries(dateParts.map(p=>[p.type,p.value]));
    day.value = [tr.year,tr.month,tr.day].join('-');
    const fmt = new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Berlin',day:'numeric',month:'long',year:'numeric',weekday:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
    const update = () => {
      const instant = new Date(day.value + 'T' + hour.value + ':00+03:00');
      result.textContent = day.validity.valid && hour.validity.valid && Number.isFinite(instant.getTime())
        ? 'Almanya’da ' + fmt.format(instant) : 'Geçerli bir tarih ve saat seç.';
    };
    for(const field of [day,hour]) field.addEventListener('input',update);
    window.addEventListener('pageshow',update);
    update();
  }
})();
