import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import volumeIcon from '../assets/icons/volume.png'
import muteIcon from '../assets/icons/mute.png'
import maximizeIcon from '../assets/icons/maximize.png'
import minimizeIcon from '../assets/icons/minimize.png'

function Icon({ src }) {
  return (
    <span
      className="crt__icon"
      aria-hidden="true"
      style={{ WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` }}
    />
  )
}

const SRC = `${import.meta.env.BASE_URL}media/showcase.mp4`
const POSTER = `${import.meta.env.BASE_URL}media/showcase-poster.jpg`

function fmt(sec) {
  if (!Number.isFinite(sec)) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function Showcase() {
  const { t } = useLanguage()
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const trackRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play()
    else v.pause()
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen()
    else frameRef.current?.requestFullscreen?.()
  }

  const seekTo = (clientX) => {
    const v = videoRef.current
    const track = trackRef.current
    if (!v || !track || !duration) return
    const r = track.getBoundingClientRect()
    const ratio = Math.min(Math.max((clientX - r.left) / r.width, 0), 1)
    v.currentTime = ratio * duration
  }

  const onTrackDown = (e) => {
    seekTo(e.clientX)
    const move = (ev) => seekTo(ev.clientX)
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const onKey = (e) => {
    const v = videoRef.current
    if (!v) return
    if (e.key === ' ' || e.key === 'k') {
      e.preventDefault()
      toggle()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      v.currentTime = Math.min(v.currentTime + 5, duration)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      v.currentTime = Math.max(v.currentTime - 5, 0)
    } else if (e.key === 'm') {
      toggleMute()
    } else if (e.key === 'f') {
      toggleFullscreen()
    }
  }

  const pct = duration ? (time / duration) * 100 : 0

  return (
    <section id="showcase">
      <div className="container">
        <p className="eyebrow" id="showcase-heading">
          {t('showcase.command')}
        </p>

        <div
          ref={frameRef}
          className={`crt${playing ? ' crt--playing' : ''}${fullscreen ? ' crt--fs' : ''}`}
          tabIndex={0}
          onKeyDown={onKey}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div className="crt__bar">
            <span className="crt__path">~/media/showcase.mp4</span>
            <span className={`crt__status${playing ? ' crt__status--on' : ''}`}>
              {playing ? '● PLAY' : '■ STOP'}
            </span>
          </div>

          <div className="crt__screen" onClick={toggle}>
            <video
              ref={videoRef}
              className="crt__video"
              src={SRC}
              poster={POSTER}
              preload="metadata"
              playsInline
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback"
              onPlay={() => {
                setPlaying(true)
                setStarted(true)
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onContextMenu={(e) => e.preventDefault()}
            />
            <div className="crt__scanlines" aria-hidden="true" />
            <div className="crt__vignette" aria-hidden="true" />
            {!playing && (
              <div className="crt__overlay">
                <span className="crt__play">
                  ▶ {started ? t('showcase.play') : `./showcase.mp4`}
                  <span className="blink">_</span>
                </span>
              </div>
            )}
          </div>

          <div className="crt__controls">
            <button
              type="button"
              className="crt__btn"
              onClick={toggle}
              aria-label={playing ? t('showcase.pause') : t('showcase.play')}
            >
              [{playing ? '❚❚' : '▶'}]
            </button>

            <span className="crt__time">
              {fmt(time)}
              <span className="dim"> / {fmt(duration)}</span>
            </span>

            <div
              ref={trackRef}
              className="crt__track"
              onPointerDown={onTrackDown}
              role="slider"
              aria-label="seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(time)}
            >
              <div className="crt__fill" style={{ width: `${pct}%` }} />
              <div className="crt__head" style={{ left: `${pct}%` }} />
            </div>

            <button
              type="button"
              className="crt__btn"
              onClick={toggleMute}
              aria-label={muted ? t('showcase.unmute') : t('showcase.mute')}
            >
              <Icon src={muted ? muteIcon : volumeIcon} />
            </button>
            <button
              type="button"
              className="crt__btn"
              onClick={toggleFullscreen}
              aria-label={t('showcase.fullscreen')}
            >
              <Icon src={fullscreen ? minimizeIcon : maximizeIcon} />
            </button>
          </div>
        </div>

        <p className="showcase__desc">{t('showcase.desc')}</p>
      </div>
    </section>
  )
}
