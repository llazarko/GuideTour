SJ.start(function () {
  const form = document.getElementById('contact-form')
  const presetTour = SJ.TOURS.find((t) => t.slug === SJ.param('tour'))
  const sent = document.getElementById('contact-sent')

  document.getElementById('c-topic').innerHTML =
    '<option value="">Choose a topic</option>' + SJ.CONTACT.topics.map((t) => `<option value="${SJ.esc(t)}">${SJ.esc(t)}</option>`).join('')
  document.getElementById('c-tour').innerHTML =
    '<option value="">No particular tour</option>' + SJ.TOURS.map((t) => `<option value="${t.slug}">${SJ.esc(t.title)}</option>`).join('')
  document.getElementById('c-budget').innerHTML =
    '<option value="">Not sure yet</option>' + SJ.CONTACT.budgets.map((b) => `<option value="${SJ.esc(b)}">${SJ.esc(b)}</option>`).join('')

  if (SJ.param('type') === 'custom') {
    document.getElementById('c-topic').value = SJ.CONTACT.topics[1]
  }
  if (presetTour) {
    document.getElementById('c-topic').value = SJ.CONTACT.topics[0]
    document.getElementById('c-tour').value = presetTour.slug
    document.getElementById('c-message').value = 'I’d like to know more about ' + presetTour.title + '.'
  }

  document.getElementById('faq-list').innerHTML = SJ.accordion(
    SJ.FAQ.map((x) => ({ title: x.q, body: x.a })),
    { id: 'faq', open: [0] },
  )

  if (window.location.hash === '#faq') {
    setTimeout(() => {
      const el = document.getElementById('faq')
      if (el) el.scrollIntoView()
    }, 300)
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = {
      topic: document.getElementById('c-topic').value,
      tour: document.getElementById('c-tour').value,
      name: document.getElementById('c-name').value,
      email: document.getElementById('c-email').value,
      phone: document.getElementById('c-phone').value,
      month: document.getElementById('c-month').value,
      travellers: Number(document.getElementById('c-travellers').value) || undefined,
      budget: document.getElementById('c-budget').value,
      message: document.getElementById('c-message').value,
    }
    SJ.clearErrors(form)
    const errs = SJ.validateEnquiry(data)
    if (Object.keys(errs).length) {
      Object.keys(errs).forEach((name) => SJ.fieldError(form, name, errs[name]))
      SJ.focusFirstError(form)
      return
    }
    const reference = SJ.ref('EQ')
    form.hidden = true
    sent.hidden = false
    sent.innerHTML = `<div class="form-ok" role="status" style="flex-direction:column;gap:0.5rem">
        <p style="font-weight:600">Message sent. Your reference is ${SJ.esc(reference)}.</p>
        <p>A planner will reply to ${SJ.esc(data.email)} within one working day.</p>
      </div>
      <button type="button" class="btn btn--outline" id="send-again"><span>Send another message</span></button>`
    sent.scrollIntoView({ behavior: 'smooth', block: 'center' })
    document.getElementById('send-again').addEventListener('click', () => {
      sent.hidden = true
      form.hidden = false
      document.getElementById('c-message').value = ''
      document.getElementById('c-message').focus()
    })
  })
})
