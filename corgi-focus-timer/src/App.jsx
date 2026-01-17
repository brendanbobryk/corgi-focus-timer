import { useEffect, useState } from 'react'
import './App.css'

const FOCUS_TIME = 25 * 60
const BREAK_TIME = 5 * 60

function App() {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState('focus') // focus | break

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          if (mode === 'focus') {
            setMode('break')
            return BREAK_TIME
          } else {
            setMode('focus')
            return FOCUS_TIME
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, mode])

  const toggleTimer = () => setIsRunning(prev => !prev)
  const resetTimer = () => {
    setIsRunning(false)
    setMode('focus')
    setSecondsLeft(FOCUS_TIME)
  }

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  const totalTime = mode === 'focus' ? FOCUS_TIME : BREAK_TIME
  const progress = 2 * Math.PI * 72 * (1 - secondsLeft / totalTime)

  return (
    <div className="container">
      <h1>🐕 Corgi Focus Timer</h1>

      <div className={`timer-card ${mode}`}>
        <div className="timer-wrapper">
          <svg className="progress-ring" width="160" height="160">
            <circle
              className="progress-ring__circle"
              stroke="#5f7cff"
              strokeWidth="8"
              fill="transparent"
              r="72"
              cx="80"
              cy="80"
              style={{
                strokeDasharray: 2 * Math.PI * 72,
                strokeDashoffset: 2 * Math.PI * 72 * (1 - secondsLeft / totalTime),
                transition: 'stroke-dashoffset 1s linear',
              }}
            />
          </svg>

          <div className="time">
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
        </div>

        <p className="mode">
          {mode === 'focus' ? 'Focus Time' : 'Break Time'}
        </p>

        <div className="controls">
          <button onClick={toggleTimer}>
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button onClick={resetTimer} className="secondary">
            Reset
          </button>
        </div>

        <p className="mascot">{mode === 'focus' ? '🐕💨' : '🐕😴'}</p>
      </div>

      <p className="hint">
        {mode === 'focus'
          ? 'Stay focused! Your corgi is watching 🐶'
          : 'Take a break! Corgi nap time 😴'}
      </p>
    </div>
  )
}

export default App
