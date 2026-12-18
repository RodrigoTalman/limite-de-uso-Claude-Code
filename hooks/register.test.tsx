import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'limite-de-uso',
  component: 'AbovePrompt',
  requestId: 'limite-de-uso',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 120,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const

test('as baterias mostram a carga restante', async ($, on) => {
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.measure', (_, e) => ({ changed: e.changed }))

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await $.session.measure({
    context: { window: 200000 },
    rateLimits: [
      { kind: 'five_hour', percentUsed: 96 },
      { kind: 'seven_day', percentUsed: 30 },
    ],
    changed: ['rateLimits'],
  })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect(await ui.find({ type: 'Text', text: /^4%$/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /^70%$/ })).toBeDefined()
    await ui.unmount()
  }
})
