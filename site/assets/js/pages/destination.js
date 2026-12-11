SJ.start(function () {
  const slug = SJ.param('slug')
  const d = SJ.DESTINATIONS.find((x) => x.slug === slug)
  const heroInner = document.getElementById('dest-hero-inner')
  const root = document.getElementById('dest-root')

  if (!d) {
    document.title = 'Destination not found: Sandline Journeys'
    heroInner.innerHTML = `<h1 class="display pagehero__title">Lost in the dunes</h1>
      <p class="pagehero__lead">That destination has drifted off the map. The footprints lead back this way.</p>`
    root.innerHTML = `<section class="section">
      <div class="empty">
        <span class="empty__icon">${SJ.icon('compass')}</span>
        <h3>No such destination</h3>
        <p>See every region we travel to, from Cairo to the Western Desert.</p>
        <a class="btn btn--brand" href="destinations.html"><span>All destinations</span></a>
      </div>
    </section>`
    return
  }

  document.title = d.name + ', Egypt: Sandline Journeys'
  document.getElementById('dest-hero-img').src = SJ.IMAGES[d.photo]

  heroInner.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="index.html">Home</a> ${SJ.icon('chevronRight')}</li>
      <li><a href="destinations.html">Destinations</a> ${SJ.icon('chevronRight')}</li>
      <li><span aria-current="page">${SJ.esc(d.name)}</span></li>
    </ol></nav>
    <p class="eyebrow pagehero__eyebrow">${SJ.esc(d.region)}</p>
    <h1 class="display pagehero__title">${SJ.esc(d.name)}</h1>
    <p class="pagehero__lead">${SJ.esc(d.summary)}</p>`

  const tours = SJ.TOURS.filter((t) => t.destinations.indexOf(d.slug) !== -1)
  const others = SJ.DESTINATIONS.filter((x) => x.slug !== d.slug).slice(0, 3)

  root.innerHTML = `
    <section class="dest-layout" aria-labelledby="d-intro">
      <div class="dest-intro">
        <div class="section-head section-head--md">
          <div class="section-head__text">
            <p class="eyebrow">Why go</p>
            <h2 class="display section-head__title" id="d-intro">About ${SJ.esc(d.name)}</h2>
          </div>
        </div>
        <p>${SJ.esc(d.intro)}</p>
      </div>
      <dl class="dest-facts">
        <div class="dest-fact">
          <span class="fact__icon">${SJ.icon('calendar')}</span>
          <dt class="fact__label">Best time to visit</dt>
          <dd class="fact__value">${SJ.esc(d.bestTime)}</dd>
        </div>
        <div class="dest-fact">
          <span class="fact__icon">${SJ.icon('plane')}</span>
          <dt class="fact__label">Getting there</dt>
          <dd class="fact__value">${SJ.esc(d.gettingThere)}</dd>
        </div>
      </dl>
    </section>

    <section class="section mt-16" aria-label="Highlights">
      <div class="grid grid--3">
        ${d.highlights.map((h, i) => `<div class="reveal">${SJ.featureCard(i + 1, h.title, h.body)}</div>`).join('')}
      </div>
    </section>

    <section class="section mt-28" aria-labelledby="d-tours">
      <div class="section-head section-head--row">
        <div class="section-head__text">
          <p class="eyebrow">Tours</p>
          <h2 class="display section-head__title" id="d-tours">Journeys through ${SJ.esc(d.name)}</h2>
        </div>
        <a class="btn btn--outline" href="tours.html?destination=${d.slug}"><span>Filter all tours</span></a>
      </div>
      ${
        tours.length
          ? `<div class="tour-grid tour-grid--flush">${tours.map((t) => `<div class="reveal">${SJ.tourCard(t)}</div>`).join('')}</div>`
          : `<div class="empty mt-10">
          <span class="empty__icon">${SJ.icon('calendar')}</span>
          <h3>No scheduled tours yet</h3>
          <p>We run private trips here on request.</p>
          <a class="btn btn--brand" href="contact.html?type=custom"><span>Plan a private trip</span></a>
        </div>`
      }
    </section>

    <section class="section mt-28" aria-labelledby="d-more">
      <div class="section-head section-head--md">
        <div class="section-head__text">
          <p class="eyebrow">Keep exploring</p>
          <h2 class="display section-head__title" id="d-more">More of Egypt</h2>
        </div>
      </div>
      <div class="grid grid--3 mt-10">
        ${others.map((o) => `<div class="reveal">${SJ.destinationCard(o)}</div>`).join('')}
      </div>
    </section>`

  SJ.reveal()
})
