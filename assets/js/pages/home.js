SJ.start(function () {
  SJ.scrollWords(document.getElementById('statement'), SJ.HOME.statement.lead + ' ' + SJ.HOME.statement.tail)

  document.getElementById('featured-grid').innerHTML = SJ.TOURS.slice(0, 3)
    .map((t) => SJ.tourCard(t, { priority: true }))
    .join('')

  document.getElementById('places-grid').innerHTML = SJ.DESTINATIONS.slice(0, 3).map(SJ.destinationCard).join('')

  document.getElementById('reviews-lead').innerHTML =
    SJ.stars(SJ.RATING_SUMMARY.average) + ' Verified reviews from travellers in the last two years.'

  document.getElementById('home-reviews').innerHTML = SJ.REVIEWS.slice(0, 3)
    .map((r) => `<div class="reveal">${SJ.reviewCard(r)}</div>`)
    .join('')

  SJ.wireSaves()
  SJ.reveal()
})
