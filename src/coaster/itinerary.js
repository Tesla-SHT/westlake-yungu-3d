import { routes } from './route.js'
import { mapPoint } from '../maps.js'

const kilometres = (metres) => (metres / 1000).toFixed(2) + ' km'

export function itinerary(ride, floor, atlas, { pause, isPaused, depart }) {
  const dialog = document.querySelector('#itinerary')
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const mini = document.querySelector('#route canvas')
  const list = dialog.querySelector('.stop-list')
  const lines = dialog.querySelector('.lines')
  const start = dialog.querySelector('#depart')
  let preview, spots, wasPaused

  function drawLine(context, line, small) {
    const { width, height } = context.canvas
    context.drawImage(atlas, 0, 0, width, height)
    context.save()
    context.scale(width / canvas.width, height / canvas.height)
    context.beginPath()
    for (let d = 0; d < line.length; d += 2) {
      const p = line.at(d)
      context.lineTo(p.x - floor.left, p.z - floor.top)
    }
    context.closePath()
    context.lineJoin = 'round'
    context.strokeStyle = 'white'
    context.lineWidth = small ? 102 : 15
    context.stroke()
    context.strokeStyle = '#096273'
    context.lineWidth = small ? 62 : 8
    context.stroke()
    context.restore()
  }

  function updateButton() {
    drawLine(mini.getContext('2d'), ride.route, true)
    document.querySelector('#line-name').textContent = ride.route.name
  }

  function paint(highlight) {
    drawLine(ctx, preview, false)
    ctx.font = 'bold 26px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const spot of spots) {
      const { x, y, name } = spot
      const active = highlight === spot
      ctx.fillStyle = active ? '#cafa52' : '#0b2634'
      const w = ctx.measureText(name).width + 25
      const cx = Math.max(w / 2 + 5, Math.min(x, canvas.width - w / 2 - 5))
      const below = y < 60 || ['medicine', 'lattice', 'conference'].includes(spot.id)
      const cy = below ? y + 39 : y - 39
      ctx.beginPath()
      ctx.roundRect(cx - w / 2, cy - 20, w, 40, 9)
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
    if (preview.id === ride.route.id) {
      const current = preview.at(ride.route.distance())
      ctx.beginPath()
      ctx.arc(current.x - floor.left, current.z - floor.top, 15, 0, 2 * Math.PI)
      ctx.fillStyle = '#f75324'
      ctx.fill()
      ctx.stroke()
    }
  }

  function go(metres) {
    dialog.close('depart')
    depart(preview, metres)
    updateButton()
  }

  function showLine(line) {
    preview = line
    for (const option of lines.children) {
      option.setAttribute('aria-pressed', String(option.dataset.line === line.id))
    }
    const current = line.id === ride.route.id ? line.section(ride.route.distance())?.stop : null
    list.replaceChildren()
    spots = line.stops.map((stop) => ({
      ...stop,
      x: stop.pin.x - floor.left,
      y: stop.pin.z - floor.top,
    }))
    for (const spot of spots) {
      const button = document.createElement('button')
      button.textContent = spot.name
      const km = document.createElement('small')
      km.textContent = kilometres(spot.center)
      button.append(km)
      button.onclick = () => go(spot.center)
      button.onpointerenter = button.onfocus = () => paint(spot)
      if (current?.id === spot.id) button.setAttribute('aria-current', 'location')
      list.append(button)
    }
    list.scrollTop = 0
    list.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
    paint(spots.find((spot) => spot.id === current?.id))
  }

  for (const line of routes) {
    const button = document.createElement('button')
    button.dataset.line = line.id
    button.textContent = line.name
    const distance = document.createElement('small')
    distance.textContent = kilometres(line.length)
    button.append(distance)
    button.onclick = () => showLine(line)
    lines.append(button)
  }
  canvas.onclick = (event) => {
    const { x, z } = mapPoint(event, floor)
    const u = x - floor.left
    const v = z - floor.top
    const spot = spots.find(
      ({ rect, x, y }) =>
        Math.hypot(x - u, y - v) < 25 ||
        (Math.abs(u - rect.cx) < rect.w / 2 && Math.abs(v - rect.cy) < 22),
    )
    go(spot ? spot.center : preview.nearestDistance(x, z))
  }
  start.onclick = () => go(0)
  dialog.querySelector('#close-route').onclick = () => dialog.close()
  dialog.onclose = () => {
    if (dialog.returnValue !== 'depart') pause(wasPaused)
  }
  updateButton()
  return () => {
    if (dialog.open) return dialog.close()
    wasPaused = isPaused()
    pause(true)
    dialog.returnValue = ''
    dialog.showModal()
    showLine(ride.route)
  }
}
