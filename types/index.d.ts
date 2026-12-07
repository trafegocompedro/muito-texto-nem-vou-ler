export type Config = {
  ligado: boolean
  cor: string
  emoji: string
  limite: number
  bullets: number
  caverna: boolean
}

declare module 'claude-code' {
  interface PluginState {
    'muito-texto-nem-vou-ler': {
      config: Shaped<Config>
      regrasNaConversa: boolean
    }
  }
}
