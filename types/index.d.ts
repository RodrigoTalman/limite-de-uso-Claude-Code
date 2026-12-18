export type Limites = { cincoHoras: number | null; semana: number | null }

declare module 'claude-code' {
  interface PluginState {
    'limite-de-uso': { limites: Limites }
  }
}
