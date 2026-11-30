import { afterEach, describe, expect, it, vi } from 'vitest'
import { checkLookalikes, sharedHostOf } from '../src/checks/lookalikes'

afterEach(() => vi.unstubAllGlobals())

describe('hospedagem compartilhada', () => {
  it.each([
    ['pedroaruana.github.io', 'github.io'],
    ['minhaloja.pages.dev', 'pages.dev'],
    ['api.conta.workers.dev', 'workers.dev'],
    ['loja.vercel.app', 'vercel.app'],
    ['loja.blogspot.com.br', 'blogspot.com.br'],
  ])('reconhece %s', (domain, host) => {
    expect(sharedHostOf(domain)).toBe(host)
  })

  it.each(['github.io', 'loja.com.br', 'meugithub.io', 'github.io.exemplo.com'])('nao confunde %s', (domain) => {
    expect(sharedHostOf(domain)).toBeNull()
  })

  it('nao consulta DNS nem lista dominios do servico: devolve um aviso fora da nota', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const findings = await checkLookalikes('pedroaruana.github.io')
    expect(fetch).not.toHaveBeenCalled()
    expect(findings).toHaveLength(1)
    expect(findings[0]).toMatchObject({ id: 'lookalikes', severity: 'info' })
    expect(findings[0].items).toBeUndefined()
    expect(findings[0].detail).toContain('github.io')
  })
})
