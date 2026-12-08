import { describe, it, expect } from 'vitest'
import { getPortalContainer } from './portal'

describe('getPortalContainer', () => {
  it('returns document.body when nothing is in fullscreen', () => {
    expect(getPortalContainer(document)).toBe(document.body)
  })

  it('returns the fullscreen element when there is one', () => {
    const fullscreen = document.createElement('div')
    const doc = { body: document.body, fullscreenElement: fullscreen } as unknown as Document
    expect(getPortalContainer(doc)).toBe(fullscreen)
  })
})
