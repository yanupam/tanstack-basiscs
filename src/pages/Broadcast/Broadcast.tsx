import { useEffect, useRef, useState } from 'react'
import { CHANNEL_NAME, type BroadcastMessage } from './channel'

const Broadcast = () => {
  const [status, setStatus] = useState('Idle - no worker tab open')
  const [results, setResults] = useState<string[]>([])
  const workerRef = useRef<Window | null>(null)

  useEffect(() => {
    // Every tab on the same origin that uses this name shares the channel.
    const channel = new BroadcastChannel(CHANNEL_NAME)

    channel.onmessage = (event: MessageEvent<BroadcastMessage>) => {
      const data = event.data
      if (data.type === 'WORKER_OPENED') {
        setStatus('Worker tab is open and working...')
      } else if (data.type === 'TASK_DONE') {
        setStatus('Worker finished and closed itself')
        setResults((prev) => [...prev, data.result])
      }
    }

    // Close the channel on unmount so it doesn't leak.
    return () => channel.close()
  }, [])

  const openWorker = () => {
    workerRef.current = window.open('/broadcast/worker', '_blank')
    setStatus('Opening worker tab...')
  }

  return (
    <div>
      <h2>BroadcastChannel demo</h2>
      <p>
        <b>Status:</b> {status}
      </p>
      <button onClick={openWorker}>Open worker tab</button>

      <h3>Results received ({results.length})</h3>
      <ul>
        {results.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  )
}

export default Broadcast
