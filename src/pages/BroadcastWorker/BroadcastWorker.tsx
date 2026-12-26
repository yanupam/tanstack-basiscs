import { useEffect, useRef } from 'react'
import { CHANNEL_NAME, type BroadcastMessage } from '../Broadcast/channel'

const BroadcastWorker = () => {
  const channelRef = useRef<BroadcastChannel | null>(null)

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = channel
    const message: BroadcastMessage = { type: 'WORKER_OPENED' }
    channel.postMessage(message)
    return () => channel.close()
  }, [])

  const finish = () => {
    const message: BroadcastMessage = {
      type: 'TASK_DONE',
      result: `Task completed at ${new Date().toLocaleTimeString()}`,
    }
    channelRef.current?.postMessage(message)
    // Only works because this tab was opened via window.open from the main tab.
    window.close()
  }

  return (
    <div>
      <h2>Worker tab</h2>
      <p>Pretend you are doing some work here...</p>
      <button onClick={finish}>Complete task &amp; close this tab</button>
    </div>
  )
}

export default BroadcastWorker
