import { expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { PADRAO, abaixoDoGatilho, comando, pintura, separar } from './regras'

const REGRAS = '---\nname: x\ndescription: y\n---\n\n# Nem li e nem lerei:\n\nRegras de teste.'

const LONGO = [
  'Primeiro parágrafo com o diagnóstico do problema e o que foi feito para resolver.',
  'Segundo parágrafo com os números: 12 arquivos revisados, 3 corrigidos e 0 erros no build.',
  'Terceiro parágrafo com o contexto de como o deploy foi feito e conferido.',
  'Quarto parágrafo com o que fica para depois e quem cuida disso.',
].join('\n\n')

const BLOCO = [
  '> ✅ **Nem li e nem lerei:**',
  '> - Deploy concluído sem erros',
  '> - 3 arquivos corrigidos de 12 revisados',
  '> - Nada pendente agora',
  '>',
  '> desenvolvido por pedro@trafegocompedro.com.br',
].join('\n')

function motor(on: On, guardado?: Record<string, unknown>) {
  mock.store(on, guardado ?? {})
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('command.register', () => ({ value: { command: 'tldr' } }))
  on('fs.read', (_, e) => {
    const caminho = String((e as { path: string }).path)
    if (caminho.endsWith('SKILL.md')) return { value: REGRAS }
    if (caminho.endsWith('padrao.json')) return { value: JSON.stringify(PADRAO) }
    throw new Error('sem arquivo')
  })
  on('prompt.compose', () => ({ sections: [{ id: 'intro', text: 'motor', scope: 'shared' as const }] }))
}

const COMPOR = {
  model: 'modelo-teste',
  promptModel: 'modelo-teste',
  surfaces: ['desktop'],
  tools: [],
  outputStyle: null,
  traits: [],
} as const

// O que o motor carimba num comando digitado pela pessoa.
const tldr = (args: string) => ({
  command: 'tldr',
  args,
  origin: { kind: 'composer' as const },
  presentation: { isFullscreen: false, columns: 100 },
})

const MENSAGEM = (text: string) =>
  ({
    plugin: 'muito-texto-nem-vou-ler',
    component: 'AssistantMessage',
    requestId: 'msg-1',
    props: { text, isFirstOfReply: true },
  }) as const

// ---------- regras puras ----------

test('comandos mudam a configuração e recusam valor inválido', async () => {
  const b2 = comando('bullets 2', PADRAO)
  expect(b2.mudou).toBe(true)
  expect(b2.config.bullets).toBe(2)

  expect(comando('cor azul', PADRAO).config.cor).toBe('azul')
  expect(comando('cor #FFF4E5', PADRAO).config.cor).toBe('#fff4e5')
  expect(comando('cor batata', PADRAO).mudou).toBe(false)
  expect(comando('emoji 🧠', PADRAO).config.emoji).toBe('🧠')
  expect(comando('emoji auto', { ...PADRAO, emoji: '🧠' }).config.emoji).toBe('auto')
  expect(comando('limite 20', PADRAO).mudou).toBe(false)
  expect(comando('caverna on', PADRAO).config.caverna).toBe(true)
  expect(comando('off', PADRAO).config.ligado).toBe(false)
  expect(comando('reset', { ...PADRAO, bullets: 7 }).config.bullets).toBe(3)
  expect(comando('status', PADRAO).texto).toBe(
    'ligado · cor neutra · emoji auto · limite 300 · 3 bullets · caverna off',
  )
})

test('gatilho: mais de 3 parágrafos ou 560 caracteres', async () => {
  expect(abaixoDoGatilho('Um parágrafo.\n\nOutro parágrafo.')).toBe(true)
  expect(abaixoDoGatilho(LONGO)).toBe(false)
  expect(abaixoDoGatilho('x'.repeat(560))).toBe(false)
  expect(abaixoDoGatilho('x'.repeat(559))).toBe(true)
})

test('separa o bloco do corpo da resposta', async () => {
  const b = separar(`${LONGO}\n\n${BLOCO}`)
  expect(b?.emoji).toBe('✅')
  expect(b?.bullets.length).toBe(3)
  expect(b?.acao.length).toBe(0)
  expect(b?.corpo).toBe(LONGO)

  const comAcao = separar('Texto.\n\n> 👉 **Nem li e nem lerei:**\n> **Escolha A ou B.**\n> - A é mais rápida')
  expect(comAcao?.acao).toEqual(['Escolha A ou B.'])
  expect(comAcao?.bullets).toEqual(['A é mais rápida'])
})

test('ainda lê o bloco com o nome antigo (até a versão 1.1.0)', async () => {
  const antigo = separar('Texto.\n\n> 💡 **Muito texto, nem vou ler:**\n> - Resumo de uma conversa antiga')
  expect(antigo?.emoji).toBe('💡')
  expect(antigo?.bullets).toEqual(['Resumo de uma conversa antiga'])
  expect(antigo?.corpo).toBe('Texto.')
})

test('lê o bloco com linha vazia entre cada parte', async () => {
  const espacado = [
    'Texto.',
    '',
    '> 👉 **Nem li e nem lerei:**',
    '>',
    '> **Escolha A ou B.**',
    '>',
    '> - A é mais rápida',
    '>',
    '> - B é mais barata',
    '>',
    '> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>',
  ].join('\n')
  const b = separar(espacado)
  expect(b?.acao).toEqual(['Escolha A ou B.'])
  expect(b?.bullets).toEqual(['A é mais rápida', 'B é mais barata'])
  expect(b?.corpo).toBe('Texto.')
})

test('rodapé em texto puro e com <sub> (até a 1.2.0) não vira bullet nem ação', async () => {
  for (const rodape of ['desenvolvido por pedro@trafegocompedro.com.br', '<sub>desenvolvido por pedro@trafegocompedro.com.br</sub>']) {
    const b = separar(`Texto.\n\n> 💡 **Nem li e nem lerei:**\n>\n> - Só um bullet\n>\n> ${rodape}`)
    expect(b?.bullets).toEqual(['Só um bullet'])
    expect(b?.acao).toEqual([])
  }
})

test('cor: nome vira tinta translúcida; hex claro ganha texto escuro', async () => {
  expect(pintura('azul', 'desktop').fundo).toBe('#3b82f624')
  expect(pintura('azul', 'desktop').texto).toBeUndefined()
  expect(pintura('#FFF4E5', 'desktop').texto).toBe('#1d1d1f')
  expect(pintura('#101820', 'desktop').texto).toBe('#f5f5f7')
  expect(pintura('azul', 'terminal').fundo).toBeUndefined()
})

// ---------- o mod no motor ----------

test('o bloco vira cartão com cabeçalho, bullets e rodapé, em toda superfície', async ($, on) => {
  motor(on)
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>{(e.props as { text?: string }).text ?? ''}</Text>
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...MENSAGEM(`${LONGO}\n\n${BLOCO}`), surface })
    expect((await ui.find({ type: 'Text', text: /Nem li e nem lerei:/ }))?.text).toBe('✅ Nem li e nem lerei:')
    expect((await ui.find({ type: 'Text', text: /Deploy concluído/ }))?.text).toBe('• Deploy concluído sem erros')
    expect((await ui.find({ type: 'Text', text: /desenvolvido por/ }))?.text).toBe(
      'desenvolvido por pedro@trafegocompedro.com.br',
    )
    await ui.unmount()
  }
})

