export type EditorType = 'external' | 'internal'
export type LaunchMethod = 'browser_redirect' | 'post_message'
export type ReturnType = 'return_url' | 'post_message'

/** Cart fields an editor result can be mapped onto. Anything else lands in `extra`. */
export type CartField = 'designId' | 'previewUrl' | 'quantity'

/** One editor, exactly as the (mock) API describes it. Adding an editor = adding one of these. */
export type EditorConfig = {
  id: string
  name: string
  description: string
  type: EditorType
  launchMethod: LaunchMethod
  /** Absolute URL for external editors, app-relative path for internal ones. */
  launchUrl: string
  /** Our param names the editor needs (values come from EditorInput). */
  requiredParams: string[]
  /** Optional: our param name -> the name this editor expects. */
  paramNames?: Record<string, string>
  /** Query-param name that carries our return URL. Defaults to `returnUrl`. */
  returnUrlParam?: string
  returnType: ReturnType
  /** Param names the editor sends back (query params or postMessage `params`). */
  returnParams: string[]
  /** Optional: editor's returned param name -> cart field. Defaults to identity. */
  returnMap?: Record<string, CartField>
}

/** Values we supply when launching, keyed by our param names. */
export type EditorInput = Record<string, string>

export type EditorInitMessage = {
  type: 'EDITOR_INIT'
  editorId: string
  params: Record<string, string>
  returnType: ReturnType
}

export type EditorResultMessage = {
  type: 'EDITOR_RESULT'
  editorId: string
  params: Record<string, string>
}

export type EditorReadyMessage = { type: 'EDITOR_READY'; editorId: string }

export type LaunchRequest =
  | { method: 'browser_redirect'; url: string }
  | {
      method: 'post_message'
      url: string
      targetOrigin: string
      payload: EditorInitMessage
    }
