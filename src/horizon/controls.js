const preference = 'yungu.horizon'

export function preferHorizon() {
  try {
    const stored = localStorage.getItem(preference)
    if (stored !== null) return stored === 'on'
  } catch {
    // Private and file: contexts may not provide storage.
  }
  return (
    !matchMedia('(pointer:coarse), (max-width:840px)').matches &&
    !(navigator.deviceMemory < 6 || navigator.connection?.saveData)
  )
}

// Both pages share one choice. Only a deliberate action saves a preference.
export function bindHorizon(world, onChange = () => {}) {
  const button = document.getElementById('horizon')
  const status = document.getElementById('horizon-status')
  let requested = false
  function label(text) {
    if (status) status.textContent = text
    else button.textContent = text
  }
  async function apply(active, manual) {
    if (button.disabled) return
    button.disabled = true
    button.setAttribute('aria-busy', 'true')
    label('加载中')
    try {
      await world.enhance(active)
      button.setAttribute('aria-pressed', String(active))
      label(status ? (active ? '已开启' : '标准') : '云影远景')
      onChange(active, manual)
      if (manual) {
        try {
          localStorage.setItem(preference, active ? 'on' : 'off')
        } catch {}
      }
    } catch (error) {
      console.warn('未能加载云影远景，保留标准画面', error)
      label(status ? '加载失败，可重试' : '重试远景')
    } finally {
      button.setAttribute('aria-busy', 'false')
      button.disabled = false
    }
  }
  button.onclick = () => {
    requested = true
    apply(button.getAttribute('aria-pressed') !== 'true', true)
  }
  return {
    start() {
      if (!requested && preferHorizon()) apply(true, false)
    },
    click() {
      button.click()
    },
  }
}
