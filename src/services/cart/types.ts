export type CartItemInput = {
  editorId: string
  editorName: string
  designId: string
  previewUrl: string
  quantity: number
  /** Returned params that don't map onto a cart field. */
  extra: Record<string, string>
}

export type CartItem = CartItemInput & {
  /** `${editorId}:${designId}`, so re-adding the same design is idempotent. */
  id: string
  addedAt: number
}
