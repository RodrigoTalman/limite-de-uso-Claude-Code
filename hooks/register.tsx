import { atom, read, update } from 'claude-code'
import type { Register, SessionRateLimit } from 'claude-code'

import type { Limites } from '../types'

const limites = atom(
  { plugin: 'limite-de-uso', key: 'limites' } as const,
  { cincoHoras: null, semana: null } as Limites,
)

function dosLimites(rateLimits: SessionRateLimit[]): Limites {
  const pega = (kind: string) =>
    rateLimits.find(r => r.kind === kind)?.percentUsed ?? null
  return { cincoHoras: pega('five_hour'), semana: pega('seven_day') }
}

// Carga restante, 0..100, inteira.
function restante(percentUsed: number): number {
  return Math.min(100, Math.max(0, Math.round(100 - percentUsed)))
}

function cor(pct: number): string {
  if (pct > 50) return '#34d399'
  if (pct > 20) return '#fbbf24'
  if (pct > 10) return '#fb923c'
  return '#f87171'
}

// Gomos da barra: cada um vale 10%.
const GOMOS = 10

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const u = await $.session.usage()
    await update($, limites, () => dosLimites(u.rateLimits))

    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    await update($, limites, () => dosLimites(e.rateLimits))

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const l = await read($, limites)

    if (e.props.hasSurvey || (l.cincoHoras === null && l.semana === null)) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'

    // Uma barra larga por linha: 5 horas em cima, semana embaixo; % à direita.
    // Um cartão por limite, lado a lado: nome pequeno e % em destaque na
    // mesma linha; embaixo, a barra em gomos que se apagam conforme o uso.
    const barra = (chave: string, rotulo: string, usado: number) => {
      const pct = restante(usado)
      const c = cor(pct)
      const acesos = Math.ceil(pct / (100 / GOMOS))

      const gomos = Array.from({ length: GOMOS }, (_, i) => (
        <Box
          key={`g${i}`}
          flexGrow={1}
          height={isTerminal ? 1 : 0.7}
          backgroundColor={i < acesos ? c : isTerminal ? 'userMessageBackground' : 'promptBorder'}
        />
      ))

      return (
        <Box key={chave} flexGrow={1} flexDirection="column" gap={isTerminal ? 0 : 'xs'}>
          <Box justifyContent="space-between" alignItems="flex-end">
            <Text size="caption" dimColor>
              {rotulo}
            </Text>
            <Text size="heading" weight="semibold" tabular color={c}>
              {pct}%
            </Text>
          </Box>
          <Box gap={isTerminal ? 0 : 'xs'}>{gomos}</Box>
        </Box>
      )
    }

    return (
      <Box gap={isTerminal ? 3 : 'xl'} paddingX={isTerminal ? 0 : 'xs'}>
        {l.cincoHoras !== null ? barra('cinco-horas', '5 horas', l.cincoHoras) : null}
        {l.semana !== null ? barra('semana', 'Semana', l.semana) : null}
      </Box>
    )
  })
}
