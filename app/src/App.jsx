import { useCallback, useEffect, useState } from 'react'
import { ToastProvider } from './components/ui.jsx'
import Home from './screens/Home.jsx'
import BookFinder from './screens/BookFinder.jsx'
import School from './screens/School.jsx'

const ROUTES = ['home', 'parent', 'school']
const readRoute = () => {
  const name = window.location.hash.replace(/^#\/?/, '')
  return ROUTES.includes(name) ? name : 'home'
}

export default function App() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((name) => {
    window.location.hash = name === 'home' ? '/' : `/${name}`
  }, [])

  return (
    <ToastProvider>
      <div className="relative mx-auto min-h-dvh w-full max-w-[420px] bg-paper sm:border-x sm:border-line">
        {route === 'parent' && <BookFinder go={go} />}
        {route === 'school' && <School go={go} />}
        {route === 'home' && <Home go={go} />}
      </div>
    </ToastProvider>
  )
}
