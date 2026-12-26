export const CHANNEL_NAME = 'tab-demo'

export type BroadcastMessage = { type: 'WORKER_OPENED' } | { type: 'TASK_DONE'; result: string }