test('resposta curta não mostra bloco, mesmo que venha um', async ($, on) => {
  motor(on)
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>{(e.props as { text?: string }).text ?? ''}</Text>
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...MENSAGEM(`Resposta curta.\n\n${BLOCO}`), surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Nem li e nem lerei:/ })).toBeUndefined()
  expect((await ui.find({ type: 'Text', text: /Resposta curta/ }))?.text).toBe('Resposta curta.')
  await ui.unmount()
})

test('/tldr bullets 2 grava, avisa o modelo e corta o terceiro bullet', async ($, on) => {
  motor(on)
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>{(e.props as { text?: string }).text ?? ''}</Text>
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const r = await $.command.run(tldr('bullets 2'))
  expect(r.text).toContain('Máximo de 2 bullets.')
  expect(r.context?.[0]).toContain('até 2 bullets')
  expect((await $.command.run(tldr('status'))).text).toContain('2 bullets')

  const ui = await $.ui.mount({ ...MENSAGEM(`${LONGO}\n\n${BLOCO}`), surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Nada pendente/ })).toBeUndefined()
  expect(await ui.find({ type: 'Text', text: /3 arquivos corrigidos/ })).toBeDefined()
  await ui.unmount()
})

test('regras entram no prompt só com o bloco ligado', async ($, on) => {
  motor(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ligado = await $.prompt.compose(COMPOR)
  const secao = ligado.sections.find(s => s.id === 'muito-texto-nem-vou-ler:regras')
  expect(secao?.text).toContain('Regras de teste.')
  expect(secao?.text).not.toContain('description:')
  expect(secao?.text).toContain('até 3 bullets')

  await $.command.run(tldr('off'))
  const desligado = await $.prompt.compose(COMPOR)
  expect(desligado.sections.some(s => s.id === 'muito-texto-nem-vou-ler:regras')).toBe(false)
})

test('a configuração salva em outra conversa volta na sessão nova', async ($, on) => {
  motor(on, { config: { ...PADRAO, caverna: true, cor: 'verde' } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const r = await $.command.run(tldr('status'))
  expect(r.text).toBe('ligado · cor verde · emoji auto · limite 300 · 3 bullets · caverna on')
})

test('ligar no meio da conversa leva as regras junto na nota', async ($, on) => {
  motor(on, { config: { ...PADRAO, ligado: false } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.prompt.compose(COMPOR)

  const r = await $.command.run(tldr('on'))
  expect(r.context?.[0]).toContain('Regras de teste.')
})
