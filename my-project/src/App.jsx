import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* Core Concepts: utility-first classes */}
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        
        {/* Layout + Spacing + Sizing */}
        <div className="bg-blue-500 w-80 p-6 rounded-lg shadow-lg">
          
          {/* Typography */}
          <h1 className="text-white text-2xl font-bold mb-4 text-center">
            Guianne Xandler Birondo
          </h1>

          <p className="text-white text-sm mb-4 text-center">
            Practicing Tailwind CSS
          </p>

          {/* Borders + Backgrounds */}
          <button
            className="w-full bg-white text-blue-500 py-2 rounded border border-blue-500 hover:bg-blue-100"
            onClick={() => setCount(count + 1)}
          >
            Count: {count}
          </button>

          {/* COMMENTED-OUT PRACTICE (VERY IMPORTANT) */}

          {/*
          <div className="bg-red-500 p-4 mt-4">
            Testing background and padding
          </div>
          */}

          {/*
          <div className="flex justify-between mt-4">
            <span className="text-white">Left</span>
            <span className="text-white">Right</span>
          </div>
          */}

          {/*
          <p className="text-yellow-300 text-lg underline">
            Typography experiment
          </p>
          */}

        </div>
      </div>
    </>
  )
}

export default App