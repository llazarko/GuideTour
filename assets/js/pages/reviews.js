SJ.start(function () {
  const PAGE = 6
  const $ = (id) => document.getElementById(id)
  let tour = ''
  let rating = 0
  let sort = 'newest'
  let shown = PAGE

  function allReviews() {
    return SJ.store
      .reviews()
      .map((r) => Object.assign({}, r, { mine: true }))
      .concat(SJ.REVIEWS)
  }

  function list() {
    const out = allReviews().filter((r) => (!tour || r.tour === tour) && (!rating || r.rating === rating))
    return out.sort((a, b) =>
      sort === 'newest' ? String(b.date).localeCompare(String(a.date)) : sort === 'highest' ? b.rating - a.rating : a.rating - b.rating,
    )
  }

  // static parts
  const max = Math.max.apply(null, SJ.RATING_SUMMARY.breakdown)
  $('rating-avg').textContent = SJ.RATING_SUMMARY.average.toFixed(1)
  $('rating-stars').innerHTML = SJ.stars(SJ.RATING_SUMMARY.average, 20)
  $('rating-total').textContent = 'From ' + SJ.RATING_SUMMARY.total.toLocaleString('en-US') + ' verified reviews'
  $('rating-bars').innerHTML = SJ.RATING_SUMMARY.breakdown
    .map(
      (n, i) => `<li>
        <span class="rating-bars__label">${5 - i}${SJ.icon('star')}</span>
        <span class="rating-bars__track"><span class="rating-bars__fill" style="width:${(n / max) * 100}%"></span></span>
        <span class="rating-bars__num">${n.toLocaleString('en-US')}</span>
      </li>`,
    )
    .join('')

  $('rating-chips').innerHTML =
    `<button type="button" class="chip is-active" data-rating="0">All ratings</button>` +
    [5, 4, 3].map((n) => `<button type="button" class="chip" data-rating="${n}">${n} stars</button>`).join('')

  $('rv-tour').innerHTML =
    '<option value="">All tours</option>' + SJ.TOURS.map((t) => `<option value="${t.slug}">${SJ.esc(t.title)}</option>`).join('')

  function paint() {
    document.querySelectorAll('[data-rating]').forEach((chip) => {
      const active = Number(chip.getAttribute('data-rating')) === rating
      chip.classList.toggle('is-active', active)
      chip.setAttribute('aria-pressed', String(active))
    })
    $('rv-tour').value = tour
    $('rv-sort').value = sort

    const items = list()
    $('rv-count').innerHTML = `<strong>${items.length}</strong> ${items.length === 1 ? 'review' : 'reviews'} shown`

    if (items.length) {
      $('rv-empty').hidden = true
      $('rv-grid').innerHTML = items
        .slice(0, shown)
        .map((r) => `<div class="reveal">${SJ.reviewCard(r)}</div>`)
        .join('')
      $('rv-more').innerHTML =
        shown < items.length
          ? `<button type="button" class="btn btn--outline" id="show-more"><span>Show more reviews (${items.length - shown})</span></button>`
          : ''
      if ($('show-more')) {
        $('show-more').addEventListener('click', () => {
          shown += PAGE
          paint()
        })
      }
    } else {
      $('rv-grid').innerHTML = ''
      $('rv-more').innerHTML = ''
      $('rv-empty').hidden = false
      $('rv-empty').innerHTML = `<div class="empty">
        <span class="empty__icon">${SJ.icon('star')}</span>
        <h3>No reviews match</h3>
        <p>Try another tour or rating, or be the first to review this trip.</p>
        <button type="button" class="btn btn--outline" id="reset-filter"><span>Show all reviews</span></button>
      </div>`
      $('reset-filter').addEventListener('click', () => {
        tour = ''
        rating = 0
        paint()
      })
    }
    SJ.reveal()
  }

  document.querySelectorAll('[data-rating]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const n = Number(chip.getAttribute('data-rating'))
      rating = rating === n ? 0 : n
      shown = PAGE
      paint()
    })
  })
  $('rv-tour').addEventListener('change', (e) => {
    tour = e.target.value
    shown = PAGE
    paint()
  })
  $('rv-sort').addEventListener('change', (e) => {
    sort = e.target.value
    paint()
  })

  // write a review
  $('write-open').addEventListener('click', openForm)

  function openForm() {
    const data = { name: '', from: '', tour: '', rating: 0, title: '', body: '' }
    const m = SJ.modal({ title: 'Write a review', description: 'Reviews you write here are saved in this browser.' })
    m.body.innerHTML = `<form class="book-form" id="rv-form" novalidate>
      <div class="field">
        <span class="field__label" id="rating-label">Your rating</span>
        <div class="star-input" role="radiogroup" aria-label="Rating" id="star-input" aria-describedby="rating-err"></div>
        <p class="field__error" id="rating-err" data-err="rating" hidden>${SJ.icon('alert')}</p>
      </div>
      <div class="field">
        <label class="field__label" for="r-tour">Which tour?</label>
        <div class="select-wrap">
          <select class="select" id="r-tour" name="tour">
            <option value="">Choose a tour</option>
            ${SJ.TOURS.map((t) => `<option value="${t.slug}">${SJ.esc(t.title)}</option>`).join('')}
          </select>
          ${SJ.icon('chevronDown')}
        </div>
        <p class="field__error" data-err="tour" hidden>${SJ.icon('alert')}</p>
      </div>
      <div class="form-card" style="padding:0;box-shadow:none;gap:1rem">
        <div class="field">
          <label class="field__label" for="r-name">Your name</label>
          <input class="input" id="r-name" name="name" autocomplete="name">
          <p class="field__error" data-err="name" hidden>${SJ.icon('alert')}</p>
        </div>
        <div class="field">
          <label class="field__label" for="r-from">Where you’re from <span>(optional)</span></label>
          <input class="input" id="r-from" name="from" placeholder="City, country">
        </div>
      </div>
      <div class="field">
        <label class="field__label" for="r-title">Headline</label>
        <input class="input" id="r-title" name="title">
        <p class="field__error" data-err="title" hidden>${SJ.icon('alert')}</p>
      </div>
      <div class="field">
        <label class="field__label" for="r-body">Your review</label>
        <textarea class="textarea" id="r-body" name="body"></textarea>
        <p class="field__hint">At least 20 characters</p>
        <p class="field__error" data-err="body" hidden>${SJ.icon('alert')}</p>
      </div>
      <button type="submit" class="btn btn--lg"><span>Publish review</span></button>
    </form>`

    const form = m.body.querySelector('#rv-form')
    const starBox = m.body.querySelector('#star-input')

    // Drawn once: hovering only toggles classes, so the labels never detach
    // under the pointer (that stops a real click from landing).
    starBox.innerHTML = [1, 2, 3, 4, 5]
      .map(
        (n) => `<label>
          <input type="radio" name="rating" value="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>
        </label>`,
      )
      .join('')

    function setStars(n) {
      starBox.querySelectorAll('label').forEach((label, i) => label.classList.toggle('is-on', i < n))
    }

    starBox.querySelectorAll('label').forEach((label) => {
      const input = label.querySelector('input')
      const n = Number(input.value)
      label.addEventListener('mouseenter', () => setStars(n))
      input.addEventListener('change', () => {
        data.rating = n
        clearError('rating')
        setStars(n)
      })
      input.addEventListener('focus', () => setStars(n))
    })
    starBox.addEventListener('mouseleave', () => setStars(data.rating))
    setStars(data.rating)

    function clearError(name) {
      const box = form.querySelector(`[data-err="${name}"]`)
      if (box) box.hidden = true
      if (name === 'rating') starBox.removeAttribute('aria-invalid')
      const input = form.querySelector(`[name="${name}"]`)
      if (input) input.removeAttribute('aria-invalid')
    }

    form.addEventListener('input', (e) => {
      if (e.target.name) {
        data[e.target.name] = e.target.value
        clearError(e.target.name)
      }
    })
    form.querySelector('#r-tour').addEventListener('change', (e) => {
      data.tour = e.target.value
      clearError('tour')
    })

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const errs = SJ.validateReview(data)
      Object.keys(errs).forEach((name) => {
        const box = form.querySelector(`[data-err="${name}"]`)
        if (box) {
          box.hidden = false
          box.innerHTML = SJ.icon('alert') + SJ.esc(errs[name])
        }
        const input = form.querySelector(`[name="${name}"]`)
        if (input) input.setAttribute('aria-invalid', 'true')
      })
      if (errs.rating) starBox.setAttribute('aria-invalid', 'true')
      if (Object.keys(errs).length) {
        const first = form.querySelector('[aria-invalid="true"]')
        if (first) first.focus()
        return
      }
      SJ.store.addReview({
        id: SJ.ref('RV'),
        name: data.name.trim(),
        from: data.from.trim() || 'Traveller',
        tour: data.tour,
        rating: data.rating,
        title: data.title.trim(),
        body: data.body.trim(),
        date: SJ.today(),
      })
      m.close()
      SJ.toast('Thank you. Your review is published on this device.')
      shown = PAGE
      paint()
    })
  }

  paint()
})
