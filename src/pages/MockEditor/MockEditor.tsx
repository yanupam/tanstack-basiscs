import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import {
  useEditors,
  type EditorInitMessage,
  type EditorResultMessage,
} from '../../services/editors'

// Stand-in for a third-party editor. It only uses what a real editor would know:
// the launch params (query string or INIT message) and where/how to return.
const MockEditor = () => {
  const { editorId = '' } = useParams()
  const [query] = useSearchParams()
  const { data: editors } = useEditors()
  const config = editors?.find((e) => e.id === editorId)
  const [init, setInit] = useState<EditorInitMessage | null>(null)
  const [quantity, setQuantity] = useState('1')

  // post_message launch: tell the opener we're ready, then wait for INIT.
  useEffect(() => {
    if (config?.launchMethod !== 'post_message' || !window.opener) return
    const onMessage = (event: MessageEvent<EditorInitMessage>) => {
      if (event.origin === window.location.origin && event.data?.type === 'EDITOR_INIT')
        setInit(event.data)
    }
    window.addEventListener('message', onMessage)
    window.opener.postMessage({ type: 'EDITOR_READY', editorId }, window.location.origin)
    return () => window.removeEventListener('message', onMessage)
  }, [config?.launchMethod, editorId])

  if (!config) return <p style={{ padding: '2rem' }}>Loading editor…</p>

  const isRedirect = config.launchMethod === 'browser_redirect'
  const returnUrlParam = config.returnUrlParam ?? 'returnUrl'
  const receivedParams = isRedirect
    ? Object.fromEntries([...query].filter(([k]) => k !== returnUrlParam))
    : (init?.params ?? null)

  const finish = () => {
    // Fabricate a result using the param names this editor is documented to return.
    const seed = crypto.randomUUID().slice(0, 6)
    const result: Record<string, string> = {}
    for (const name of config.returnParams) {
      const field = config.returnMap?.[name] ?? name
      if (field === 'designId') result[name] = `d_${seed}`
      else if (field === 'previewUrl') result[name] = `https://picsum.photos/seed/${seed}/96`
      else if (field === 'quantity') result[name] = quantity
      else result[name] = `mock-${name}`
    }

    if (config.returnType === 'return_url') {
      const returnUrl = query.get(returnUrlParam)
      if (!returnUrl) return alert(`No ${returnUrlParam} was provided`)
      const url = new URL(returnUrl)
      for (const [k, v] of Object.entries(result)) url.searchParams.set(k, v)
      window.location.assign(url.toString())
    } else {
      const message: EditorResultMessage = { type: 'EDITOR_RESULT', editorId, params: result }
      window.opener?.postMessage(message, window.location.origin)
      window.close()
    }
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 560, margin: '0 auto' }}>
      <h2>Mock editor: {config.name}</h2>
      <p>
        {config.type} · launched via <code>{config.launchMethod}</code> · returns via{' '}
        <code>{config.returnType}</code>
      </p>
      <h4>Received from website</h4>
      <pre>
        {receivedParams
          ? JSON.stringify(receivedParams, null, 2)
          : 'Waiting for EDITOR_INIT message…'}
      </pre>
      {config.returnParams.some((p) => (config.returnMap?.[p] ?? p) === 'quantity') && (
        <label>
          Quantity{' '}
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>
      )}
      <p>
        <button onClick={finish} disabled={!receivedParams}>
          Finish &amp; return
        </button>
      </p>
    </div>
  )
}

export default MockEditor
