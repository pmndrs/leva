/**
 * Returns the element popovers should be portaled into.
 *
 * When an element is in fullscreen, only its subtree is rendered, so a portal
 * into `document.body` would be hidden. In that case we render into the
 * fullscreen element instead, so popovers (color picker, image preview…)
 * stay visible.
 */
export function getPortalContainer(doc: Document | undefined = globalThis?.document) {
  return doc?.fullscreenElement ?? doc?.body
}
