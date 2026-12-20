SJ.start(function () {
  const $ = (id) => document.getElementById(id)
  const DURATIONS = [
    { value: '', label: 'Any length' },
    { value: 'short', label: 'Up to 5 days' },
    { value: 'mid', label: '6 to 9 days' },
    { value: 'long', label: '10 days or more' },
  ]
  const SORTS = [
    { value: 'recommended', label: 'Recommended' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
    { value: 'rating', label: 'Highest rated' },
    { value: 'days', label: 'Shortest first' },
  ]

  const qEl = $('tour-q')
  const destEl = $('tour-dest')
  const lenEl = $('tour-len')
  const sortEl = $('tour-sort')

  destEl.innerHTML =
    '<option value="">All destinations</option>' +
    SJ.DESTINATIONS.map((d) => `<option value="${d.slug}">${SJ.esc(d.name)}</option>`).join('')
  lenEl.innerHTML = DURATIONS.map((d) => `<option value="${d.value}">${d.label}</option>`).join('')
  sortEl.innerHTML = SORTS.map((s) => `<option value="${s.value}">${s.label}</option>`).join('')
  $('style-chips').innerHTML = SJ.TOUR_STYLES.map((s) => `<button type="button" class="chip" data-style="${SJ.esc(s)}">${SJ.esc(s)}</button>`).join('')

  function read() {
    return {
      q: SJ.param('q') || '',
      style: SJ.param('style') || '',
      duration: SJ.param('duration') || '',
      destination: SJ.param('destination') || '',
      sort: SJ.param('sort') || 'recommended',
    }
  }

  function setParam(key, value) {
    const p = new URLSearchParams(location.search)
    if (value) p.set(key, value)
    else p.delete(key)
    const qs = p.toString()
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''))
    paint()
  }

  function clearAll() {
    history.replaceState(null, '', location.pathname)
    paint()
    qEl.focus()
  }

  function results(s) {
    const needle = s.q.trim().toLowerCase()
    const out = SJ.TOURS.filter((t) => {
      if (needle && `${t.title} ${t.summary} ${t.route}`.toLowerCase().indexOf(needle) === -1) return false
      if (s.style && t.style !== s.style) return false
      if (s.destination && t.destinations.indexOf(s.destination) === -1) return false
      if (s.duration === 'short' && t.days > 5) return false
      if (s.duration === 'mid' && (t.days < 6 || t.days > 9)) return false
      if (s.duration === 'long' && t.days < 10) return false
      return true
    })
    const by = {
      recommended: null,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      days: (a, b) => a.days - b.days,
    }[s.sort]
    return by ? out.slice().sort(by) : out
  }

  function paint() {
    const s = read()
    if (qEl.value !== s.q) qEl.value = s.q
    destEl.value = s.destination
    lenEl.value = s.duration
    sortEl.value = s.sort

    document.querySelectorAll('[data-style]').forEach((chip) => {
      const active = chip.getAttribute('data-style') === s.style
      chip.classList.toggle('is-active', active)
      chip.setAttribute('aria-pressed', String(active))
    })

    const list = results(s)
    const filtered = !!(s.q || s.style || s.duration || s.destination)
    const grid = $('tour-grid')
    const empty = $('tour-empty')

    $('tour-count').innerHTML =
      `<strong>${list.length}</strong> ${list.length === 1 ? 'tour' : 'tours'}` +
      (filtered ? (list.length === 1 ? ' matches your filters' : ' match your filters') : '')
    $('tour-clear').hidden = !filtered

    if (list.length) {
      empty.hidden = true
      grid.innerHTML = list
        .map((t, i) => `<div class="reveal">${SJ.tourCard(t, { priority: i < 3 })}</div>`)
        .join('')
    } else {
      grid.innerHTML = ''
      empty.hidden = false
      empty.innerHTML = `<div class="empty">
        <span class="empty__icon">${SJ.icon('search')}</span>
        <h3>No tours match those filters</h3>
        <p>Try a different destination or length, or ask us to build a private route around your dates.</p>
        <button type="button" class="btn btn--outline" id="empty-clear"><span>Clear all filters</span></button>
      </div>`
      $('empty-clear').addEventListener('click', clearAll)
    }

    SJ.wireSaves()
    SJ.reveal()
  }

  qEl.addEventListener('input', () => setParam('q', qEl.value))
  destEl.addEventListener('change', () => setParam('destination', destEl.value))
  lenEl.addEventListener('change', () => setParam('duration', lenEl.value))
  sortEl.addEventListener('change', () => setParam('sort', sortEl.value === 'recommended' ? '' : sortEl.value))
  document.querySelectorAll('[data-style]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const value = chip.getAttribute('data-style')
      const current = read().style
      setParam('style', value && value !== current ? value : '')
    })
  })
  $('tour-clear').addEventListener('click', clearAll)

  paint()
})
