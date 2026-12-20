SJ.start(function () {
  const slug = SJ.param('slug')
  const tour = SJ.TOURS.find((t) => t.slug === slug)
  const heroInner = document.getElementById('tour-hero-inner')
  const root = document.getElementById('tour-root')

  if (!tour) {
    document.title = 'Lost in the dunes: Sandline Journeys'
    document.getElementById('tour-hero-img').src = SJ.IMAGES.dunes
    heroInner.innerHTML = `<p class="eyebrow pagehero__eyebrow">Error 404</p>
      <h1 class="display pagehero__title">Lost in the dunes</h1>
      <p class="pagehero__lead">That tour has drifted off the map. The footprints lead back this way.</p>`
    root.parentNode.removeChild(root)
    document.getElementById('tour-more').innerHTML = `<section class="section">
      <div class="empty">
        <span class="empty__icon">${SJ.icon('compass')}</span>
        <h3>We could not find that tour</h3>
        <p>It may have moved. Browse every journey, or ask a planner to build one for your dates.</p>
        <a class="btn btn--brand" href="tours.html"><span>Browse tours</span></a>
      </div>
    </section>`
    return
  }

  document.title = tour.title + ': Sandline Journeys'
  document.getElementById('tour-hero-img').src = SJ.imgSrc(tour.photo)

  heroInner.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="index.html">Home</a> <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></li>
        <li><a href="tours.html">Tours</a> <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></li>
        <li><span aria-current="page">${SJ.esc(tour.title)}</span></li>
      </ol>
    </nav>
    <h1 class="display pagehero__title">${SJ.esc(tour.title)}</h1>
    <p class="pagehero__lead">${SJ.esc(tour.summary)}</p>
    <div class="pagehero__tags">
      ${tour.badge ? SJ.badge('peach', SJ.esc(tour.badge)) : ''}
      ${SJ.badge('glass', tour.days + ' days', '', SJ.icon('clock'))}
      ${SJ.badge('glass', 'Max ' + tour.groupMax, '', SJ.icon('users'))}
      ${SJ.badge('glass', tour.pace + ' pace', '', SJ.icon('gauge'))}
      ${SJ.badge('glass', SJ.stars(tour.rating, 12) + ' ' + tour.rating.toFixed(1) + ' · ' + tour.reviews + ' reviews')}
    </div>`

  const departures = SJ.departuresFor(tour)
  let selected = null
  let adults = 2

  const reviews = SJ.REVIEWS.filter((r) => r.tour === tour.slug)
  const related = SJ.TOURS.filter((t) => t.slug !== tour.slug && t.destinations.some((d) => tour.destinations.indexOf(d) !== -1)).slice(0, 3)
  const booked = SJ.store.trips().find((t) => t.tour === tour.slug && t.status === 'Requested')

  root.innerHTML = `
    <div class="tour-main">
      <section class="tour-block" aria-labelledby="t-over">
        <div class="section-head section-head--md">
          <div class="section-head__text">
            <p class="eyebrow">Overview</p>
            <h2 class="display section-head__title" id="t-over">The route</h2>
          </div>
        </div>
        <p class="route-line">${SJ.icon('mapPin')}${SJ.esc(tour.route)}</p>
        <ul class="highlights">
          ${tour.highlights.map((h) => `<li class="highlight"><span class="highlight__tick">${SJ.icon('check')}</span>${SJ.esc(h)}</li>`).join('')}
        </ul>
        <div class="gallery">
         ${tour.gallery.slice(0, 3).map((p, i) => {
            const extra = tour.gallery.length - 3
            const more = i === 2 && extra > 0
            const label = more ? `See all ${tour.gallery.length} photos` : `Open photo: ${SJ.esc(SJ.IMAGE_ALT[p])}`
            return `<button type="button" class="gallery__btn" data-photo="${i}" aria-label="${label}">${SJ.photo(p, { alt: '' })}${more ? `<span class="gallery__more"><strong>+${extra}</strong>See all photos</span>` : ''}</button>`
          }).join('')}
        </div>
      </section>

      <section class="tour-block" aria-labelledby="t-days">
        <div class="section-head section-head--md">
          <div class="section-head__text">
            <p class="eyebrow">Day by day</p>
            <h2 class="display section-head__title" id="t-days">Itinerary</h2>
          </div>
        </div>
        <div id="itinerary"></div>
      </section>

      <section class="tour-block" aria-labelledby="t-inc">
        <h2 id="t-inc" class="sr-only">What is included</h2>
        <div class="included-grid">
          <div class="panel">
            <h3>Included</h3>
            <ul class="checklist checklist--yes">
              ${tour.included.map((x) => `<li>${SJ.icon('check')}<span>${SJ.esc(x)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="panel panel--sand">
            <h3>Not included</h3>
            <ul class="checklist checklist--no">
              ${tour.excluded.map((x) => `<li>${SJ.icon('minus')}<span>${SJ.esc(x)}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <section class="tour-block" id="dates" aria-labelledby="t-dates">
        <div class="section-head section-head--md">
          <div class="section-head__text">
            <p class="eyebrow">Dates &amp; prices</p>
            <h2 class="display section-head__title" id="t-dates">Upcoming departures</h2>
            <p class="section-head__lead">Prices are per person sharing. Children under 12 travel at 75% of the adult price.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <caption class="sr-only">Departure dates and prices per person</caption>
            <thead>
              <tr>
                <th scope="col">Dates</th>
                <th scope="col" class="hide-sm">Season</th>
                <th scope="col">Availability</th>
                <th scope="col" class="num">From</th>
              </tr>
            </thead>
            <tbody id="dep-body"></tbody>
          </table>
        </div>
      </section>

      ${
        reviews.length
          ? `<section class="tour-block" aria-labelledby="t-rev">
        <div class="section-head section-head--md">
          <div class="section-head__text">
            <p class="eyebrow">Reviews</p>
            <h2 class="display section-head__title" id="t-rev">What travellers said</h2>
          </div>
        </div>
        <div class="grid grid--2">${reviews.map((r) => SJ.reviewCard(r, { showTour: false })).join('')}</div>
      </section>`
          : ''
      }
    </div>

    <aside class="sidebar" aria-label="Book this tour">
      <div class="price-box">
        <div class="price-box__top">
          <div>
            <p class="price-box__from">From</p>
            <p class="display price-box__price" id="side-price">${SJ.money(tour.price)}</p>
            <p class="price-box__per">per person</p>
          </div>
          <button type="button" class="save-btn save-btn--box" data-save="${tour.slug}" aria-pressed="${SJ.store.isSaved(tour.slug)}" aria-label="Save ${SJ.esc(tour.title)}">
            ${SJ.icon('heart', 'save-btn__icon')}
          </button>
        </div>
        <div class="price-box__date" id="side-date">
          <p>Choose a date in <a href="#dates">Upcoming departures</a>, or pick one on the next step.</p>
        </div>
        <div class="price-box__counters" id="side-counter"></div>
        <a class="btn btn--lg" id="side-book" href="book.html?slug=${tour.slug}" style="width:100%"><span>Book this tour</span></a>
        ${booked ? `<p class="price-box__note">You already requested this tour (${SJ.esc(booked.reference)}). <a href="trips.html" style="font-weight:600;text-decoration:underline">View in My trips</a></p>` : ''}
        <a class="btn btn--ghost" href="contact.html?tour=${tour.slug}">${SJ.icon('message')}<span>Ask a planner</span></a>
        <p class="price-box__fine">No payment now. A planner confirms within 24 hours.</p>
      </div>
      <div class="dest-chips">
        ${tour.destinations
          .map((d) => {
            const dest = SJ.DESTINATIONS.find((x) => x.slug === d)
            return `<a href="destination.html?slug=${d}">${SJ.esc(dest.name)}</a>`
          })
          .join('')}
      </div>
    </aside>`

  // itinerary
  document.getElementById('itinerary').innerHTML = SJ.accordion(
    tour.itinerary.map((d, i) => ({ meta: 'Day ' + (i + 1), title: d.title, body: d.body })),
    { id: 'tour-days', open: [0] },
  )

  // departures
  const body = document.getElementById('dep-body')
  function paintDepartures() {
    body.innerHTML = departures
      .slice(0, 8)
      .map((d) => {
        const full = d.seatsLeft === 0
        const isSel = selected && selected.date === d.date
        return `<tr class="dep-row ${isSel ? 'is-selected' : ''} ${full ? 'is-full' : ''}">
          <td>
            <button type="button" class="dep-pick" ${full ? 'disabled' : ''} aria-pressed="${!!isSel}" data-date="${d.date}">
              <span class="dep-pick__dates">${SJ.formatDate(d.date, { day: 'numeric', month: 'short' })} – ${SJ.formatDate(SJ.addDays(d.date, tour.days - 1))}</span>
              <span class="dep-pick__hint">${isSel ? 'Selected' : full ? 'Full' : 'Choose this date'}</span>
            </button>
          </td>
          <td class="hide-sm">${d.season}</td>
          <td>${full ? SJ.badge('danger', 'Full') : d.seatsLeft <= 3 ? SJ.badge('peach', d.seatsLeft + ' left') : SJ.badge('success', 'Available')}</td>
          <td class="num">${SJ.money(d.price)}</td>
        </tr>`
      })
      .join('')
    body.querySelectorAll('[data-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selected = departures.find((x) => x.date === btn.getAttribute('data-date'))
        paintDepartures()
        paintSidebar()
      })
    })
  }

  function paintSidebar() {
    const price = selected ? selected.price : tour.price
    document.getElementById('side-price').textContent = SJ.money(price)
    document.getElementById('side-date').innerHTML = selected
      ? `<p style="color:var(--ink)"><strong>${SJ.formatDate(selected.date)}</strong> to ${SJ.formatDate(SJ.addDays(selected.date, tour.days - 1))}</p>`
      : '<p>Choose a date in <a href="#dates">Upcoming departures</a>, or pick one on the next step.</p>'

    document.getElementById('side-counter').innerHTML = `<div class="counter">
      <div>
        <p class="counter__label" id="ctr-adults">Adults</p>
      </div>
      <div class="counter__controls" role="group" aria-labelledby="ctr-adults">
        <button type="button" class="counter__btn" id="adults-minus" aria-label="Fewer adults" ${adults <= 1 ? 'disabled' : ''}>${SJ.icon('minus')}</button>
        <output class="counter__value" aria-live="polite">${adults}</output>
        <button type="button" class="counter__btn" id="adults-plus" aria-label="More adults" ${adults >= 8 ? 'disabled' : ''}>${SJ.icon('plus')}</button>
      </div>
    </div>`

    document.getElementById('adults-minus').addEventListener('click', () => {
      adults = Math.max(1, adults - 1)
      paintSidebar()
    })
    document.getElementById('adults-plus').addEventListener('click', () => {
      adults = Math.min(8, adults + 1)
      paintSidebar()
    })

    const params = new URLSearchParams()
    if (selected) params.set('date', selected.date)
    params.set('adults', String(adults))
    const href = 'book.html?slug=' + tour.slug + '&' + params.toString()
    document.getElementById('side-book').setAttribute('href', href)
  }

  paintDepartures()
  paintSidebar()

  // gallery dialog
  root.querySelectorAll('[data-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shown = tour.gallery
      let i = Number(btn.getAttribute('data-photo'))
      const m = SJ.modal({ title: SJ.IMAGE_ALT[shown[i]] })
      const paint = () => {
        m.body.innerHTML = `<div style="display:flex;flex-direction:column;gap:1rem">
          ${SJ.photo(shown[i], { alt: '', class: 'gallery__full' })}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem">
            <button type="button" class="btn btn--outline btn--sm" data-prev><span>Previous</span></button>
            <span style="font-size:13px;color:var(--body)">${i + 1} of ${shown.length}</span>
            <button type="button" class="btn btn--outline btn--sm" data-next><span>Next</span></button>
          </div>
        </div>`
        m.body.querySelector('[data-prev]').addEventListener('click', () => {
          i = (i + shown.length - 1) % shown.length
          paint()
        })
        m.body.querySelector('[data-next]').addEventListener('click', () => {
          i = (i + 1) % shown.length
          paint()
        })
      }
      paint()
    })
  })

  // similar journeys
  if (related.length) {
    document.getElementById('tour-more').innerHTML = `<section class="section" aria-labelledby="t-rel">
      <div class="section-head section-head--md">
        <div class="section-head__text">
          <p class="eyebrow">You might also like</p>
          <h2 class="display section-head__title" id="t-rel">Similar journeys</h2>
        </div>
      </div>
      <div class="tour-grid tour-grid--flush">
        ${related.map((t) => `<div class="reveal">${SJ.tourCard(t)}</div>`).join('')}
      </div>
    </section>`
  }

  SJ.wireSaves()
  SJ.reveal()
})
