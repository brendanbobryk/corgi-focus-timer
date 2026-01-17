import { useEffect, useState } from 'react'
import './App.css'

const DEFAULT_FOCUS = 25 * 60
const DEFAULT_BREAK = 5 * 60

function App() {
  const [focusTime, setFocusTime] = useState(DEFAULT_FOCUS)
  const [breakTime, setBreakTime] = useState(DEFAULT_BREAK)
  const [secondsLeft, setSecondsLeft] = useState(focusTime)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState('focus') // focus | break

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          if (mode === 'focus') {
            setMode('break')
            return breakTime
          } else {
            setMode('focus')
            return focusTime
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, mode, focusTime, breakTime])

  const toggleTimer = () => setIsRunning(prev => !prev)

  const resetTimer = () => {
    setIsRunning(false)
    setMode('focus')
    setSecondsLeft(focusTime)
  }

  const handleFocusChange = e => {
    const val = Math.max(1, Number(e.target.value))
    setFocusTime(val * 60)
    if (!isRunning && mode === 'focus') setSecondsLeft(val * 60)
  }

  const handleBreakChange = e => {
    const val = Math.max(1, Number(e.target.value))
    setBreakTime(val * 60)
    if (!isRunning && mode === 'break') setSecondsLeft(val * 60)
  }

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  const totalTime = mode === 'focus' ? focusTime : breakTime
  const progress = 2 * Math.PI * 90 * (1 - secondsLeft / totalTime)

  return (
    <div className="container">
      <h1>🐶 Corgi Focus Timer</h1>

      <div className="settings">
        <div>
          <label>Focus (min): </label>
          <input
            type="number"
            min="1"
            value={Math.floor(focusTime / 60)}
            onChange={handleFocusChange}
          />
        </div>
        <div>
          <label>Break (min): </label>
          <input
            type="number"
            min="1"
            value={Math.floor(breakTime / 60)}
            onChange={handleBreakChange}
          />
        </div>
      </div>

      <div className={`timer-card ${mode}`}>
        <div className="timer-wrapper">
          <svg className="progress-ring" width="200" height="200">
            <circle
              className="progress-ring__circle"
              stroke="#5f7cff"
              strokeWidth="10"
              fill="transparent"
              r="90"
              cx="100"
              cy="100"
              style={{
                strokeDasharray: 2 * Math.PI * 90,
                strokeDashoffset: progress,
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
          : 'Take a break! Corgi nap time 🐶💤'}
      </p>
    </div>
  )
}

export default App
