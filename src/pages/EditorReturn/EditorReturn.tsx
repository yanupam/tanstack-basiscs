import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { cartActions, type CartItemInput } from '../../services/cart'
import { parseEditorResult, useEditors } from '../../services/editors'

// Landing page for editors that return via URL (returnType: 'return_url').
const EditorReturn = () => {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { data: editors, error: loadError } = useEditors()

  // Parsing is pure, so derive the item (or error) during render.
  let item: CartItemInput | null = null
  let error: string | null = loadError ? 'failed to load editors' : null
  if (editors && !error) {
    const config = editors.find((e) => e.id === params.get('editorId'))
    try {
      if (!config) throw new Error('Unknown editor in return URL')
      item = parseEditorResult(config, Object.fromEntries(params))
    } catch (e) {
      error = (e as Error).message
    }
  }

  useEffect(() => {
    if (!item) return
    // cartActions.add is idempotent per editor+design, so StrictMode's double run is harmless.
    cartActions.add(item)
    navigate('/editors', { replace: true })
  }, [item, navigate])

  if (error) return <p style={{ padding: '2rem' }}>Could not process editor result: {error}</p>
  return <p style={{ padding: '2rem' }}>Saving your design to the cart…</p>
}

export default EditorReturn
