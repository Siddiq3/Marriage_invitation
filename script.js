{
  const W = window.WEDDING, $ = s => document.querySelector(s);

  // Function cards
  for (const e of W.events) {
    const li = document.createElement('li');
    const add = (tag, text) => { if (text) { const n = document.createElement(tag); n.textContent = text; li.append(n); } };
    add('h3', e.name); add('b', e.day); add('p', e.month);
    add('p', [e.weekday, e.time].filter(Boolean).join(', ')); add('p', e.place);
    $('#events').append(li);
  }

  // Buttons
  $('#cal').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: 'Wedding of Akash and Rakshita', dates: '20261231/20270101',
    location: 'Gundagi Function Hall, Jewargi Road, Sindagi, Karnataka 586128' });
  const page = location.href.split('#')[0];
  $('#share').href = 'https://wa.me/?text=' + encodeURIComponent('You are invited to the wedding of Akash and Rakshita on Thursday, 31 December 2026, at Gundagi Function Hall, Sindagi.\n' + page);
  if (W.whatsapp) {
    $('#rsvp').hidden = false;
    $('#rsvp').href = 'https://wa.me/' + W.whatsapp + '?text=' + encodeURIComponent('Namaste! We will be there for the wedding of Akash and Rakshita. Name: , number of guests: ');
  }

  // Photos: [file, description, tilt, wide]
  const photos = [
    ['12', 'Laughing together by the waves', -1.2, 1], ['01', 'Looking at each other on the shore', 1.4], ['02', 'Walking along the wet sand', -1],
    ['10', 'With a bouquet of red roses', 1.1], ['09', 'Forehead to forehead', -.8, 1], ['11', 'A quiet smile in warm light', 1.5],
    ['03', 'Her head on his shoulder, facing the sea', .9, 1], ['06', 'In red and black by the trees', -1.4], ['13', 'Holding each other by the sea', 1.2],
    ['07', 'Standing by the rocks', -1, 1], ['08', 'Eyes closed, side by side', 1, 1]];
  const box = $('#prints'), viewer = $('#viewer');
  for (const [f, alt, tilt, wide] of photos) {
    const b = document.createElement('button'), i = new Image();
    b.type = 'button'; b.style.setProperty('--t', tilt); if (wide) b.className = 'wide';
    i.loading = 'lazy'; i.src = `assets/photos/${f}.jpg`; i.alt = alt; b.append(i);
    b.onclick = () => { const v = viewer.querySelector('img'); v.src = i.src; v.alt = alt; viewer.showModal(); };
    box.append(b);
  }
  viewer.onclick = () => viewer.close();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => { for (const x of list) if (x.isIntersecting) { x.target.classList.remove('far'); seen.unobserve(x.target); } }, { threshold: .05 });
    for (const b of box.children) { b.classList.add('far'); seen.observe(b); }
  }

  // Scroll position drives each scene (0 at the start, 1 at the end)
  const scenes = [...document.querySelectorAll('[data-scene]')];
  let queued = false;
  const draw = () => {
    queued = false;
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const pinned = s.querySelector('.stage');
      const p = pinned ? -r.top / (r.height - vh) : (vh - r.top) / (r.height + (s.matches('.count') ? 0 : vh));
      s.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();

  // Countdown
  const end = new Date(W.countdownTo).getTime(), cells = document.querySelectorAll('#clock b');
  const tick = () => {
    const left = Math.floor((end - Date.now()) / 1000);
    if (left <= 0) {
      $('#clock').hidden = true; $('#clock').style.display = 'none';
      $('#count-title').textContent = left > -86400 ? 'Today is the day' : 'Thank you for your blessings';
      return;
    }
    [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60].forEach((v, i) => cells[i].textContent = v);
    setTimeout(tick, 1000);
  };
  tick();
}
