export type Janela = { kind: string; percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    'limite-de-uso': { janelas: Janela[] }
  }
}
