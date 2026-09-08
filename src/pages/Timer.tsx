import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import styles from './Timer.module.scss'

type Status = 'idle' | 'running' | 'paused' | 'done'

const formatRemaining = (ms: number) => {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${pad(minutes)}:${pad(seconds)}`
}

const clampDigits = (value: string, max: number) => {
  const n = Number(value.replace(/\D/g, ''))
  if (Number.isNaN(n)) return 0
  return Math.min(Math.max(n, 0), max)
}

const Timer = () => {
  const [minutes, setMinutes] = useState(1)
  const [seconds, setSeconds] = useState(0)
  const [remainingMs, setRemainingMs] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const endRef = useRef(0)
  const intervalRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearInterval(intervalRef.current)
  }, [])

  const tick = () => {
    const left = Math.max(0, endRef.current - Date.now())
    setRemainingMs(left)
    if (left === 0) {
      window.clearInterval(intervalRef.current)
      setStatus('done')
    }
  }

  const start = () => {
    const base = status === 'paused' ? remainingMs : minutes * 60_000 + seconds * 1000
    if (base <= 0) return

    endRef.current = Date.now() + base
    setRemainingMs(base)
    setStatus('running')
    intervalRef.current = window.setInterval(tick, 200)
  }

  const pause = () => {
    window.clearInterval(intervalRef.current)
    setRemainingMs(Math.max(0, endRef.current - Date.now()))
    setStatus('paused')
  }

  const reset = () => {
    window.clearInterval(intervalRef.current)
    setStatus('idle')
    setRemainingMs(0)
  }

  const isEditable = status === 'idle'
  const displayMs = isEditable ? minutes * 60_000 + seconds * 1000 : remainingMs

  const handleMinutesChange = (e: ChangeEvent<HTMLInputElement>) =>
    setMinutes(clampDigits(e.target.value, 99))
  const handleSecondsChange = (e: ChangeEvent<HTMLInputElement>) =>
    setSeconds(clampDigits(e.target.value, 59))

  return (
    <div className={styles.page}>
      <h2>Timer</h2>

      <div className={styles.inputs}>
        <div>
          <input
            className={styles.numberInput}
            type="text"
            inputMode="numeric"
            value={minutes}
            onChange={handleMinutesChange}
            disabled={!isEditable}
            aria-label="Minutes"
          />
          <div className={styles.label}>min</div>
        </div>
        <div>
          <input
            className={styles.numberInput}
            type="text"
            inputMode="numeric"
            value={seconds}
            onChange={handleSecondsChange}
            disabled={!isEditable}
            aria-label="Seconds"
          />
          <div className={styles.label}>sec</div>
        </div>
      </div>

      <div className={`${styles.clock} ${status === 'done' ? styles.clockDone : ''}`}>
        {formatRemaining(displayMs)}
      </div>

      <div className={styles.controls}>
        {status === 'running' ? (
          <button className={styles.button} onClick={pause}>
            Pause
          </button>
        ) : (
          <button className={styles.button} onClick={start} disabled={displayMs <= 0}>
            {status === 'paused' ? 'Resume' : 'Start'}
          </button>
        )}
        <button
          className={`${styles.button} ${styles.buttonSecondary}`}
          onClick={reset}
          disabled={status === 'idle'}
        >
          Reset
        </button>
      </div>

      {status === 'done' && <p className={styles.message}>Time's up!</p>}
    </div>
  )
}

export default Timer
