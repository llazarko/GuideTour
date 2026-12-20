// Shared helpers for the Llazarko Tours site: icons, header, footer, storage,
// departure dates, validation, dialogs and small HTML builders.
// Plain JavaScript. No build step, no framework, no server.
(function () {
  const SJ = (window.SJ = window.SJ || {})

  // --- icons (inline SVG, lucide style) ------------------------------------
  const P = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    gauge: '<path d="m12 14 3.5-3.5"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/>',
    quote: '<path d="M10 11H6a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3M19 11h-4a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3"/><path d="M5 11v3a6 6 0 0 0 5 5.9M14 11v3a6 6 0 0 0 5 5.9"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calendarCheck: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18m-9 4 2 2 4-4"/>',
    plane: '<path d="M2 12l19-8-8 19-2.5-8.5z"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
    messagePlus: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v6M9 11h6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
    checkCircle: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m8.5 11.5 3 3L22 4"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.2-8.6"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  }

  SJ.icon = function (name, cls, size) {
    const body = P[name] || ''
    const s = size ? ` width="${size}" height="${size}"` : ''
    return `<svg class="icon ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${s}>${body}</svg>`
  }

  // --- images --------------------------------------------------------------
  SJ.IMAGES = {
    hero: 'images/hero.webp',
    heroFront: 'images/hero-front.webp',
    camel: 'images/camel.webp',
    dunes: 'images/dunes.webp',
    temple: 'images/temple.webp',
    felucca: 'images/felucca.webp',
    balloons: 'images/balloons.webp',
    abuSimbel: 'images/abu-simbel.webp',
    redSea: 'images/red-sea.webp',
    whiteDesert: 'images/white-desert.webp',
    cairo: 'images/cairo.webp',
    dahabiya: 'images/dahabiya.webp',
    philae: 'images/philae.webp',
  }

  SJ.IMAGE_ALT = {
    hero: 'The pyramids of Giza at golden hour',
    heroFront: '',
    camel: 'A camel in a woven red and navy halter',
    dunes: 'A lone traveller walking along a sand dune, footprints behind',
    temple: 'A traveller in a sun hat walking between carved temple columns',
    felucca: 'White-sailed feluccas on the Nile at Aswan at sunset',
    balloons: 'Hot air balloons over the West Bank of Luxor at sunrise',
    abuSimbel: 'The colossal seated statues of Abu Simbel',
    redSea: 'A turquoise Red Sea reef below red mountains',
    whiteDesert: 'Chalk rock formations and a desert camp in the White Desert at dusk',
    cairo: 'Glowing lanterns in an old Cairo bazaar alley',
    dahabiya: 'A two-sailed dahabiya on a calm stretch of the Nile',
    philae: 'The island temple of Philae reflected in the Nile',
  }

    // A photo can be a key in SJ.IMAGES ('cairo') or a file path ('images/tours/x/tirana.webp').
  SJ.imgSrc = function (name) {
    if (!name) return ''
    if (SJ.IMAGES[name]) return SJ.IMAGES[name]
    return String(name)
  }

  SJ.photo = function (name, opts) {
    const o = opts || {}
    const alt = o.alt === undefined ? SJ.IMAGE_ALT[name] || '' : o.alt
    const cls = o.class ? ` class="${o.class}"` : ''
    const style = o.style ? ` style="${o.style}"` : ''
    const loading = o.eager ? 'eager' : 'lazy'
    const extra = o.extra || ''
    return `<img src="${esc(SJ.imgSrc(name))}" alt="${esc(alt)}"${cls}${style} loading="${loading}" decoding="async"${extra}>`
  }

  // --- text and number helpers --------------------------------------------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  }
  SJ.esc = esc

  const DAY = 86400000
  SJ.money = function (n) {
    return '$' + Number(n).toLocaleString('en-US')
  }
  SJ.formatDate = function (date, opts) {
    return new Date(date + 'T12:00:00Z').toLocaleDateString(
      'en-GB',
      Object.assign({ day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }, opts || {}),
    )
  }
  SJ.addDays = function (date, days) {
    return new Date(new Date(date + 'T00:00:00Z').getTime() + days * DAY).toISOString().slice(0, 10)
  }
  SJ.today = function () {
    return new Date().toISOString().slice(0, 10)
  }
  SJ.ref = function (prefix) {
    return prefix + '-' + Math.random().toString(36).slice(2, 8).toUpperCase()
  }
  SJ.param = function (name) {
    return new URLSearchParams(location.search).get(name)
  }

  // --- departures ----------------------------------------------------------
  ;(function () {
    function hash(s) {
      let h = 2166136261
      for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
      return h >>> 0
    }
    const FACTOR = { Peak: 1.12, Standard: 1, Low: 0.88 }
    function seasonOf(month) {
      if (month === 11 || month <= 1 || month === 3) return 'Peak'
      if (month >= 5 && month <= 7) return 'Low'
      return 'Standard'
    }
    SJ.departuresFor = function (tour, count) {
      const n = count || 10
      const now = new Date()
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + 14 * DAY)
      const offset = (tour.departs.weekday - start.getUTCDay() + 7) % 7
      const first = start.getTime() + offset * DAY
      const out = []
      for (let i = 0; i < n; i++) {
        const d = new Date(first + i * tour.departs.every * DAY)
        const date = d.toISOString().slice(0, 10)
        const season = seasonOf(d.getUTCMonth())
        const h = hash(tour.slug + date)
        const seatsLeft = h % 7 === 3 ? 0 : 1 + (h % tour.groupMax)
        out.push({ date, season, seatsLeft, price: Math.round((tour.price * FACTOR[season]) / 10) * 10 })
      }
      return out
    }
  })()

  // --- validation ----------------------------------------------------------
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  const PHONE = /^[+()\d\s-]{7,20}$/
  const str = (v) => (typeof v === 'string' ? v.trim() : '')
  const int = (v) => (typeof v === 'number' && Number.isInteger(v) ? v : NaN)
  SJ.MAX_PARTY = 8

  SJ.validateBookingStep = function (step, input) {
    const errors = {}
    if (step === 0) {
      const tour = SJ.TOURS.find((t) => t.slug === str(input.tour))
      if (!tour) errors.tour = 'Choose a tour.'
      const adults = int(input.adults)
      const children = int(input.children)
      if (!(adults >= 1)) errors.adults = 'At least one adult must travel.'
      if (!(children >= 0)) errors.children = 'Enter the number of children.'
      if (adults + children > SJ.MAX_PARTY) errors.adults = `For parties over ${SJ.MAX_PARTY}, contact us for a private departure.`
      if (!SJ.ROOM_TYPES.some((r) => r.id === input.room)) errors.room = 'Choose a room type.'
      const addOns = Array.isArray(input.addOns) ? input.addOns : []
      if (!addOns.every((a) => SJ.ADD_ONS.some((o) => o.id === a))) errors.addOns = 'Remove the unknown extra.'
      if (tour) {
        const date = str(input.date)
        const dep = SJ.departuresFor(tour).find((d) => d.date === date)
        if (!date) errors.date = 'Choose a departure date.'
        else if (!dep) errors.date = 'That departure is no longer available. Choose another date.'
        else if (dep.seatsLeft === 0) errors.date = 'That departure is full. Choose another date.'
        else if (!errors.adults && adults + (children || 0) > dep.seatsLeft) errors.adults = `Only ${dep.seatsLeft} ${dep.seatsLeft === 1 ? 'place is' : 'places are'} left on this date.`
      }
    }
    if (step === 1) {
      const name = str(input.name)
      if (name.length < 2) errors.name = 'Enter the lead traveller’s full name.'
      else if (name.length > 120) errors.name = 'Keep the name under 120 characters.'
      if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
      if (!PHONE.test(str(input.phone))) errors.phone = 'Enter a phone number with country code.'
      if (!str(input.country)) errors.country = 'Choose your country of residence.'
      if (str(input.notes).length > 1000) errors.notes = 'Keep notes under 1,000 characters.'
    }
    if (step === 2 && input.terms !== true) errors.terms = 'Accept the booking conditions to continue.'
    return errors
  }

  SJ.validateBooking = function (input) {
    return Object.assign({}, SJ.validateBookingStep(2, input), SJ.validateBookingStep(1, input), SJ.validateBookingStep(0, input))
  }

  SJ.quote = function (tour, price, input) {
    const room = SJ.ROOM_TYPES.find((r) => r.id === input.room) || SJ.ROOM_TYPES[0]
    const childPrice = Math.round(price * 0.75)
    const base = price * input.adults + childPrice * input.children
    const supplement = Math.round(base * room.supplement)
    const party = input.adults + input.children
    const extras = SJ.ADD_ONS.filter((a) => input.addOns.indexOf(a.id) !== -1).map((a) => Object.assign({}, a, { total: a.id === 'guide' ? a.price * tour.days : a.price * party }))
    const total = base + supplement + extras.reduce((s, e) => s + e.total, 0)
    return { childPrice, base, supplement, extras, total, deposit: Math.round(total * 0.2) }
  }

  SJ.validateEnquiry = function (input) {
    const errors = {}
    if (str(input.name).length < 2) errors.name = 'Enter your full name.'
    if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
    const phone = str(input.phone)
    if (phone && !PHONE.test(phone)) errors.phone = 'Enter a valid phone number.'
    if (!str(input.topic)) errors.topic = 'Choose what your message is about.'
    const travellers = int(input.travellers)
    if (input.travellers !== undefined && input.travellers !== null && !(travellers >= 1 && travellers <= 40)) errors.travellers = 'Enter between 1 and 40 travellers.'
    const month = str(input.month)
    if (month && !/^\d{4}-\d{2}$/.test(month)) errors.month = 'Choose a month.'
    const message = str(input.message)
    if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
    else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
    return errors
  }

  SJ.validateReview = function (input) {
    const errors = {}
    if (str(input.name).length < 2) errors.name = 'Enter your name.'
    if (!SJ.TOURS.some((t) => t.slug === str(input.tour))) errors.tour = 'Choose the tour you took.'
    const rating = int(input.rating)
    if (!(rating >= 1 && rating <= 5)) errors.rating = 'Choose a rating from 1 to 5 stars.'
    const title = str(input.title)
    if (title.length < 3) errors.title = 'Add a short headline.'
    else if (title.length > 80) errors.title = 'Keep the headline under 80 characters.'
    const body = str(input.body)
    if (body.length < 20) errors.body = 'Write at least 20 characters about your trip.'
    else if (body.length > 1500) errors.body = 'Keep your review under 1,500 characters.'
    return errors
  }

  SJ.validateSubscribe = function (input) {
    return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
  }

  // --- local storage ("this device") --------------------------------------
  const KEYS = { trips: 'sandline.trips.v1', saved: 'sandline.saved.v1', reviews: 'sandline.reviews.v1' }
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : fallback
    } catch (e) {
      return fallback
    }
  }
  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      /* storage full or blocked */
    }
  }
  SJ.store = {
    trips: () => read(KEYS.trips, []),
    addTrip(trip) {
      write(KEYS.trips, [trip].concat(read(KEYS.trips, [])))
    },
    cancelTrip(ref) {
      write(KEYS.trips, read(KEYS.trips, []).map((t) => (t.reference === ref ? Object.assign({}, t, { status: 'Cancelled' }) : t)))
    },
    saved: () => read(KEYS.saved, []),
    isSaved: (slug) => read(KEYS.saved, []).indexOf(slug) !== -1,
    toggleSaved(slug) {
      const list = read(KEYS.saved, [])
      write(KEYS.saved, list.indexOf(slug) === -1 ? list.concat([slug]) : list.filter((s) => s !== slug))
      return read(KEYS.saved, []).indexOf(slug) !== -1
    },
    reviews: () => read(KEYS.reviews, []),
    addReview(review) {
      write(KEYS.reviews, [review].concat(read(KEYS.reviews, [])))
    },
    draft(slug) {
      return read('sandline.draft.' + slug, {})
    },
    saveDraft(slug, value) {
      write('sandline.draft.' + slug, value)
    },
    clearDraft(slug) {
      try {
        localStorage.removeItem('sandline.draft.' + slug)
      } catch (e) {
        /* ignore */
      }
    },
  }

  // --- small HTML builders -------------------------------------------------
  SJ.badge = function (tone, text, cls, icon) {
    return `<span class="badge badge--${tone || 'neutral'} ${cls || ''}">${icon || ''}${text}</span>`
  }

  SJ.stars = function (value, size) {
    const s = size || 16
    let out = `<span class="stars" role="img" aria-label="${value} out of 5 stars">`
    for (let i = 1; i <= 5; i++) {
      out += `<svg class="star ${i <= Math.round(value) ? 'is-on' : ''}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>`
    }
    return out + '</span>'
  }

  SJ.tourCard = function (tour, opts) {
    const o = opts || {}
    const saved = SJ.store.isSaved(tour.slug)
    const tourUrl = 'tour.html?slug=' + encodeURIComponent(tour.slug)
    return `
      <article class="tour-card group">
        <div class="tour-card__media">
          ${SJ.photo(tour.photo, { alt: '', class: 'tour-card__img', eager: !!o.priority })}
          ${tour.badge ? SJ.badge('glass', tour.badge, 'tour-card__badge') : ''}
          <button type="button" class="save-btn ${saved ? 'is-saved' : ''}" data-save="${tour.slug}" aria-pressed="${saved}" aria-label="${saved ? 'Remove ' + esc(tour.title) + ' from saved tours' : 'Save ' + esc(tour.title)}">
            ${SJ.icon('heart', 'save-btn__icon')}
          </button>
        </div>
        <div class="tour-card__body">
          <p class="tour-card__route">${esc(tour.route)}</p>
          <h3 class="tour-card__title"><a href="${tourUrl}">${esc(tour.title)}</a></h3>
          <div class="tour-card__meta">
            <span>${SJ.icon('clock')}${tour.days} days</span>
            <span>${SJ.icon('users')}Max ${tour.groupMax}</span>
            <span>${SJ.stars(tour.rating, 13)}${tour.rating.toFixed(1)} (${tour.reviews})</span>
          </div>
          <p class="tour-card__price">From <strong>${SJ.money(tour.price)}</strong> per person</p>
        </div>
      </article>`
  }

  SJ.reviewCard = function (review, opts) {
    const o = opts || {}
    const tour = SJ.TOURS.find((t) => t.slug === review.tour)
    const initials = String(review.name).split(/\s|&/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('')
    const showTour = o.showTour !== false
    return `
      <article class="review-card">
        <div class="review-card__top">
          ${SJ.stars(review.rating)}
          ${review.mine ? SJ.badge('brand', 'Your review') : `<span class="review-card__quote">${SJ.icon('quote')}</span>`}
        </div>
        <h3 class="review-card__title">${esc(review.title)}</h3>
        <p class="review-card__body">${esc(review.body)}</p>
        <div class="review-card__foot">
          <span class="review-card__avatar" aria-hidden="true">${esc(initials)}</span>
          <div class="review-card__by">
            <p><strong>${esc(review.name)}</strong> <span>· ${esc(review.from)}</span></p>
            <p>${showTour && tour ? `<a href="tour.html?slug=${tour.slug}">${esc(tour.title)}</a> · ` : ''}${SJ.formatDate(review.date, { month: 'short', year: 'numeric' })}</p>
          </div>
        </div>
      </article>`
  }

  SJ.destinationCard = function (d) {
    const tours = SJ.TOURS.filter((t) => t.destinations.indexOf(d.slug) !== -1).length
    return `
      <a class="dest-card group" href="destination.html?slug=${d.slug}">
        ${SJ.photo(d.photo, { alt: '', class: 'dest-card__img' })}
        <span class="dest-card__shade" aria-hidden="true"></span>
        <span class="dest-card__arrow">${SJ.icon('arrowUpRight')}</span>
        <span class="dest-card__region eyebrow">${esc(d.region)} · ${tours} ${tours === 1 ? 'tour' : 'tours'}</span>
        <span class="dest-card__name display">${esc(d.name)}</span>
        <span class="dest-card__summary">${esc(d.summary)}</span>
      </a>`
  }

  SJ.featureCard = function (index, title, body, cls) {
    return `<article class="feature-card ${cls || ''}">
      <span class="feature-card__num">${String(index).padStart(2, '0')}</span>
      <h3>${esc(title)}</h3>
      <p>${esc(body)}</p>
    </article>`
  }

  SJ.accordion = function (items, opts) {
    const o = opts || {}
    const open = o.open || [0]
    let out = `<div class="accordion ${o.class || ''}">`
    items.forEach((item, i) => {
      const isOpen = open.indexOf(i) !== -1
      out += `<div class="accordion__row">
        <h3><button type="button" class="accordion__btn" aria-expanded="${isOpen}" aria-controls="acc-${o.id || 'x'}-${i}">
          ${item.meta ? `<span class="accordion__meta">${esc(item.meta)}</span>` : ''}
          <span class="accordion__title">${esc(item.title)}</span>
          <span class="accordion__icon">${SJ.icon('plus')}</span>
        </button></h3>
        <div class="accordion__panel" id="acc-${o.id || 'x'}-${i}" ${isOpen ? '' : 'hidden'}>
          <div class="accordion__body ${item.meta ? 'has-meta' : ''}">${esc(item.body)}</div>
        </div>
      </div>`
    })
    return out + '</div>'
  }

  // Open and close a row when the user clicks it (or presses Enter on it).
  // Delegated on the document, so rows built later also work.
  function toggleAccordion(btn) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'))
    if (!panel) return
    const open = btn.getAttribute('aria-expanded') === 'true'
    btn.setAttribute('aria-expanded', String(!open))
    panel.hidden = open
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest ? e.target.closest('.accordion__btn') : null
    if (btn) toggleAccordion(btn)
  })

  // --- toast ---------------------------------------------------------------
  SJ.toast = function (message) {
    let host = document.getElementById('toasts')
    if (!host) {
      host = document.createElement('div')
      host.id = 'toasts'
      host.className = 'toasts'
      host.setAttribute('role', 'status')
      host.setAttribute('aria-live', 'polite')
      document.body.appendChild(host)
    }
    const el = document.createElement('div')
    el.className = 'toast'
    el.innerHTML = `${SJ.icon('checkCircle', 'toast__icon')}<span>${esc(message)}</span><button type="button" class="toast__x" aria-label="Dismiss">${SJ.icon('x')}</button>`
    host.appendChild(el)
    while (host.children.length > 3) host.removeChild(host.firstChild)
    const kill = () => el.remove()
    el.querySelector('.toast__x').addEventListener('click', kill)
    setTimeout(kill, 4200)
  }

  // --- modal ---------------------------------------------------------------
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

  SJ.modal = function (opts) {
    const opener = document.activeElement
    const overlay = document.createElement('div')
    overlay.className = 'modal' + (opts.side ? ' modal--side' : '')
    overlay.innerHTML = `
      <div class="modal__backdrop" data-close aria-hidden="true"></div>
      <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" ${opts.description ? 'aria-describedby="modal-desc"' : ''} tabindex="-1">
        <div class="modal__head">
          <h2 id="modal-title">${esc(opts.title || '')}</h2>
          <button type="button" class="modal__x" aria-label="Close" data-close>${SJ.icon('x')}</button>
        </div>
        ${opts.description ? `<p class="modal__desc" id="modal-desc">${esc(opts.description)}</p>` : ''}
        <div class="modal__body"></div>
      </div>`
    const panel = overlay.querySelector('.modal__panel')
    const body = overlay.querySelector('.modal__body')
    if (opts.html) body.innerHTML = opts.html
    if (opts.node) body.appendChild(opts.node)
    document.body.appendChild(overlay)
    document.body.classList.add('is-locked')
    requestAnimationFrame(() => overlay.classList.add('is-in'))

    function close() {
      overlay.classList.remove('is-in')
      document.removeEventListener('keydown', onKey, true)
      document.body.classList.remove('is-locked')
      setTimeout(() => overlay.remove(), 220)
      if (opts.onClose) opts.onClose()
      if (opener && document.contains(opener)) opener.focus()
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        close()
        return
      }
      if (e.key !== 'Tab') return
      const list = Array.from(panel.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement)
      if (!list.length) return
      const i = list.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) {
        e.preventDefault()
        list[list.length - 1].focus()
      } else if (!e.shiftKey && i === list.length - 1) {
        e.preventDefault()
        list[0].focus()
      }
    }
    overlay.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) close()
    })
    document.addEventListener('keydown', onKey, true)
    const first = panel.querySelector('[data-autofocus]') || panel.querySelector(FOCUSABLE)
    requestAnimationFrame(() => (first || panel).focus())
    return { close, panel, body }
  }

  SJ.confirm = function (opts) {
    const m = SJ.modal({
      title: opts.title,
      description: opts.description,
      html: `<div class="modal__actions">
        <button type="button" class="btn btn--ghost" data-autofocus data-no>${esc(opts.cancelLabel || 'Keep it')}</button>
        <button type="button" class="btn btn--danger" data-yes>${esc(opts.confirmLabel || 'Confirm')}</button>
      </div>`,
    })
    m.panel.querySelector('[data-no]').addEventListener('click', () => m.close())
    m.panel.querySelector('[data-yes]').addEventListener('click', () => {
      m.close()
      if (opts.onConfirm) opts.onConfirm()
    })
    return m
  }

  // --- reveal on scroll ----------------------------------------------------
  let revealObserver = null
  SJ.reveal = function (root) {
    const nodes = (root || document).querySelectorAll('.reveal:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in')
              revealObserver.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -12% 0px' },
      )
    }
    nodes.forEach((n) => revealObserver.observe(n))
  }

  // --- the statement whose words fill in on scroll -------------------------
  SJ.scrollWords = function (el, text) {
    const words = text.split(' ')
    el.innerHTML = words.map((w) => `<span>${esc(w)} </span>`).join('')
    const spans = Array.from(el.children)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    function update() {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const end = vh * 0.45
      let p = (start - rect.top) / (start - end + rect.height * 0.7)
      p = Math.max(0, Math.min(1, p))
      const n = reduce ? words.length : Math.round(p * words.length)
      spans.forEach((s, i) => s.classList.toggle('is-on', i < n))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
  }

  // --- header and footer ---------------------------------------------------
  const FILE = (location.pathname.split('/').pop() || 'index.html').toLowerCase()

  function logo(light) {
    return `<a class="logo ${light ? 'logo--light' : ''}" href="index.html" aria-label="${esc(SJ.BRAND.fullName)}, home">
      <svg viewBox="0 0 28 28" class="logo__mark" aria-hidden="true">
        <circle cx="20.5" cy="7.5" r="3.2" fill="currentColor" opacity="0.85"/>
        <path d="M2 23 11 8l9 15z" fill="currentColor"/>
        <path d="M14.5 23 20 14l6 9z" fill="currentColor" opacity="0.7"/>
      </svg>
      <span class="logo__word">${esc(SJ.BRAND.name)}</span>
    </a>`
  }

  function headerHTML() {
    const saved = SJ.store.saved().length
    const trips = SJ.store.trips().length
    const count = saved + trips
    const nav = SJ.NAV.map((n) => {
      const active = n.href.split('?')[0].toLowerCase() === FILE
      if (n.menu) {
        return `<div class="nav__item">
          <button type="button" class="nav__link nav__link--btn ${active ? 'is-active' : ''}" aria-expanded="false" aria-controls="dest-menu">
            ${esc(n.label)} ${SJ.icon('chevronDown', 'nav__chev')}
          </button>
          <div class="destmenu" id="dest-menu" hidden>
            <ul class="destmenu__list">
              ${SJ.DESTINATIONS.map((d) => `<li><a class="destmenu__link" href="destination.html?slug=${d.slug}"><span>${esc(d.name)}</span><small>${esc(d.region)}</small></a></li>`).join('')}
            </ul>
            <a class="destmenu__all" href="destinations.html">All destinations</a>
          </div>
        </div>`
      }
      return `<a class="nav__link ${active ? 'is-active' : ''}" href="${n.href}">${esc(n.label)}</a>`
    }).join('')

    return `<header class="header">
      ${logo(true)}
      <nav class="nav glass" aria-label="Main">${nav}</nav>
      <div class="header__actions">
        <a class="header__saved glass" href="trips.html" aria-label="My trips${count ? `, ${saved} saved, ${trips} booked` : ''}">
          ${SJ.icon('heart')}
          ${count ? `<span class="header__count">${count}</span>` : ''}
        </a>
        <a class="btn btn--brand btn--sm header__cta" href="tours.html"><span>Book Now</span></a>
        <button type="button" class="header__menu glass" aria-label="Open menu" aria-expanded="false" id="menu-open">${SJ.icon('menu')}</button>
      </div>
    </header>`
  }

  function drawerHTML() {
    return `<div class="drawer" id="drawer" hidden>
      <div class="drawer__backdrop" data-drawer-close></div>
      <div class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div class="drawer__head">
          <h2 id="drawer-title">Menu</h2>
          <button type="button" class="modal__x" aria-label="Close" data-drawer-close>${SJ.icon('x')}</button>
        </div>
        <nav aria-label="Mobile">${SJ.NAV.concat([{ label: 'My trips', href: 'trips.html' }])
          .map((n) => {
            const active = n.href.split('?')[0].toLowerCase() === FILE
            return `<a class="drawer__link ${active ? 'is-active' : ''}" href="${n.href}">${esc(n.label)}</a>`
          })
          .join('')}</nav>
        <p class="eyebrow drawer__label">Destinations</p>
        <div class="drawer__chips">${SJ.DESTINATIONS.map((d) => `<a class="chip chip--small" href="destination.html?slug=${d.slug}">${esc(d.name)}</a>`).join('')}</div>
        <a class="btn btn--brand drawer__cta" href="tours.html"><span>Book Now</span></a>
      </div>
    </div>`
  }

  function footerHTML() {
    const year = new Date().getFullYear()
    return `<footer class="footer">
      <div class="footer__inner">
        <div class="footer__band">
          <h2 class="display footer__cta">${esc(SJ.FOOTER.ctaTitle)}</h2>
          <div class="footer__band-right">
            <p class="footer__band-body">${esc(SJ.FOOTER.ctaBody)}</p>
            <form class="newsletter" id="newsletter" novalidate>
              <div class="newsletter__row">
                <label for="nl-email" class="sr-only">Email address</label>
                <input id="nl-email" type="email" autocomplete="email" placeholder="Your email address" aria-describedby="nl-err">
                <button type="submit" class="btn btn--light newsletter__btn"><span>Get offers</span>${SJ.icon('arrowRight', 'btn__r')}</button>
              </div>
              <p class="newsletter__err" id="nl-err" role="alert" hidden></p>
            </form>
          </div>
        </div>
        <div class="footer__cols">
          <div class="footer__brand">
            ${logo(true)}
            <ul class="footer__contact">
              <li>${SJ.icon('mapPin')}${esc(SJ.BRAND.address)}</li>
              <li><a href="mailto:${SJ.BRAND.email}">${SJ.icon('mail')}${esc(SJ.BRAND.email)}</a></li>
              <li><a href="tel:${SJ.BRAND.phoneHref}">${SJ.icon('phone')}${esc(SJ.BRAND.phone)}</a></li>
            </ul>
            <ul class="footer__social" aria-label="Social media">
              ${SJ.BRAND.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noreferrer" aria-label="${esc(SJ.BRAND.fullName)} on ${s.label}">${SJ.icon(s.label.toLowerCase())}</a></li>`).join('')}
            </ul>
          </div>
          ${SJ.FOOTER.columns
            .map(
              (col) => `<div class="footer__col">
              <h3 class="eyebrow">${esc(col.title)}</h3>
              <ul>${col.links.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul>
            </div>`,
            )
            .join('')}
        </div>
        <div class="footer__legal">
          <p>© ${year} ${esc(SJ.FOOTER.legal)} ${esc(SJ.BRAND.licence)}.</p>
          <button type="button" id="privacy-open">${esc(SJ.FOOTER.privacy)}</button>
        </div>
      </div>
    </footer>`
  }

  SJ.chrome = function () {
    const head = document.getElementById('site-header')
    if (head) head.innerHTML = headerHTML()
    const foot = document.getElementById('site-footer')
    if (foot) foot.innerHTML = footerHTML() + drawerHTML()
    wireChrome()
    SJ.reveal()
    wireSaves()
  }

  function wireChrome() {
    // keep the header at the top of the screen and add a background after scrolling
    const bar = document.querySelector('.header')
    if (bar && !bar.dataset.scrollReady) {
      bar.dataset.scrollReady = '1'
      const onScroll = () => bar.classList.toggle('is-stuck', window.scrollY > 24)
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    }
    
    const btn = document.querySelector('.nav__link--btn')
    const menu = document.getElementById('dest-menu')
    if (btn && menu) {
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true'
        btn.setAttribute('aria-expanded', String(!open))
        menu.hidden = open
        btn.classList.toggle('is-open', !open)
      })
      document.addEventListener('mousedown', (e) => {
        if (menu.hidden) return
        if (!menu.contains(e.target) && !btn.contains(e.target)) {
          btn.setAttribute('aria-expanded', 'false')
          menu.hidden = true
          btn.classList.remove('is-open')
        }
      })
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) {
          btn.setAttribute('aria-expanded', 'false')
          menu.hidden = true
          btn.classList.remove('is-open')
          btn.focus()
        }
      })
    }

    const openBtn = document.getElementById('menu-open')
    const drawer = document.getElementById('drawer')
    if (openBtn && drawer) {
      const open = () => {
        drawer.hidden = false
        document.body.classList.add('is-locked')
        openBtn.setAttribute('aria-expanded', 'true')
        requestAnimationFrame(() => drawer.classList.add('is-in'))
        drawer.querySelector('a, button').focus()
      }
      const close = () => {
        drawer.classList.remove('is-in')
        document.body.classList.remove('is-locked')
        openBtn.setAttribute('aria-expanded', 'false')
        setTimeout(() => (drawer.hidden = true), 200)
        openBtn.focus()
      }
      openBtn.addEventListener('click', open)
      drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', close))
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) close()
      })
    }

    const form = document.getElementById('newsletter')
    if (form) {
      const input = form.querySelector('input')
      const err = form.querySelector('.newsletter__err')
      form.addEventListener('submit', (e) => {
        e.preventDefault()
        const errors = SJ.validateSubscribe({ email: input.value })
        if (errors.email) {
          err.textContent = errors.email
          err.hidden = false
          input.setAttribute('aria-invalid', 'true')
          input.focus()
          return
        }
        err.hidden = true
        input.removeAttribute('aria-invalid')
        form.outerHTML = '<p class="newsletter__done" role="status">You are on the list. The next offer email goes out on the first of the month.</p>'
      })
      input.addEventListener('input', () => {
        err.hidden = true
        input.removeAttribute('aria-invalid')
      })
    }

    const privacy = document.getElementById('privacy-open')
    if (privacy) {
      privacy.addEventListener('click', () => {
        SJ.modal({
          title: 'Privacy policy',
          html: `<div class="prose">
            <p>We use the details you send us only to plan and run your trip, and to send offers if you subscribe.</p>
            <p>This site stores your saved tours, trip requests and reviews in your own browser. Nothing is sent to a server.</p>
            <p>Write to ${esc(SJ.BRAND.email)} to see or delete anything we hold about you.</p>
          </div>`,
        })
      })
    }
  }

  // heart buttons on tour cards
  function wireSaves() {
    document.querySelectorAll('[data-save]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault()
        const slug = btn.getAttribute('data-save')
        const on = SJ.store.toggleSaved(slug)
        btn.classList.toggle('is-saved', on)
        btn.setAttribute('aria-pressed', String(on))
        const tour = SJ.TOURS.find((t) => t.slug === slug)
        btn.setAttribute('aria-label', (on ? 'Remove ' + tour.title + ' from saved tours' : 'Save ' + tour.title))
        SJ.toast(on ? 'Saved to My trips' : 'Removed from your saved tours')
        const count = SJ.store.saved().length + SJ.store.trips().length
        const badge = document.querySelector('.header__count')
        if (badge) badge.textContent = count
      })
    })
  }
  SJ.wireSaves = wireSaves

  // --- generic form helpers -----------------------------------------------
  SJ.fieldError = function (form, name, message) {
    const box = form.querySelector(`[data-err="${name}"]`)
    const input = form.querySelector(`[name="${name}"]`)
    if (box) {
      box.textContent = message
      box.hidden = !message
    }
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true')
      else input.removeAttribute('aria-invalid')
    }
  }

  SJ.clearErrors = function (form, keep) {
    form.querySelectorAll('[data-err]').forEach((el) => {
      if (keep && el.getAttribute('data-err') === keep) return
      el.textContent = ''
      el.hidden = true
    })
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'))
  }

  SJ.focusFirstError = function (form) {
    const el = form.querySelector('[aria-invalid="true"]')
    if (el) el.focus()
  }

  // --- boot ---------------------------------------------------------------
  SJ.start = function (fn) {
    const run = () => {
      SJ.chrome()
      if (fn) fn()
      SJ.reveal()
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run)
    else run()
  }
})()
