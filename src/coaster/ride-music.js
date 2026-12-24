import { asset } from '../media.js'

// The score runs on the audio clock. A direction change, braking through
// zero or a slow rendering frame must never scrub or reverse the song.
export function rideMusic(onError) {
  const music = new Audio(globalThis.walkArchive ? asset('coaster/score.mp3') : 'coaster/score.mp3')
  music.preload = 'none'
  music.volume = 0.88
  music.loop = true
  return {
    seek(seconds) {
      if (music.readyState) music.currentTime = seconds
    },
    play(seconds) {
      if (!music.paused) return
      if (!music.readyState) music.currentTime = seconds
      music.play().catch((error) => {
        if (error.name !== 'AbortError') onError()
      })
    },
    pause() {
      music.pause()
    },
  }
}
