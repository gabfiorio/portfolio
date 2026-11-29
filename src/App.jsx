import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Stack from './components/Stack'
import Journey from './components/Journey'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Motes from './components/Motes'

export default function App() {
  const lenis = useRef(null)

  useEffect(() => {
    // sempre começa no topo para a animação de abertura
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const l = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 })
    lenis.current = l
    let raf
    const loop = (t) => {
      l.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // links âncora internos usam o scroll suave
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || a.getAttribute('href') === '#') return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      l.scrollTo(el, { duration: 1.6 })
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      l.destroy()
    }
  }, [])

  return (
    <>
      <Motes />
      <Nav />
      <main>
        <Hero />
        <About />
        <Stack />
        <Journey />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
