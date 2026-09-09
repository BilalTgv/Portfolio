import { useEffect } from 'react'

// particles.js is loaded as a classic <script> in index.html (see
// public/vendor/particles.js), NOT imported as an ES module here — the
// library relies on `arguments.callee`, which throws in strict mode, and
// ES modules are always strict. This component just drives the global
// window.particlesJS API once that script has run.

// picked up automatically. import.meta.env.BASE_URL makes this resolve
// correctly both in dev and once deployed under a GitHub Pages subpath.
const CONFIG_PATH = `${import.meta.env.BASE_URL}particlesjs-config.json`

function destroyExisting(id) {
  const instances = window.pJSDom || []
  for (let i = instances.length - 1; i >= 0; i--) {
    const inst = instances[i]
    if (inst?.pJS?.canvas?.el?.parentElement?.id === id) {
      inst.pJS.fn.vendors.destroypJS()
      instances.splice(i, 1)
    }
  }
}

export default function ParticlesBackground({ id = 'particles-js' }) {
  useEffect(() => {
    if (!window.particlesJS) {
      console.warn(
        'particles.js has not loaded yet — check the <script> tag in index.html',
      )
      return undefined
    }

    let cancelled = false

    fetch(CONFIG_PATH)
      .then((res) => res.json())
      .then((config) => {
        if (cancelled) return

        // guard against React StrictMode's dev double-invoke stacking canvases
        destroyExisting(id)

        const reduceMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches

        if (reduceMotion) {
          // keep the stars visible, just freeze drift + mouse interaction
          config = {
            ...config,
            particles: {
              ...config.particles,
              move: { ...config.particles?.move, enable: false },
            },
            interactivity: {
              ...config.interactivity,
              events: {
                ...config.interactivity?.events,
                onhover: { enable: false },
                onclick: { enable: false },
              },
            },
          }
        }

        window.particlesJS(id, config)
      })
      .catch((err) => {
        console.warn('particles.js config failed to load:', err)
      })

    return () => {
      cancelled = true
      destroyExisting(id)
    }
  }, [id])

  return <div id={id} className="particles-bg" aria-hidden="true" />
}
