import { useEffect, useRef, useState } from 'react'

// Sets `inView` true once the element enters the viewport, then stops observing.
export default function useInView({ rootMargin = '0px 0px -15% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (inView || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [inView, rootMargin])

  return [ref, inView]
}
