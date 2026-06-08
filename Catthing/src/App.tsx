import { useState } from 'react'
import type { View } from './navigation'
import { NavBar } from './components/NavBar'
import { TimerPage } from './pages/TimerPage'
import { HomePage } from './pages/HomePage'
import { CollectionPage } from './pages/CollectionPage'

export default function App() {
  const [view, setView] = useState<View>('focus')

  return (
    <div className="app">
      <NavBar view={view} onChange={setView} />
      <main className="app__main">
        {view === 'focus' && <TimerPage navigate={setView} />}
        {view === 'home' && <HomePage navigate={setView} />}
        {view === 'collection' && <CollectionPage />}
      </main>
    </div>
  )
}
