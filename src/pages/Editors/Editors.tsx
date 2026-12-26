import { useEffect, useRef, useState } from 'react'
import { cartActions, useCart } from '../../services/cart'
import {
  buildLaunchRequest,
  buildReturnUrl,
  parseEditorResult,
  useEditors,
  type EditorInitMessage,
  type EditorInput,
  type EditorReadyMessage,
  type EditorResultMessage,
} from '../../services/editors'
import styles from './Editors.module.scss'

// Mock values for every param any editor might require.
const DEFAULT_INPUT: EditorInput = {
  userId: 'u_1001',
  productId: 'p_42',
  templateId: 't_7',
  sku: 'MUG-11OZ',
  size: 'M',
  width: '1200',
  height: '400',
  locale: 'en-US',
}

type PendingPayload = { targetOrigin: string; payload: EditorInitMessage }

const Editors = () => {
  const { data: editors, isLoading, error: loadError } = useEditors()
  const cart = useCart()
  const [input, setInput] = useState(DEFAULT_INPUT)
  const [error, setError] = useState<string | null>(null)
  // Payloads waiting for the popup's EDITOR_READY handshake, keyed by editorId.
  const pending = useRef(new Map<string, PendingPayload>())

  // postMessage side: handshake (READY -> INIT) and results (RESULT -> cart).
  useEffect(() => {
    if (!editors) return

    const onMessage = (event: MessageEvent<EditorReadyMessage | EditorResultMessage>) => {
      const data = event.data
      if (!data || typeof data !== 'object' || !('editorId' in data)) return
      const config = editors.find((e) => e.id === data.editorId)
      if (!config) return

      // Only trust the origin we launched this editor at.
      const expectedOrigin = new URL(config.launchUrl, window.location.origin).origin
      if (event.origin !== expectedOrigin) return

      if (data.type === 'EDITOR_READY') {
        const job = pending.current.get(config.id)
        if (job) (event.source as Window | null)?.postMessage(job.payload, job.targetOrigin)
      } else if (data.type === 'EDITOR_RESULT') {
        try {
          cartActions.add(parseEditorResult(config, data.params))
          pending.current.delete(config.id)
          setError(null)
        } catch (e) {
          setError((e as Error).message)
        }
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [editors])

  const launch = (editorId: string) => {
    const config = editors?.find((e) => e.id === editorId)
    if (!config) return
    try {
      setError(null)
      const request = buildLaunchRequest(config, input, buildReturnUrl(config.id))
      if (request.method === 'browser_redirect') {
        window.location.assign(request.url)
      } else {
        pending.current.set(config.id, request)
        window.open(request.url, `editor-${config.id}`, 'popup,width=720,height=640')
      }
    } catch (e) {
      setError((e as Error).message)
    }
  }

  return (
    <div className={styles.page}>
      <h2>Editor launcher</h2>
      <p className={styles.hint}>
        Each editor is described by API config. Launch one, finish it in the mock editor, and the
        result lands in the cart.
      </p>

      <details className={styles.inputs}>
        <summary>Launch inputs (mock values)</summary>
        <div className={styles.inputGrid}>
          {Object.keys(input).map((key) => (
            <label key={key}>
              {key}
              <input
                value={input[key]}
                onChange={(e) => setInput({ ...input, [key]: e.target.value })}
              />
            </label>
          ))}
        </div>
      </details>

      {error && <p className={styles.error}>{error}</p>}
      {loadError && <p className={styles.error}>Failed to load editors</p>}
      {isLoading && <p>Loading editors…</p>}

      <div className={styles.grid}>
        {editors?.map((editor) => (
          <div key={editor.id} className={styles.card}>
            <div className={styles.cardTitle}>
              {editor.name} <span className={styles.badge}>{editor.type}</span>
            </div>
            <div className={styles.meta}>{editor.description}</div>
            <div className={styles.meta}>
              launch: <code>{editor.launchMethod}</code> · return: <code>{editor.returnType}</code>
            </div>
            <div className={styles.meta}>
              sends: <code>{editor.requiredParams.join(', ')}</code>
            </div>
            <div className={styles.meta}>
              expects back: <code>{editor.returnParams.join(', ')}</code>
            </div>
            <button onClick={() => launch(editor.id)}>Launch</button>
          </div>
        ))}
      </div>

      <h3>
        Cart ({cart.length}) {cart.length > 0 && <button onClick={cartActions.clear}>Clear</button>}
      </h3>
      {cart.length === 0 && <p className={styles.hint}>Empty. Launch an editor and finish it.</p>}
      <ul className={styles.cart}>
        {cart.map((item) => (
          <li key={item.id}>
            {item.previewUrl && <img src={item.previewUrl} alt="" width={48} height={48} />}
            <div>
              <strong>{item.editorName}</strong> · design <code>{item.designId}</code> · qty{' '}
              {item.quantity}
              {Object.keys(item.extra).length > 0 && (
                <div className={styles.meta}>extra: {JSON.stringify(item.extra)}</div>
              )}
            </div>
            <button onClick={() => cartActions.remove(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Editors
