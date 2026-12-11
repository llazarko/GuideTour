SJ.start(function () {
  const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
  const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const LABEL = ['Hot or quiet', 'Good', 'Ideal']

  document.getElementById('dest-grid').innerHTML = SJ.DESTINATIONS.map(
    (d, i) => `<div class="reveal">${SJ.destinationCard(d)}</div>`,
  ).join('')

  document.getElementById('season-head').innerHTML =
    '<th scope="col">Destination</th>' +
    MONTHS.map((m, i) => `<th scope="col"><abbr title="${MONTH_NAMES[i]}" class="no-underline">${m}</abbr></th>`).join('')

  document.getElementById('season-body').innerHTML = SJ.DESTINATIONS.map(
    (d) => `<tr>
      <th scope="row">${SJ.esc(d.name)}</th>
      ${(SJ.SEASONS[d.slug] || [])
        .map((v, i) => `<td class="s${v}"><span class="sr-only">${MONTH_NAMES[i]}: ${LABEL[v]}</span></td>`)
        .join('')}
    </tr>`,
  ).join('')

  SJ.reveal()
})
