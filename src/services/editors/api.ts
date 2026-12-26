import type { EditorConfig } from './types'

// Mock API response. In production this is what the backend returns; to add an
// editor, add an entry here (no code changes anywhere else).
// Every launchUrl points at our in-app mock editor so the flow is runnable; for
// real external editors it would be e.g. 'https://editor.vendor.com/start'.
const MOCK_EDITORS: EditorConfig[] = [
  {
    id: 'photo-studio',
    name: 'Photo Studio',
    description: 'External photo editor, redirect in and out via URL',
    type: 'external',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/photo-studio',
    requiredParams: ['userId', 'productId', 'templateId'],
    returnType: 'return_url',
    returnParams: ['designId', 'previewUrl', 'quantity'],
  },
  {
    id: 'text-writer',
    name: 'Text Writer',
    description: 'Internal rich-text editor with a minimal contract',
    type: 'internal',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/text-writer',
    requiredParams: ['userId', 'productId'],
    returnType: 'return_url',
    returnParams: ['designId', 'previewUrl'],
  },
  {
    id: 'canvas-design',
    name: 'Canvas Design',
    description: 'External design tool, popup + postMessage both ways',
    type: 'external',
    launchMethod: 'post_message',
    launchUrl: '/mock-editor/canvas-design',
    requiredParams: ['userId', 'productId', 'templateId'],
    returnType: 'post_message',
    returnParams: ['designId', 'previewUrl', 'quantity'],
  },
  {
    id: 'mug-designer',
    name: 'Mug Designer',
    description: 'External; uses its own param names and a custom return-URL key',
    type: 'external',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/mug-designer',
    requiredParams: ['userId', 'sku'],
    paramNames: { userId: 'uid', sku: 'product_sku' },
    returnUrlParam: 'redirect_uri',
    returnType: 'return_url',
    returnParams: ['design_id', 'preview', 'qty'],
    returnMap: { design_id: 'designId', preview: 'previewUrl', qty: 'quantity' },
  },
  {
    id: 'tshirt-builder',
    name: 'T-Shirt Builder',
    description: 'Internal editor driven by postMessage',
    type: 'internal',
    launchMethod: 'post_message',
    launchUrl: '/mock-editor/tshirt-builder',
    requiredParams: ['userId', 'productId', 'size'],
    returnType: 'post_message',
    returnParams: ['designId', 'previewUrl', 'quantity', 'color'],
  },
  {
    id: 'banner-maker',
    name: 'Banner Maker',
    description: 'External; needs print dimensions',
    type: 'external',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/banner-maker',
    requiredParams: ['userId', 'productId', 'width', 'height'],
    returnType: 'return_url',
    returnParams: ['designId', 'previewUrl', 'quantity'],
  },
  {
    id: 'card-creator',
    name: 'Card Creator',
    description: 'Internal greeting-card editor',
    type: 'internal',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/card-creator',
    requiredParams: ['userId', 'templateId', 'locale'],
    returnType: 'return_url',
    returnParams: ['designId', 'previewUrl', 'quantity'],
  },
  {
    id: 'calendar-planner',
    name: 'Calendar Planner',
    description: 'External; postMessage with renamed params',
    type: 'external',
    launchMethod: 'post_message',
    launchUrl: '/mock-editor/calendar-planner',
    requiredParams: ['userId', 'productId'],
    paramNames: { userId: 'customer_id', productId: 'product' },
    returnType: 'post_message',
    returnParams: ['project_id', 'thumbnail', 'copies'],
    returnMap: { project_id: 'designId', thumbnail: 'previewUrl', copies: 'quantity' },
  },
  {
    id: 'photo-book',
    name: 'Photo Book',
    description: 'External; returns extra non-cart fields (pages)',
    type: 'external',
    launchMethod: 'browser_redirect',
    launchUrl: '/mock-editor/photo-book',
    requiredParams: ['userId', 'productId', 'templateId'],
    returnType: 'return_url',
    returnParams: ['designId', 'previewUrl', 'quantity', 'pages'],
  },
  {
    id: 'logo-maker',
    name: 'Logo Maker',
    description: 'Internal; postMessage, no quantity returned',
    type: 'internal',
    launchMethod: 'post_message',
    launchUrl: '/mock-editor/logo-maker',
    requiredParams: ['userId', 'productId'],
    returnType: 'post_message',
    returnParams: ['designId', 'previewUrl'],
  },
]

class EditorApiService {
  // Mock: swap for `this.client.get<EditorConfig[]>('/editors')` (extend BaseApiService) when a backend exists.
  getEditors = async (): Promise<EditorConfig[]> => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return MOCK_EDITORS
  }
}

export const editorApiService = new EditorApiService()
