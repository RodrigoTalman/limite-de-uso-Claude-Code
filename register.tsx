import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Janela } from '../types'

const ROTULOS: Record<string, string> = {
  five_hour: 'Diário (5h)',
  seven_day: 'Semanal',
}

const janelas = atom({ plugin: 'limite-de-uso', key: 'janelas' } as const, [])

// Como a bateria do celular: o que sobra, e a cor muda conforme esvazia.
function corDoRestante(restante: number): 'success' | 'warning' | 'error' {
  if (restante > 50) return 'success'
  if (restante > 20) return 'warning'
  return 'error'
}

export const register: Register = on => {
  on('session.measure', async ($, e, next) => {
    const lista = e.rateLimits.filter((j: Janela) => ROTULOS[j.kind] !== undefined)
    await update($, janelas, () => lista)
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const lista = await read($, janelas)
    if (lista.length === 0) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'

    return (
      <Box flexDirection="column">
        {lista.map((j: Janela) => {
          const restante = Math.max(0, Math.min(100, Math.round(100 - j.percentUsed)))
          return (
            <Box key={j.kind} gap="sm" alignItems="center">
              <Text dimColor>{ROTULOS[j.kind]}</Text>
              <Box
                width={isTerminal ? 24 : 160}
                height={isTerminal ? 2 : 0.7}
                backgroundColor={isTerminal ? 'userMessageBackground' : 'promptBorder'}
              >
                <Box
                  width={`${restante}%`}
                  height={isTerminal ? 2 : 0.7}
                  backgroundColor={corDoRestante(restante)}
                />
              </Box>
              <Text dimColor>{restante}%</Text>
            </Box>
          )
        })}
      </Box>
    )
  })
}
