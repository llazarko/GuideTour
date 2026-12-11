SJ.start(function () {
  const slug = SJ.param('slug') || ''
  const tour = SJ.TOURS.find((t) => t.slug === slug)
  const main = document.getElementById('book-main')
  const aside = document.getElementById('book-aside')
  const heroInner = document.getElementById('book-hero-inner')

  if (!tour) {
    document.title = 'Tour not found: Sandline Journeys'
    heroInner.innerHTML = `<h1 class="display pagehero__title">Lost in the dunes</h1>
      <p class="pagehero__lead">We could not find that tour, so there is nothing to book.</p>`
    main.innerHTML = `<div class="empty">
      <span class="empty__icon">${SJ.icon('compass')}</span>
      <h3>That tour is not here</h3>
      <p>Browse every journey and pick a departure that suits you.</p>
      <a class="btn btn--brand" href="tours.html"><span>Browse tours</span></a>
    </div>`
    return
  }

  document.title = 'Book ' + tour.title + ': Sandline Journeys'
  document.getElementById('book-hero-img').src = SJ.IMAGES[tour.photo]

  const STEPS = ['Trip', 'Travellers', 'Review']
  const STEP_OF = { tour: 0, date: 0, adults: 0, children: 0, room: 0, addOns: 0, name: 1, email: 1, phone: 1, country: 1, notes: 1, terms: 2 }
  const departures = SJ.departuresFor(tour)
  const draft = SJ.store.draft(slug)
  const adultsParam = Number(SJ.param('adults'))

  const form = {
    tour: slug,
    date: SJ.param('date') || draft.date || '',
    adults: adultsParam >= 1 && adultsParam <= SJ.MAX_PARTY ? adultsParam : draft.adults || 2,
    children: draft.children || 0,
    room: draft.room || 'shared',
    addOns: draft.addOns || [],
    name: draft.name || '',
    email: draft.email || '',
    phone: draft.phone || '',
    country: draft.country || '',
    notes: draft.notes || '',
    terms: false,
  }

  let step = 0
  let errors = {}
  let done = null
  let serverError = ''

  const dep = () => departures.find((d) => d.date === form.date)

  function saveDraft() {
    const copy = Object.assign({}, form)
    delete copy.terms
    SJ.store.saveDraft(slug, copy)
  }

  function paintHero() {
    heroInner.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><ol>
        <li><a href="tours.html">Tours</a> ${SJ.icon('chevronRight')}</li>
        <li><a href="tour.html?slug=${tour.slug}">${SJ.esc(tour.title)}</a> ${SJ.icon('chevronRight')}</li>
        <li><span aria-current="page">Book</span></li>
      </ol></nav>
      <p class="eyebrow pagehero__eyebrow">${done ? 'Request received' : `Step ${step + 1} of 3`}</p>
      <h1 class="display pagehero__title">${done ? 'Your journey is on hold' : `Book ${SJ.esc(tour.title)}`}</h1>`
  }

  function field(opts) {
    const id = 'f-' + opts.name
    const error = errors[opts.name]
    const described = error ? ' aria-describedby="' + id + '-err" aria-invalid="true"' : ''
    const span = opts.span ? ' span-2' : ''
    const label = `<label class="field__label" for="${id}">${SJ.esc(opts.label)}${opts.optional ? ' <span>(optional)</span>' : ''}</label>`
    let control = ''
    if (opts.type === 'select') {
      control = `<div class="select-wrap"><select class="select" id="${id}" name="${opts.name}"${described}>${opts.options}</select>${SJ.icon('chevronDown')}</div>`
    } else if (opts.type === 'textarea') {
      control = `<textarea class="textarea" id="${id}" name="${opts.name}" placeholder="${SJ.esc(opts.placeholder || '')}"${described}>${SJ.esc(form[opts.name])}</textarea>`
    } else {
      control = `<input class="input" id="${id}" name="${opts.name}" type="${opts.type || 'text'}" value="${SJ.esc(form[opts.name])}"${opts.autocomplete ? ` autocomplete="${opts.autocomplete}"` : ''}${described}>`
    }
    return `<div class="field${span}">
      ${label}
      ${control}
      ${opts.hint && !error ? `<p class="field__hint">${SJ.esc(opts.hint)}</p>` : ''}
      <p class="field__error" id="${id}-err"${error ? '' : ' hidden'}>${SJ.icon('alert')}${SJ.esc(error || '')}</p>
    </div>`
  }

  function counterHTML(name, label, note, value, min, max) {
    return `<div class="counter">
      <div>
        <p class="counter__label" id="ctr-${name}">${label}</p>
        ${note ? `<p class="counter__note">${note}</p>` : ''}
      </div>
      <div class="counter__controls" role="group" aria-labelledby="ctr-${name}">
        <button type="button" class="counter__btn" data-counter="${name}" data-delta="-1" aria-label="Fewer ${label.toLowerCase()}" ${value <= min ? 'disabled' : ''}>${SJ.icon('minus')}</button>
        <output class="counter__value" aria-live="polite">${value}</output>
        <button type="button" class="counter__btn" data-counter="${name}" data-delta="1" aria-label="More ${label.toLowerCase()}" ${value >= max ? 'disabled' : ''}>${SJ.icon('plus')}</button>
      </div>
    </div>`
  }

  function stepZero() {
    const depErr = errors.date
    return `
      <fieldset>
        <legend>Choose a departure</legend>
        <div class="dep-options" id="dep-options">
          ${departures
            .map((d) => {
              const full = d.seatsLeft === 0
              const checked = form.date === d.date
              return `<label class="dep-option ${checked ? 'is-checked' : ''} ${full ? 'is-full' : ''}">
                <input type="radio" name="date" value="${d.date}" ${checked ? 'checked' : ''} ${full ? 'disabled' : ''}>
                <span class="dep-option__body">
                  <span class="dep-option__dates">${SJ.formatDate(d.date, { day: 'numeric', month: 'short' })} – ${SJ.formatDate(SJ.addDays(d.date, tour.days - 1))}</span>
                  <span class="dep-option__meta">${d.season} season · ${full ? 'Full' : d.seatsLeft + ' ' + (d.seatsLeft === 1 ? 'place' : 'places') + ' left'}</span>
                </span>
                <span class="dep-option__right">
                  <span class="dep-option__price">${SJ.money(d.price)}</span>
                  ${checked ? SJ.badge('brand', 'Selected', 'mt-6') : ''}
                </span>
              </label>`
            })
            .join('')}
        </div>
        <p class="field__error" data-err="date"${depErr ? '' : ' hidden'}>${SJ.icon('alert')}${SJ.esc(depErr || '')}</p>
      </fieldset>

      <fieldset>
        <legend class="sr-only">Travellers</legend>
        <div class="form-card" style="display:block;padding-block:0.25rem" id="counter-box">
          ${counterHTML('adults', 'Adults', 'Age 12 and over', form.adults, 1, SJ.MAX_PARTY - form.children)}
          <div style="height:1px;background:var(--line)"></div>
          ${counterHTML('children', 'Children', 'Age 2 to 11, 75% of the adult price', form.children, 0, SJ.MAX_PARTY - form.adults)}
        </div>
        <p class="field__error" data-err="adults"${errors.adults || errors.children ? '' : ' hidden'}>${SJ.icon('alert')}${SJ.esc(errors.adults || errors.children || '')}</p>
      </fieldset>

      <fieldset>
        <legend>Room</legend>
        <div class="room-options">
          ${SJ.ROOM_TYPES.map(
            (r) => `<label class="room-option ${form.room === r.id ? 'is-checked' : ''}">
            <input type="radio" name="room" value="${r.id}" ${form.room === r.id ? 'checked' : ''}>
            <span><span class="room-option__label">${r.label}</span><span class="room-option__note">${r.note}</span></span>
          </label>`,
          ).join('')}
        </div>
      </fieldset>

      <fieldset>
        <legend>Extras</legend>
        <div class="extras">
          ${SJ.ADD_ONS.map(
            (a) => `<label class="check">
            <span class="check__box">
              <input type="checkbox" name="addons" value="${a.id}" ${form.addOns.indexOf(a.id) !== -1 ? 'checked' : ''}>
              ${SJ.icon('check', 'check__tick')}
            </span>
            <span class="check__text">${SJ.esc(a.label)} <span style="color:var(--body)">· ${SJ.money(a.price)} ${a.id === 'guide' ? 'per day' : 'per person'}</span></span>
          </label>`,
          ).join('')}
        </div>
      </fieldset>`
  }

  function stepOne() {
    return `<div class="form-card">
      ${field({ name: 'name', label: 'Lead traveller’s full name', autocomplete: 'name', span: true })}
      ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' })}
      ${field({ name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel', hint: 'With country code, e.g. +44 7700 900123' })}
      ${field({
        name: 'country',
        label: 'Country of residence',
        type: 'select',
        span: true,
        options:
          '<option value="">Choose a country</option>' +
          SJ.COUNTRIES.map((c) => `<option value="${c}" ${form.country === c ? 'selected' : ''}>${c}</option>`).join(''),
      })}
      ${field({ name: 'notes', label: 'Anything we should know?', optional: true, type: 'textarea', span: true, hint: 'Dietary needs, mobility, celebrations', placeholder: '' })}
    </div>`
  }

  function stepTwo() {
    const d = dep()
    const rows = [
      ['Departure', d ? `${SJ.formatDate(form.date)} – ${SJ.formatDate(SJ.addDays(form.date, tour.days - 1))}` : form.date, 0],
      ['Travellers', `${form.adults} ${form.adults === 1 ? 'adult' : 'adults'}${form.children ? `, ${form.children} ${form.children === 1 ? 'child' : 'children'}` : ''}`, 0],
      ['Room', (SJ.ROOM_TYPES.find((r) => r.id === form.room) || {}).label || '', 0],
      ['Extras', form.addOns.length ? SJ.ADD_ONS.filter((a) => form.addOns.indexOf(a.id) !== -1).map((a) => a.label).join(', ') : 'None', 0],
      ['Lead traveller', `${form.name} · ${form.email}`, 1],
      ['Phone & country', `${form.phone} · ${form.country}`, 1],
    ]
    return `<div class="review-list">
      ${rows
        .map(
          (r) => `<div class="review-list__row">
          <div><dt>${r[0]}</dt><dd>${SJ.esc(r[1])}</dd></div>
          <button type="button" data-edit="${r[2]}" aria-label="Edit ${r[0].toLowerCase()}">Edit</button>
        </div>`,
        )
        .join('')}
    </div>
    <label class="check">
      <span class="check__box">
        <input type="checkbox" name="terms" ${form.terms ? 'checked' : ''} ${errors.terms ? 'aria-invalid="true"' : ''}>
        ${SJ.icon('check', 'check__tick')}
      </span>
      <span class="check__text">I accept the booking conditions: a 20% deposit holds my place and is refundable up to 90 days before departure.</span>
    </label>
    <p class="field__error" data-err="terms"${errors.terms ? '' : ' hidden'}>${SJ.icon('alert')}${SJ.esc(errors.terms || '')}</p>
    ${serverError ? `<div class="form-error">${SJ.icon('alert')}<span>${SJ.esc(serverError)}</span></div>` : ''}`
  }

  function paintMain() {
    if (done) {
      const party = done.adults + done.children
      main.innerHTML = `<section class="done">
        <span class="done__icon">${SJ.icon('check')}</span>
        <div role="status" style="display:flex;flex-direction:column;gap:0.75rem">
          <h2 class="display">Thank you, ${SJ.esc((done.name || '').split(' ')[0])}.</h2>
          <p class="done__lead">We are holding ${party} ${party === 1 ? 'place' : 'places'} on the ${SJ.formatDate(done.date)} departure. A planner will email ${SJ.esc(done.email)} within 24 hours to confirm and take the deposit.</p>
        </div>
        <dl class="done__refs">
          <div><dt>Reference</dt><dd>${SJ.esc(done.reference)}</dd></div>
          <div><dt>Trip total</dt><dd>${SJ.money(done.total)}</dd></div>
          <div><dt>Deposit (20%)</dt><dd>${SJ.money(done.deposit)}</dd></div>
        </dl>
        <ol class="done__steps">
          <li><span class="ico">${SJ.icon('mail')}</span><div><p>Confirmation email</p><p>Your itinerary, hotel list and visa checklist, usually the same day.</p></div></li>
          <li><span class="ico">${SJ.icon('shield')}</span><div><p>Secure your place</p><p>Pay the 20% deposit by card or bank transfer. The balance is due 60 days before departure.</p></div></li>
          <li><span class="ico">${SJ.icon('calendarCheck')}</span><div><p>Pre-departure call</p><p>Two weeks before you fly, your guide calls to talk through the route.</p></div></li>
        </ol>
        <div class="done__actions">
          <a class="btn" href="trips.html"><span>View My trips</span></a>
          <a class="btn btn--outline" href="tours.html"><span>Browse more tours</span></a>
        </div>
      </section>`
      return
    }

    main.innerHTML = `<form class="book-form" id="book-form" novalidate aria-labelledby="book-step">
      <ol class="steps" aria-label="Booking progress">
        ${STEPS.map((s, i) => {
          const state = i < step ? 'is-done' : i === step ? 'is-active' : ''
          return `<li class="step ${state}" ${i === step ? 'aria-current="step"' : ''}>
            <span class="step__num">${i < step ? SJ.icon('check') : i + 1}</span>
            <span class="step__label">${s}</span>
            ${i < STEPS.length - 1 ? '<span class="step__line" aria-hidden="true"></span>' : ''}
          </li>`
        }).join('')}
      </ol>
      <h2 id="book-step" class="sr-only">${STEPS[step]}</h2>
      ${step === 0 ? stepZero() : step === 1 ? stepOne() : stepTwo()}
      <div class="form-actions">
        ${
          step > 0
            ? `<button type="button" class="btn btn--ghost" id="back">${SJ.icon('arrowLeft')}<span>Back</span></button>`
            : `<a class="backlink" href="tour.html?slug=${tour.slug}">${SJ.icon('arrowLeft')}Tour details</a>`
        }
        <button type="submit" class="btn btn--lg" id="next">
          <span>${step < 2 ? 'Continue to ' + STEPS[step + 1].toLowerCase() : 'Request booking'}</span>
          ${step < 2 ? SJ.icon('arrowRight') : ''}
        </button>
      </div>
      <p class="form-fine">Your answers are kept on this device until you send the request. No payment is taken on this site.</p>
    </form>`

    wireForm()
  }

  function paintAside() {
    const d = dep()
    const q = d ? SJ.quote(tour, d.price, form) : null
    aside.innerHTML = `<div class="summary-card">
      ${SJ.photo(tour.photo, { alt: '', class: 'summary-card__img' })}
      <div class="summary-card__body">
        <div>
          <p class="summary-card__route">${tour.days} days · ${SJ.esc(tour.route)}</p>
          <h2 class="summary-card__title">${SJ.esc(tour.title)}</h2>
        </div>
        ${
          q && d
            ? `<dl class="summary-list">
          <div class="summary-row"><dt>${form.adults} × adult at ${SJ.money(d.price)}</dt><dd>${SJ.money(d.price * form.adults)}</dd></div>
          ${form.children > 0 ? `<div class="summary-row"><dt>${form.children} × child at ${SJ.money(q.childPrice)}</dt><dd>${SJ.money(q.childPrice * form.children)}</dd></div>` : ''}
          ${q.supplement > 0 ? `<div class="summary-row"><dt>Single room</dt><dd>${SJ.money(q.supplement)}</dd></div>` : ''}
          ${q.extras.map((x) => `<div class="summary-row"><dt>${SJ.esc(x.label)}</dt><dd>${SJ.money(x.total)}</dd></div>`).join('')}
          <div class="summary-total"><dt>Total</dt><dd class="display" aria-live="polite">${SJ.money(q.total)}</dd></div>
          <div class="summary-deposit"><dt>Deposit due on confirmation</dt><dd>${SJ.money(q.deposit)}</dd></div>
        </dl>`
            : `<p style="border-top:1px solid var(--line);padding-top:1rem;font-size:14px">Choose a departure to see your price.</p>`
        }
        <p class="summary-help">${SJ.icon('shield')}<span>Questions? Call ${SJ.esc(SJ.BRAND.phone)}, ${SJ.esc(SJ.BRAND.hours)}.</span></p>
      </div>
    </div>`
  }

  function focusFirstError() {
    requestAnimationFrame(() => {
      const el = main.querySelector('[aria-invalid="true"]')
      if (el) el.focus()
    })
  }

  function go(n) {
    step = n
    errors = {}
    paintHero()
    paintMain()
    paintAside()
    document.getElementById('top').scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function wireForm() {
    const formEl = document.getElementById('book-form')
    if (!formEl) return

    formEl.addEventListener('submit', (e) => {
      e.preventDefault()
      const errs = SJ.validateBookingStep(step, form)
      errors = errs
      if (Object.keys(errs).length) {
        paintMain()
        focusFirstError()
        return
      }
      if (step < 2) return go(step + 1)
      submit()
    })

    const back = document.getElementById('back')
    if (back) back.addEventListener('click', () => go(step - 1))

    formEl.querySelectorAll('input[name="date"]').forEach((input) => {
      input.addEventListener('change', () => {
        form.date = input.value
        delete errors.date
        saveDraft()
        paintMain()
        paintAside()
      })
    })

    formEl.querySelectorAll('[data-counter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-counter')
        const delta = Number(btn.getAttribute('data-delta'))
        const min = name === 'adults' ? 1 : 0
        const room = SJ.MAX_PARTY - (name === 'adults' ? form.children : form.adults)
        const next = Math.min(room, Math.max(min, form[name] + delta))
        if (next === form[name]) return
        form[name] = next
        delete errors.adults
        delete errors.children
        saveDraft()
        paintMain()
        paintAside()
        focusFirstError()
      })
    })

    formEl.querySelectorAll('input[name="room"]').forEach((input) => {
      input.addEventListener('change', () => {
        form.room = input.value
        saveDraft()
        paintAside()
        formEl.querySelectorAll('.room-option').forEach((label) => label.classList.toggle('is-checked', label.contains(input) && input.checked))
      })
    })

    formEl.querySelectorAll('input[name="addons"]').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.value
        if (input.checked) {
          if (form.addOns.indexOf(id) === -1) form.addOns.push(id)
        } else {
          form.addOns = form.addOns.filter((x) => x !== id)
        }
        saveDraft()
        paintAside()
      })
    })

    formEl.querySelectorAll('input[name="name"], input[name="email"], input[name="phone"], textarea[name="notes"]').forEach((input) => {
      input.addEventListener('input', () => {
        form[input.name] = input.value
        if (errors[input.name]) {
          delete errors[input.name]
          input.removeAttribute('aria-invalid')
          const box = document.getElementById('f-' + input.name + '-err')
          if (box) box.hidden = true
        }
        saveDraft()
      })
    })

    const country = formEl.querySelector('select[name="country"]')
    if (country) {
      country.addEventListener('change', () => {
        form.country = country.value
        if (errors.country) {
          delete errors.country
          country.removeAttribute('aria-invalid')
          const box = document.getElementById('f-country-err')
          if (box) box.hidden = true
        }
        saveDraft()
      })
    }

    const terms = formEl.querySelector('input[name="terms"]')
    if (terms) {
      terms.addEventListener('change', () => {
        form.terms = terms.checked
        if (errors.terms) {
          delete errors.terms
          terms.removeAttribute('aria-invalid')
          const box = formEl.querySelector('[data-err="terms"]')
          if (box) box.hidden = true
        }
      })
    }

    formEl.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-edit'))
        step = target
        paintHero()
        paintMain()
        paintAside()
        document.getElementById('top').scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }

  function submit() {
    const errs = SJ.validateBooking(form)
    if (Object.keys(errs).length) {
      errors = errs
      const first = Math.min.apply(
        null,
        Object.keys(errs).map((k) => (k in STEP_OF ? STEP_OF[k] : 2)),
      )
      step = first
      paintHero()
      paintMain()
      focusFirstError()
      return
    }
    const d = dep()
    const q = SJ.quote(tour, d.price, form)
    const copy = Object.assign({}, form)
    delete copy.terms
    const trip = Object.assign(copy, {
      reference: SJ.ref('SJ'),
      total: q.total,
      deposit: q.deposit,
      createdAt: new Date().toISOString(),
      status: 'Requested',
    })
    SJ.store.addTrip(trip)
    SJ.store.clearDraft(slug)
    done = trip
    serverError = ''
    paintHero()
    paintMain()
    document.getElementById('top').scrollIntoView({ behavior: 'smooth', block: 'start' })
    SJ.toast('Request sent. Your reference is ' + trip.reference)
  }

  paintHero()
  paintMain()
  paintAside()
})
