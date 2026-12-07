// Regras puras do mod: configuração, comandos /tldr, gatilho, leitura do bloco e cores.
// Nada aqui fala com o Claude Code; register.tsx liga isto aos eventos.

import type { Config } from '../types'

export const CABECALHO = 'Nem li e nem lerei:'
export const RODAPE = 'desenvolvido por pedro@trafegocompedro.com.br'

// Espelho de config/padrao.json, usado se o arquivo não puder ser lido.
export const PADRAO: Config = {
  ligado: true,
  cor: 'neutra',
  emoji: 'auto',
  limite: 300,
  bullets: 3,
  caverna: false,
}

export const LIMITES = {
  limite: { min: 100, max: 1500 },
  bullets: { min: 1, max: 10 },
}

// ---------- configuração ----------

/** Junta o que veio de um arquivo ou do armazenamento com o padrão, descartando o que for inválido. */
export function normalizar(bruto: unknown, base: Config = PADRAO): Config {
  const v = (bruto && typeof bruto === 'object' ? bruto : {}) as Record<string, unknown>
  const inteiro = (x: unknown, faixa: { min: number; max: number }, padrao: number) =>
    typeof x === 'number' && Number.isInteger(x) && x >= faixa.min && x <= faixa.max ? x : padrao

  return {
    ligado: typeof v.ligado === 'boolean' ? v.ligado : base.ligado,
    cor: typeof v.cor === 'string' && corValida(v.cor) ? v.cor : base.cor,
    emoji: typeof v.emoji === 'string' && v.emoji.trim() ? v.emoji.trim() : base.emoji,
    limite: inteiro(v.limite, LIMITES.limite, base.limite),
    bullets: inteiro(v.bullets, LIMITES.bullets, base.bullets),
    caverna: typeof v.caverna === 'boolean' ? v.caverna : base.caverna,
  }
}

/** A configuração em uma linha, para a pessoa. */
export function status(c: Config): string {
  return [
    c.ligado ? 'ligado' : 'desligado',
    `cor ${c.cor}`,
    `emoji ${c.emoji}`,
    `limite ${c.limite}`,
    `${c.bullets} ${c.bullets === 1 ? 'bullet' : 'bullets'}`,
    `caverna ${c.caverna ? 'on' : 'off'}`,
  ].join(' · ')
}

/** A configuração em uma linha, para o modelo (a cor fica com o mod, não com o modelo). */
export function paraModelo(c: Config): string {
  if (!c.ligado) {
    return 'bloco desligado: não feche as respostas com ele' + (c.caverna ? '; modo caverna ligado' : '; modo caverna desligado')
  }

  return [
    'bloco ligado',
    c.emoji === 'auto' ? 'emoji automático' : `emoji fixo ${c.emoji}`,
    `limite de ${c.limite} caracteres`,
    `até ${c.bullets} ${c.bullets === 1 ? 'bullet' : 'bullets'}`,
    `modo caverna ${c.caverna ? 'ligado' : 'desligado'}`,
  ].join('; ')
}

// ---------- comandos /tldr ----------

export type Resposta = {
  /** Configuração depois do comando. */
  config: Config
  /** O que a pessoa vê. */
  texto: string
  /** True quando a configuração mudou e o modelo precisa saber. */
  mudou: boolean
  /** True em /tldr reset (apaga o que estava salvo). */
  reset?: true
}

const AJUDA = [
  'Comandos do /tldr:',
  '/tldr on | off · /tldr cor azul | #FFF4E5 · /tldr emoji 🧠 | auto',
  '/tldr limite 300 · /tldr bullets 3 · /tldr caverna on | off · /tldr status · /tldr reset',
].join('\n')

const LIGA = new Set(['on', 'ligar', 'liga', 'ligado', 'sim'])
const DESLIGA = new Set(['off', 'desligar', 'desliga', 'desligado', 'nao', 'não'])

