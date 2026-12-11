SJ.start(function () {
  const tabsEl = document.getElementById('trips-tabs')
  const body = document.getElementById('trips-body')
  const trips = SJ.store.trips()
  const saved = SJ.store.saved()
  let tab = trips.length || !saved.length ? 'booked' : 'saved'

  function paintTabs() {
    tabsEl.innerHTML = [
      { value: 'booked', label: `Requested (${trips.length})` },
      { value: 'saved', label: `Saved (${saved.length})` },
    ]
      .map(
        (o) => `<button type="button" class="segmented__btn" role="radio" aria-checked="${tab === o.value}" data-tab="${o.value}">${o.label}</button>`,
      )
      .join('')
    tabsEl.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tab = btn.getAttribute('data-tab')
        paint()
      })
    })
  }

  function tripCard(trip) {
    const tour = SJ.TOURS.find((t) => t.slug === trip.tour)
    if (!tour) return ''
    const cancelled = trip.status === 'Cancelled'
    const party = trip.adults + trip.children
    return `<article class="trip-card">
      <div class="trip-card__media">${SJ.photo(tour.photo, { alt: '' })}</div>
      <div class="trip-card__body">
        <div class="trip-card__top">
          ${SJ.badge(cancelled ? 'neutral' : 'success', cancelled ? 'Cancelled' : 'Awaiting confirmation')}
          <span>Ref ${SJ.esc(trip.reference)}</span>
        </div>
        <h3 class="trip-card__title"><a href="tour.html?slug=${tour.slug}">${SJ.esc(tour.title)}</a></h3>
        <ul class="trip-card__meta">
          <li>${SJ.icon('calendar')}${SJ.formatDate(trip.date)} – ${SJ.formatDate(SJ.addDays(trip.date, tour.days - 1))}</li>
          <li>${SJ.icon('users')}${party} ${party === 1 ? 'traveller' : 'travellers'}</li>
        </ul>
        <div class="trip-card__foot">
          <p>Total <strong>${SJ.money(trip.total)}</strong> · deposit ${SJ.money(trip.deposit)}</p>
          ${
            cancelled
              ? ''
              : `<button type="button" class="btn btn--ghost btn--sm" data-cancel="${SJ.esc(trip.reference)}"><span>Cancel request</span></button>`
          }
        </div>
      </div>
    </article>`
  }

  function paint() {
    paintTabs()
    if (tab === 'booked') {
      if (trips.length) {
        body.innerHTML = `<div class="trips-list">${trips.map(tripCard).join('')}</div>`
        body.querySelectorAll('[data-cancel]').forEach((btn) => {
          btn.addEventListener('click', () => {
            SJ.confirm({
              title: 'Cancel this request?',
              description: 'Your places are released and the planner is told. You can request the tour again at any time.',
              cancelLabel: 'Keep it',
              confirmLabel: 'Cancel request',
              onConfirm: () => {
                SJ.store.cancelTrip(btn.getAttribute('data-cancel'))
                SJ.toast('Request cancelled')
                window.location.reload()
              },
            })
          })
        })
      } else {
        body.innerHTML = `<div class="empty">
          <span class="empty__icon">${SJ.icon('briefcase')}</span>
          <h3>No trips requested yet</h3>
          <p>When you request a departure it appears here, with its reference and price.</p>
          <a class="btn btn--brand" href="tours.html"><span>Browse tours</span></a>
        </div>`
      }
    } else {
      const savedTours = SJ.TOURS.filter((t) => saved.indexOf(t.slug) !== -1)
      if (savedTours.length) {
        body.innerHTML = `<div class="tour-grid">${savedTours.map((t) => `<div class="reveal">${SJ.tourCard(t)}</div>`).join('')}</div>`
        SJ.wireSaves()
        SJ.reveal()
      } else {
        body.innerHTML = `<div class="empty">
          <span class="empty__icon">${SJ.icon('heart')}</span>
          <h3>Nothing saved yet</h3>
          <p>Tap the heart on any tour to keep it here while you decide.</p>
          <a class="btn btn--brand" href="tours.html"><span>Find a tour</span></a>
        </div>`
      }
    }
  }

  paint()
})
