import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Config } from '../types'
import {
  CABECALHO,
  PADRAO,
  RODAPE,
  abaixoDoGatilho,
  comando,
  nota,
  normalizar,
  pintura,
  secao,
  semCabecalhoYaml,
  separar,
} from './regras'

const MOD = 'muito-texto-nem-vou-ler'
const CHAVE = 'config'

// Valores que o desenho lê. Mudar a etiqueta `shape` quando os campos de Config mudarem.
const config = atom({ plugin: 'muito-texto-nem-vou-ler', key: 'config' } as const, PADRAO, {
  shape: 'config-1',
})
const regrasNaConversa = atom({ plugin: 'muito-texto-nem-vou-ler', key: 'regrasNaConversa' } as const, false)

async function lerArquivo($: EngineInterface, caminho: string): Promise<string> {
  try {
    return await $.fs.read(`${$.plugin.root}/${caminho}`)
  } catch {
    return ''
  }
}

async function salvar($: EngineInterface, nova: Config, reset?: true) {
  if (reset) await $.store.delete(CHAVE)
  else await $.store.set(CHAVE, nova)
  await update($, config, () => nova)
}

export const register: Register = on => {
  // Lidos uma vez por sessão (e de novo a cada recarga do mod).
  let padrao: Config = PADRAO
  let regras = ''

  on('session.start', async ($, e, next) => {
    const arquivo = await lerArquivo($, 'config/padrao.json')
    try {
      padrao = arquivo ? normalizar(JSON.parse(arquivo)) : PADRAO
    } catch {
      padrao = PADRAO
    }
    regras = semCabecalhoYaml(await lerArquivo($, 'skill/muito-texto-nem-vou-ler/SKILL.md'))

    const salva = await $.store.get(CHAVE)
    await update($, config, () => normalizar(salva, padrao))

    await $.command.register({
      name: 'tldr',
      description: 'Nem li e nem lerei: liga, desliga e ajusta o bloco de resumo',
      argumentHint: 'on | off | status | cor azul | emoji 🧠 | limite 300 | bullets 3 | caverna on | reset',
    })

    return next(e)
  })

  // As regras entram no prompt do sistema só com o bloco ligado: desligado, custo zero.
  on('prompt.compose', async ($, e, next) => {
    const composto = await next(e)
    const c = await read($, config)
    if (!c.ligado || !regras) return composto

    await update($, regrasNaConversa, () => true)

    return {
      sections: [...composto.sections, { id: `${MOD}:regras`, text: secao(regras, c), scope: 'session' as const }],
    }
  })

  // /tldr: o mod resolve sozinho, sem gastar uma resposta do modelo.
  on('command.run', { command: 'tldr' }, async ($, e) => {
    const atual = await read($, config)
    const r = comando(e.args, atual, padrao)
    if (!r.mudou) return { text: r.texto, isTextDisplayOnly: true as const }

    await salvar($, r.config, r.reset)

    // Ligado no meio de uma conversa que começou com o bloco desligado: as regras vão junto na nota.
    const jaTem = await read($, regrasNaConversa)
    const levaRegras = r.config.ligado && !jaTem && regras ? regras : undefined
    if (levaRegras) await update($, regrasNaConversa, () => true)

    return { text: r.texto, isTextDisplayOnly: true as const, context: [nota(r.config, levaRegras)] }
  })

  // Desenha o bloco como cartão colorido no app e no terminal, com espaço entre cada parte (nada colado).
  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const texto = e.props.text
    // Sem o cabeçalho, nada a fazer: custo zero nas respostas curtas.
    if (e.props.isSummary || !/Nem li e nem lerei|Muito texto, nem vou ler/i.test(texto)) return next(e)

    const bloco = separar(texto)
    if (!bloco) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const corpo = bloco.corpo ? await next({ ...e, props: { ...e.props, text: bloco.corpo } }) : null

    // Resposta curta que veio com bloco por engano: mostra só a resposta.
    if (e.props.isFirstOfReply && abaixoDoGatilho(bloco.corpo)) return corpo ?? <Box />

    const c = await read($, config)
    const p = pintura(c.cor, e.surface)
    const emoji = c.emoji !== 'auto' ? c.emoji : bloco.emoji || '💡'
    const bullets = bloco.bullets.slice(0, c.bullets)

    return (
      <Box flexDirection="column">
        {corpo}
        <Box
          flexDirection="column"
          gap="md"
          marginTop={corpo ? 'md' : 0}
          paddingX={2}
          paddingY={1}
          borderStyle="round"
          borderColor={p.borda}
          {...(p.fundo ? { backgroundColor: p.fundo } : {})}
        >
          <Text weight="bold" color={p.texto}>
            {emoji} {CABECALHO}
          </Text>
          {bloco.acao.map(linha => (
            <Text weight="semibold" color={p.texto}>
              {linha}
            </Text>
          ))}
          {bullets.map(item => (
            <Text color={p.texto}>• {item}</Text>
          ))}
          <Text size="caption" color={p.suave} dimColor={!p.suave}>
            {RODAPE}
          </Text>
        </Box>
      </Box>
    )
  }).catch(($, e, next) => next(e))
}
