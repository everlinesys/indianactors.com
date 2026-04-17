import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 font-sans">
      <div className="relative w-full max-w-4xl text-center">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10">
          <h2 className="text-blue-500 font-medium tracking-[0.3em] uppercase text-sm mb-6">
            Coming Soon
          </h2>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-8">
            IndianActors<span className="text-blue-500">.</span>Com
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-light">
            Step into the world of Indian cinema. We are building the ultimate 
            destination for talent, stories, and the stars that bring them to life.
          </p>

          <div className="mt-12">
            <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300">
              Get Notified
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-[-10vh] left-0 right-0 text-gray-600 text-xs tracking-widest uppercase">
          &copy; {new Date().getFullYear()} IndianActors.Com
        </div>
      </div>
    </div>
  )
}

export default App