export function comando(args: string, atual: Config, padrao: Config = PADRAO): Resposta {
  const partes = args.trim().split(/\s+/).filter(Boolean)
  const nome = (partes[0] ?? 'status').toLowerCase()
  const valor = partes.slice(1).join(' ')
  const mantem = (texto: string): Resposta => ({ config: atual, texto, mudou: false })
  const muda = (config: Config, texto: string): Resposta => ({ config, texto: `${texto}\n${status(config)}`, mudou: true })

  if (nome === 'status') return mantem(status(atual))
  if (nome === 'ajuda' || nome === 'help') return mantem(AJUDA)
  if (LIGA.has(nome)) return muda({ ...atual, ligado: true }, 'Bloco ligado.')
  if (DESLIGA.has(nome)) return muda({ ...atual, ligado: false }, 'Bloco desligado.')
  if (nome === 'reset') return { ...muda({ ...padrao }, 'Configuração de volta ao padrão.'), reset: true }

  if (nome === 'cor') {
    if (!valor) return mantem(`Diga a cor: /tldr cor azul ou /tldr cor #FFF4E5. Nomes: ${NOMES.join(', ')}.`)
    if (!corValida(valor)) return mantem(`Não conheço a cor "${valor}". Use um nome (${NOMES.join(', ')}) ou um hex como #FFF4E5.`)
    return muda({ ...atual, cor: valor.toLowerCase() }, `Cor de fundo: ${valor.toLowerCase()}.`)
  }

  if (nome === 'emoji') {
    if (!valor) return mantem('Diga o emoji: /tldr emoji 🧠, ou /tldr emoji auto para o automático.')
    if (valor.toLowerCase() === 'auto') return muda({ ...atual, emoji: 'auto' }, 'Emoji automático.')
    if ([...valor].length > 8) return mantem('Use um emoji só: /tldr emoji 🧠.')
    return muda({ ...atual, emoji: valor }, `Emoji fixo: ${valor}.`)
  }

  if (nome === 'limite' || nome === 'bullets') {
    const n = Number(valor)
    const faixa = LIMITES[nome]
    if (!Number.isInteger(n) || n < faixa.min || n > faixa.max) {
      return mantem(`Use um número inteiro de ${faixa.min} a ${faixa.max}: /tldr ${nome} ${nome === 'limite' ? 300 : 3}.`)
    }
    return muda({ ...atual, [nome]: n }, nome === 'limite' ? `Limite: ${n} caracteres.` : `Máximo de ${n} ${n === 1 ? 'bullet' : 'bullets'}.`)
  }

  if (nome === 'caverna') {
    const v = valor.toLowerCase()
    if (LIGA.has(v)) return muda({ ...atual, caverna: true }, 'Modo homem das cavernas ligado.')
    if (DESLIGA.has(v)) return muda({ ...atual, caverna: false }, 'Modo homem das cavernas desligado.')
    return mantem('Use /tldr caverna on ou /tldr caverna off.')
  }

  return mantem(`Não conheço "/tldr ${args.trim()}".\n${AJUDA}`)
}

// ---------- gatilho ----------

export const GATILHO = { paragrafos: 3, caracteres: 560 }

/** True quando o texto NÃO pede o bloco: até 3 parágrafos e menos de 560 caracteres. */
export function abaixoDoGatilho(texto: string): boolean {
  const limpo = texto.trim()
  const paragrafos = limpo ? limpo.split(/\n\s*\n/).filter(p => p.trim()).length : 0

  return paragrafos <= GATILHO.paragrafos && limpo.length < GATILHO.caracteres
}

// ---------- leitura do bloco na resposta ----------

export type Bloco = {
  /** A resposta sem o bloco. */
  corpo: string
  /** O emoji que o modelo escreveu no cabeçalho (vazio se nenhum). */
  emoji: string
  /** Linhas de ação (decisão ou alerta), antes dos bullets. */
  acao: string[]
  bullets: string[]
}

// Aceita o nome novo e o antigo (até a versão 1.1.0), para blocos de conversas antigas.
const MARCA = /^\s*>\s*(.*?)\**\s*(?:Nem li e nem lerei|Muito texto, nem vou ler):?\s*\**\s*$/i

/** Acha o último bloco "Nem li e nem lerei:" da resposta e o separa do corpo. */
export function separar(texto: string): Bloco | null {
  const linhas = texto.split('\n')
  let inicio = -1
  for (let i = linhas.length - 1; i >= 0; i--) {
    if (MARCA.test(linhas[i]!)) {
      inicio = i
      break
    }
  }
  if (inicio < 0) return null

  const emoji = (MARCA.exec(linhas[inicio]!)?.[1] ?? '').replace(/\*/g, '').trim()
  const acao: string[] = []
  const bullets: string[] = []

  for (const bruta of linhas.slice(inicio + 1)) {
    const linha = bruta.replace(/^\s*>\s?/, '').trim()
    if (!linha || linha === '>' || /<\/?sub>/i.test(linha) || linha.includes('desenvolvido por')) continue
    const item = /^(?:[-*•]|\d+[.)])\s+(.*)$/.exec(linha)
    if (item) bullets.push(limparMarkdown(item[1]!))
    else if (bullets.length === 0) acao.push(limparMarkdown(linha))
    else bullets[bullets.length - 1] += ` ${limparMarkdown(linha)}`
  }

  const corpo = linhas
    .slice(0, inicio)
    .join('\n')
    .replace(/\n\s*(?:---|\*\*\*|___)\s*$/, '')
    .trimEnd()

  return { corpo, emoji, acao, bullets }
}

