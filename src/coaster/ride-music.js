// Reverse travel uses only the ambient track and wheel effects. On returning
// to forward travel resume the score at the current location, as after a jump.
export function rideMusic() {
  const music = new Audio('coaster/score.mp3')
  music.volume = 0.88
  music.preservesPitch = true
  let pending = false
  let blocked = false
  function follow(time) {
    if (time == null) {
      if (!music.paused) music.pause()
      return
    }
    const error = time - music.currentTime
    if (music.readyState >= 1 && (music.paused || Math.abs(error) > 0.35)) music.currentTime = time
    const rate = 1 + Math.max(-0.08, Math.min(0.08, error * 0.4))
    if (Math.abs(rate - music.playbackRate) > 0.018) music.playbackRate = rate
    if (music.paused && !blocked && !pending) {
      pending = true
      music
        .play()
        .catch((e) => {
          blocked = e.name !== 'AbortError'
        })
        .finally(() => {
          pending = false
        })
    }
  }
  return {
    follow,
    unlock() {
      blocked = false
    },
  }
}
