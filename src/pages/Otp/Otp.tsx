import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, ClipboardEvent, KeyboardEvent } from 'react'
import styles from './Otp.module.scss'

const OTP_LENGTH = 6
const RESEND_SECONDS = 30
const MOCK_CODE = '123456' // stand-in for a code an API would send

type Status = 'idle' | 'verifying' | 'success' | 'error'

const Otp = () => {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const [status, setStatus] = useState<Status>('idle')
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS)
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  useEffect(() => {
    inputsRef.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (secondsLeft === 0) return
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(timer)
  }, [secondsLeft])

  const focusInput = (index: number) => {
    inputsRef.current[index]?.focus()
    inputsRef.current[index]?.select()
  }

  const setDigitAt = (index: number, value: string) => {
    setDigits((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  const handleChange = (index: number) => (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    if (!value) {
      setDigitAt(index, '')
      return
    }

    // if the user typed/autofilled multiple digits at once, spread them forward
    const chars = value.split('')
    chars.forEach((char, offset) => {
      const targetIndex = index + offset
      if (targetIndex < OTP_LENGTH) setDigitAt(targetIndex, char)
    })

    const nextIndex = Math.min(index + chars.length, OTP_LENGTH - 1)
    focusInput(nextIndex)

    if (status !== 'idle') setStatus('idle')
  }

  const handleKeyDown = (index: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        setDigitAt(index, '')
        return
      }
      if (index > 0) {
        setDigitAt(index - 1, '')
        focusInput(index - 1)
      }
      return
    }

    if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault()
      focusInput(index - 1)
    }

    if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      e.preventDefault()
      focusInput(index + 1)
    }
  }

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return

    const next = Array(OTP_LENGTH).fill('')
    pasted.split('').forEach((char, i) => (next[i] = char))
    setDigits(next)
    focusInput(Math.min(pasted.length, OTP_LENGTH - 1))
    setStatus('idle')
  }

  const code = digits.join('')
  const isComplete = code.length === OTP_LENGTH

  const handleVerify = async () => {
    if (!isComplete) return
    setStatus('verifying')

    // simulated network round-trip
    await new Promise((resolve) => setTimeout(resolve, 800))

    setStatus(code === MOCK_CODE ? 'success' : 'error')
  }

  const handleResend = () => {
    setSecondsLeft(RESEND_SECONDS)
    setDigits(Array(OTP_LENGTH).fill(''))
    setStatus('idle')
    focusInput(0)
  }

  return (
    <div className={styles.otpPage}>
      <h2>Verify your number</h2>
      <p className={styles.otpHint}>
        Enter the {OTP_LENGTH}-digit code we sent you. (Hint: it's {MOCK_CODE})
      </p>

      <div className={styles.otpInputs} onPaste={handlePaste}>
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digit}
            onChange={handleChange(index)}
            onKeyDown={handleKeyDown(index)}
            className={`${styles.otpInput} ${status === 'error' ? styles.otpInputError : ''}`}
            aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
          />
        ))}
      </div>

      {status === 'error' && (
        <p className={`${styles.otpMessage} ${styles.otpMessageError}`}>
          Incorrect code. Try again.
        </p>
      )}
      {status === 'success' && (
        <p className={`${styles.otpMessage} ${styles.otpMessageSuccess}`}>Verified successfully!</p>
      )}

      <button
        className={styles.otpSubmit}
        disabled={!isComplete || status === 'verifying'}
        onClick={handleVerify}
      >
        {status === 'verifying' ? 'Verifying...' : 'Verify'}
      </button>

      <div className={styles.otpResend}>
        {secondsLeft > 0 ? (
          <span>Resend code in {secondsLeft}s</span>
        ) : (
          <button className={styles.otpResendBtn} onClick={handleResend}>
            Resend code
          </button>
        )}
      </div>
    </div>
  )
}

export default Otp
