import { useEffect, useRef, useState } from 'react'
import { Music2, Pause } from 'lucide-react'

/** Royalty-free Mixkit ambient playlist (not the same tracks as markhsteffen.com). */
const TRACKS = [
  '/audio/smooth-meditation.mp3',
  '/audio/valley-sunset.mp3',
  '/audio/vastness.mp3',
]
const STORAGE_KEY = 'markSteffenStoreMusicV2'
const VOLUME = 0.18

function readSaved() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') || {}
  } catch {
    return {}
  }
}

function BackgroundMusic() {
  const audioRef = useRef(null)
  const [trackIndex, setTrackIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [wantsMusic, setWantsMusic] = useState(true)
  const wantsMusicRef = useRef(true)
  const trackIndexRef = useRef(0)

  useEffect(() => {
    wantsMusicRef.current = wantsMusic
  }, [wantsMusic])

  useEffect(() => {
    trackIndexRef.current = trackIndex
  }, [trackIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const saved = readSaved()
    const startIndex =
      Number.isInteger(saved.track) &&
      saved.track >= 0 &&
      saved.track < TRACKS.length
        ? saved.track
        : 0
    const startPosition =
      Number.isFinite(saved.position) && saved.position >= 0
        ? saved.position
        : 0
    const shouldPlay = saved.playing !== false

    setTrackIndex(startIndex)
    trackIndexRef.current = startIndex
    setWantsMusic(shouldPlay)
    wantsMusicRef.current = shouldPlay

    audio.volume = VOLUME
    audio.src = TRACKS[startIndex]
    audio.load()

    const onLoaded = () => {
      if (startPosition > 0 && startPosition < (audio.duration || Infinity)) {
        audio.currentTime = startPosition
      }
      if (shouldPlay) tryPlay()
    }

    const saveState = () => {
      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            track: trackIndexRef.current,
            position: Number.isFinite(audio.currentTime) ? audio.currentTime : 0,
            playing: wantsMusicRef.current,
          }),
        )
      } catch {
        // ignore storage errors
      }
    }

    const tryPlay = () => {
      if (!wantsMusicRef.current || !audio.paused) return
      const result = audio.play()
      if (result && typeof result.then === 'function') {
        result
          .then(() => {
            setPlaying(true)
            saveState()
          })
          .catch(() => {
            setPlaying(false)
          })
      }
    }

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => {
      const next = (trackIndexRef.current + 1) % TRACKS.length
      trackIndexRef.current = next
      setTrackIndex(next)
      audio.src = TRACKS[next]
      audio.load()
      audio.addEventListener(
        'loadeddata',
        () => {
          if (wantsMusicRef.current) {
            audio.play().catch(() => setPlaying(false))
          }
          saveState()
        },
        { once: true },
      )
    }

    const onVisibility = () => {
      if (document.hidden) {
        saveState()
      } else if (wantsMusicRef.current && audio.paused) {
        tryPlay()
      }
    }

    const onFirstGesture = () => {
      if (wantsMusicRef.current) tryPlay()
    }

    audio.addEventListener('loadeddata', onLoaded, { once: true })
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pointerdown', onFirstGesture, { once: true })
    window.addEventListener('keydown', onFirstGesture, { once: true })

    const saveTimer = window.setInterval(saveState, 4000)

    return () => {
      saveState()
      window.clearInterval(saveTimer)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointerdown', onFirstGesture)
      window.removeEventListener('keydown', onFirstGesture)
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setWantsMusic(false)
      wantsMusicRef.current = false
      setPlaying(false)
      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            track: trackIndexRef.current,
            position: audio.currentTime,
            playing: false,
          }),
        )
      } catch {
        // ignore
      }
      return
    }

    setWantsMusic(true)
    wantsMusicRef.current = true
    audio.play()
      .then(() => {
        setPlaying(true)
        try {
          sessionStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              track: trackIndexRef.current,
              position: audio.currentTime,
              playing: true,
            }),
          )
        } catch {
          // ignore
        }
      })
      .catch(() => setPlaying(false))
  }

  return (
    <>
      <audio ref={audioRef} preload="auto" playsInline />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#180c3c]/92 px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_32px_rgba(24,12,60,0.35)] backdrop-blur-sm transition hover:bg-[#fc783c] hover:text-[#180c3c]"
      >
        {playing ? (
          <Pause className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Music2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        )}
        <span>{playing ? 'Pause Music' : 'Play Music'}</span>
      </button>
    </>
  )
}

export default BackgroundMusic
