'use client'

import { useState } from 'react'
import Navigation from './components/Navigation'
import MemeCreator from './components/MemeCreator'
import MemeGallery from './components/MemeGallery'

export default function Home() {
  const [currentView, setCurrentView] = useState('create')

  return (
    <div className="app">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      
      {currentView === 'create' ? (
        <MemeCreator />
      ) : (
        <MemeGallery />
      )}
    </div>
  )
}

