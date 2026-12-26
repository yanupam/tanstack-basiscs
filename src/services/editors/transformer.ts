import type { CartItemInput } from '../cart'
import type { EditorConfig, EditorInput, LaunchRequest } from './types'

export const RETURN_PATH = '/editors/return'

export const buildReturnUrl = (editorId: string) =>
  `${window.location.origin}${RETURN_PATH}?editorId=${encodeURIComponent(editorId)}`

/** Our input values, renamed to what this editor expects. Throws if a required one is missing. */
const resolveParams = (config: EditorConfig, input: EditorInput) => {
  const params: Record<string, string> = {}
  for (const key of config.requiredParams) {
    const value = input[key]
    if (!value) throw new Error(`${config.name}: missing required param "${key}"`)
    params[config.paramNames?.[key] ?? key] = value
  }
  return params
}

/** Config + our values -> how to launch (a URL to navigate to, or a payload to postMessage). */
export const buildLaunchRequest = (
  config: EditorConfig,
  input: EditorInput,
  returnUrl: string,
): LaunchRequest => {
  const params = resolveParams(config, input)
  const url = new URL(config.launchUrl, window.location.origin)

  if (config.launchMethod === 'browser_redirect') {
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value)
    url.searchParams.set(config.returnUrlParam ?? 'returnUrl', returnUrl)
    return { method: 'browser_redirect', url: url.toString() }
  }

  return {
    method: 'post_message',
    url: url.toString(),
    targetOrigin: url.origin,
    payload: { type: 'EDITOR_INIT', editorId: config.id, params, returnType: config.returnType },
  }
}

/** Editor result (query params or message params) -> cart item. Throws if anything expected is missing. */
export const parseEditorResult = (
  config: EditorConfig,
  raw: Record<string, string | undefined>,
): CartItemInput => {
  const fields: Record<string, string> = {}
  const extra: Record<string, string> = {}

  for (const name of config.returnParams) {
    const value = raw[name]
    if (value === undefined || value === '') {
      throw new Error(`${config.name}: editor did not return "${name}"`)
    }
    const field = config.returnMap?.[name] ?? name
    if (field === 'designId' || field === 'previewUrl' || field === 'quantity')
      fields[field] = value
    else extra[name] = value
  }

  if (!fields.designId) throw new Error(`${config.name}: result has no designId`)

  return {
    editorId: config.id,
    editorName: config.name,
    designId: fields.designId,
    previewUrl: fields.previewUrl ?? '',
    quantity: Math.max(1, Number(fields.quantity) || 1),
    extra,
  }
}
