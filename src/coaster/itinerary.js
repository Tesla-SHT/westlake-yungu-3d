export function itinerary(route, floor, pause, isPaused, atlas) {
  const dialog = document.createElement('dialog')
  dialog.id = 'itinerary'
  dialog.innerHTML = `<div class="itinerary-top"><h2>环游云谷 · ${(route.length / 1000).toFixed(2)} km</h2>
    <button aria-label="关闭路线">关闭</button></div>
    <div class="route-body"><canvas width="1110" height="1141"></canvas><div class="stop-list"></div></div>`
  document.body.append(dialog)
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const list = dialog.querySelector('.stop-list')
  const spots = route.stops.map((stop) => {
    const p = stop.pin
    return { ...stop, x: p.x - floor.left, y: p.z - floor.top }
  })
  function paint(highlight) {
    ctx.drawImage(atlas, 0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff38'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.lineJoin = 'round'
    ctx.beginPath()
    for (let d = 0; d < route.length; d += 2) {
      const p = route.at(d)
      ctx.lineTo(p.x - floor.left, p.z - floor.top)
    }
    ctx.closePath()
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 12
    ctx.stroke()
    ctx.strokeStyle = '#135a66'
    ctx.lineWidth = 6
    ctx.stroke()
    ctx.font = 'bold 25px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const spot of spots) {
      const { x, y, name } = spot
      const active = highlight === spot
      ctx.fillStyle = active ? '#cafa52' : '#0b2634'
      const w = ctx.measureText(name).width + 25
      const cx = Math.max(w / 2 + 5, Math.min(x, canvas.width - w / 2 - 5))
      // These three pairs of landmarks sit less than a label apart.
      const below = y < 60 || ['medicine', 'lattice', 'conference'].includes(spot.id)
      const cy = below ? y + 37 : y - 36
      ctx.beginPath()
      ctx.roundRect(cx - w / 2, cy - 19, w, 38, 9)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x, y, 10, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.fillStyle = active ? '#0b2634' : 'white'
      ctx.fillText(name, cx, cy)
      spot.rect = { cx, cy, w }
    }
    const current = route.at(route.distance())
    ctx.beginPath()
    ctx.arc(current.x - floor.left, current.z - floor.top, 14, 0, 2 * Math.PI)
    ctx.fillStyle = '#f75324'
    ctx.fill()
    ctx.stroke()
  }
  let prior = false
  function go(spot) {
    route.jump(spot.start)
    prior = false
    dialog.close()
  }
  for (const spot of spots) {
    const button = document.createElement('button')
    button.textContent = spot.name
    const km = document.createElement('small')
    km.textContent = (spot.center / 1000).toFixed(2) + ' km'
    button.append(km)
    button.onclick = () => go(spot)
    button.onpointerenter = button.onfocus = () => paint(spot)
    list.append(button)
  }
  canvas.onclick = (e) => {
    const bounds = canvas.getBoundingClientRect()
    const x = ((e.clientX - bounds.left) * canvas.width) / bounds.width
    const y = ((e.clientY - bounds.top) * canvas.height) / bounds.height
    const spot = spots.find(
      ({ rect, ...p }) =>
        Math.hypot(p.x - x, p.y - y) < 25 ||
        (Math.abs(x - rect.cx) < rect.w / 2 && Math.abs(y - rect.cy) < 22),
    )
    if (spot) go(spot)
  }
  dialog.querySelector('button').onclick = () => dialog.close()
  dialog.onclose = () => pause(prior)
  return () => {
    if (dialog.open) return dialog.close()
    prior = isPaused()
    pause(true)
    const here = spots.find((spot) => route.distance() >= spot.start && route.distance() < spot.end)
    dialog.showModal()
    paint(here)
    list.querySelector('[aria-current]')?.removeAttribute('aria-current')
    if (!here) return
    const row = list.children[spots.indexOf(here)]
    row.setAttribute('aria-current', 'location')
    row.scrollIntoView({ block: 'nearest' })
  }
}
