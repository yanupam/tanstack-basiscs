import { useEffect, useRef, useState } from 'react'
import styles from './Stopwatch.module.scss'

const formatTime = (ms: number) => {
  const totalCentiseconds = Math.floor(ms / 10)
  const centiseconds = totalCentiseconds % 100
  const totalSeconds = Math.floor(totalCentiseconds / 100)
  const seconds = totalSeconds % 60
  const minutes = Math.floor(totalSeconds / 60)
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`
}

const Stopwatch = () => {
  const [elapsedMs, setElapsedMs] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  const startRef = useRef(0)
  const intervalRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearInterval(intervalRef.current)
  }, [])

  const start = () => {
    if (running) return
    startRef.current = Date.now() - elapsedMs
    intervalRef.current = window.setInterval(() => {
      setElapsedMs(Date.now() - startRef.current)
    }, 10)
    setRunning(true)
  }

  const pause = () => {
    window.clearInterval(intervalRef.current)
    setRunning(false)
  }

  const reset = () => {
    window.clearInterval(intervalRef.current)
    setRunning(false)
    setElapsedMs(0)
    setLaps([])
  }

  const recordLap = () => {
    if (!running) return
    setLaps((prev) => [...prev, elapsedMs])
  }

  return (
    <div className={styles.page}>
      <h2>Stopwatch</h2>
      <div className={styles.clock}>{formatTime(elapsedMs)}</div>

      <div className={styles.controls}>
        {running ? (
          <button className={styles.button} onClick={pause}>
            Pause
          </button>
        ) : (
          <button className={styles.button} onClick={start}>
            {elapsedMs > 0 ? 'Resume' : 'Start'}
          </button>
        )}
        <button className={styles.button} onClick={recordLap} disabled={!running}>
          Lap
        </button>
        <button
          className={`${styles.button} ${styles.buttonSecondary}`}
          onClick={reset}
          disabled={running || elapsedMs === 0}
        >
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <ul className={styles.laps}>
          {laps
            .map((lapTime, index) => ({
              number: index + 1,
              total: lapTime,
              split: lapTime - (laps[index - 1] ?? 0),
            }))
            .reverse()
            .map((lap) => (
              <li key={lap.number} className={styles.lap}>
                <span>Lap {lap.number}</span>
                <span>{formatTime(lap.split)}</span>
                <span>{formatTime(lap.total)}</span>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}

export default Stopwatch