/** Tira a marcação de ênfase e código em linha, que o cartão desenha como texto simples. */
export function limparMarkdown(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/(^|\s)\*(\S.*?)\*(?=\s|$|[.,;:!?])/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .trim()
}

// ---------- cores ----------

const PALETA: Record<string, string> = {
  neutra: '#8a8f98',
  cinza: '#8a8f98',
  azul: '#3b82f6',
  verde: '#22a55a',
  amarelo: '#e0b000',
  laranja: '#f08c28',
  vermelho: '#e5484d',
  roxo: '#8e5bd9',
  rosa: '#e0569b',
}

const APELIDOS: Record<string, string> = {
  neutral: 'neutra',
  neutro: 'neutra',
  gray: 'cinza',
  grey: 'cinza',
  blue: 'azul',
  green: 'verde',
  yellow: 'amarelo',
  orange: 'laranja',
  red: 'vermelho',
  purple: 'roxo',
  pink: 'rosa',
}

export const NOMES = Object.keys(PALETA)

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i

export function corValida(cor: string): boolean {
  const c = cor.trim().toLowerCase()
  return c in PALETA || c in APELIDOS || HEX.test(c)
}

export type Pintura = {
  /** Fundo do cartão; ausente no terminal quando a cor é translúcida. */
  fundo?: string
  borda: string
  /** Cor do texto; ausente = a do tema (claro ou escuro). */
  texto?: string
  /** Cor do rodapé; ausente = texto apagado do tema. */
  suave?: string
}

function expandir(hex: string): string {
  const h = hex.slice(1)
  return h.length === 3 ? `#${[...h].map(x => x + x).join('')}` : `#${h}`
}

function luminancia(hex6: string): number {
  const canal = (i: number) => {
    const v = parseInt(hex6.slice(1 + i * 2, 3 + i * 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * canal(0) + 0.7152 * canal(1) + 0.0722 * canal(2)
}

/**
 * Como pintar o cartão nos dois temas.
 * Nome de cor: tinta translúcida sobre o fundo do app, texto na cor do tema (legível no claro e no escuro).
 * Hex opaco: fundo fixo, texto preto ou branco pelo contraste, nunca a cor do tema sobre fundo fixo.
 */
export function pintura(cor: string, superficie: string): Pintura {
  const c = cor.trim().toLowerCase()
  const nome = APELIDOS[c] ?? c
  const base = PALETA[nome]

  if (base) {
    return superficie === 'terminal' ? { borda: base } : { fundo: `${base}24`, borda: `${base}80` }
  }

  if (HEX.test(c)) {
    const cheio = expandir(c)
    if (cheio.length === 9) {
      const opaco = cheio.slice(0, 7)
      return superficie === 'terminal' ? { borda: opaco } : { fundo: cheio, borda: opaco }
    }
    const claro = luminancia(cheio) > 0.4
    return {
      fundo: cheio,
      borda: cheio,
      texto: claro ? '#1d1d1f' : '#f5f5f7',
      suave: claro ? '#56565c' : '#c7c7cc',
    }
  }

  return pintura(PADRAO.cor, superficie)
}

// ---------- texto que vai para o modelo ----------

/** Tira o cabeçalho YAML da SKILL.md: o mod manda só as regras. */
export function semCabecalhoYaml(md: string): string {
  return md.replace(/^---\n[\s\S]*?\n---\n/, '').trim()
}

export function secao(regras: string, c: Config): string {
  return [
    regras,
    '## Configuração atual (mod instalado)',
    `${paraModelo(c)}.`,
    'O mod atende os comandos /tldr e desenha o bloco com fundo colorido. Se uma nota do mod mudar a configuração, vale a mais recente.',
  ].join('\n\n')
}

export function nota(c: Config, regras?: string): string {
  const linha = `[Mod "Nem li e nem lerei:"] Configuração nova, vale da próxima resposta em diante: ${paraModelo(c)}.`
  return regras ? `${linha}\n\n${regras}` : linha
}
