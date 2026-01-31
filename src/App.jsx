import React from 'react'
import BackgroundBlobs from './components/BackgroundBlobs'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import EventsSection from './components/EventsSection'
import ScheduleSection from './components/ScheduleSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white overflow-hidden">
      {/* Animated Background Blobs */}
      <BackgroundBlobs/>
     
      
      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <EventsSection />
        <ScheduleSection />
      </main>
      
      <Footer />
    </div>
  )
}


