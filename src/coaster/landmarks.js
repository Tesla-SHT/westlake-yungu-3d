const ink = '#0a1f2e',
  lime = '#d4ff62'
function label(ctx, x, y, name, sub, progress = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.font = '900 23px "Noto Sans CJK SC", sans-serif'
  const width = Math.max(138, ctx.measureText(name).width + 37, sub.length * 6.9 + 26)
  ctx.fillStyle = ink + 'ec'
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(width, 0)
  ctx.lineTo(width, 43)
  ctx.lineTo(width - 12, 55)
  ctx.lineTo(0, 55)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = lime
  ctx.fillRect(0, 0, 3, 55)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'left'
  ctx.fillText(name, 14, 28)
  ctx.fillStyle = lime
  ctx.font = 'bold 9.5px Arial,sans-serif'
  ctx.letterSpacing = '1.2px'
  ctx.fillText(sub, 15, 44, width - 27)
  ctx.fillRect(0, 53, (width - 12) * progress, 2)
  ctx.restore()
  return width
}
export function drawCallout(ctx, w, h, camera, { stop, weight, progress }, allowPin, top) {
  if (weight <= 0) return
  ctx.save()
  ctx.shadowBlur = 0
  ctx.globalAlpha = Math.min(1, weight * 3.5)
  if (stop.area) {
    // Area names describe the neighbourhood, without pointing at one roof.
    const left = Math.max(25, w * 0.046)
    const base = h * 0.68
    ctx.translate(left, base + (1 - weight) * 6)
    if (h > w) ctx.scale(1.38, 1.38)
    ctx.shadowColor = '#081623'
    ctx.shadowBlur = 7
    ctx.shadowOffsetY = 1
    ctx.font = '900 23px "Noto Sans CJK SC", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'left'
    const width = ctx.measureText(stop.name).width + 34
    const gradient = ctx.createLinearGradient(0, 0, width + 43, 0)
    gradient.addColorStop(0, '#0a1f2eef')
    gradient.addColorStop(1, '#0a1f2e00')
    ctx.fillStyle = gradient
    ctx.fillRect(0, -5, width + 43, 43)
    ctx.fillStyle = lime
    ctx.fillRect(0, -5, 3, 43)
    ctx.fillStyle = '#fff'
    ctx.fillText(stop.name, 13, 25)
    ctx.restore()
    return
  }
  const projected = stop.pin.clone().project(camera)
  const x = ((projected.x + 1) * w) / 2,
    y = ((1 - projected.y) * h) / 2
  const visible =
    allowPin &&
    stop.focus > 0.4 &&
    projected.z < 1 &&
    projected.z > 0 &&
    x > 22 &&
    x < w - 22 &&
    y > top + 4 &&
    y < h * 0.73
  const compact = h > w
  const size = compact ? 1.47 : 1
  const left = Math.max(25, w * 0.046)
  const base = allowPin && stop.focus > 0.4 ? Math.max(top + 4, h * 0.202) : h * 0.62
  const labelY = base + (1 - weight) * 9
  ctx.save()
  ctx.translate(left, labelY)
  ctx.scale(size, size)
  const width = label(ctx, 0, 0, stop.name, stop.subtitle, progress) * size
  ctx.restore()
  // Let the car clear the building before the leader line appears.
  if (visible && x > left + width + 18 && weight > 0.65) {
    ctx.globalAlpha *= Math.min(
      1,
      (weight - 0.65) / 0.22,
      (h * 0.73 - y) / 22,
      (x - left - width - 18) / 26,
    )
    const startX = left + width,
      startY = labelY + 20 * size
    ctx.lineWidth = 1.25
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#ffffffec'
    ctx.shadowColor = '#001328'
    ctx.shadowBlur = 4
    ctx.beginPath()
    ctx.moveTo(startX, startY)
    ctx.lineTo(startX + (x - startX) * 0.5, startY)
    ctx.lineTo(x, y)
    ctx.stroke()
    const phase = (progress * 3) % 1
    ctx.strokeStyle = lime
    ctx.lineWidth = 1.8
    ctx.beginPath()
    ctx.arc(x, y, 7, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha *= 1 - phase
    ctx.beginPath()
    ctx.arc(x, y, 10 + 12 * phase, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()
}
