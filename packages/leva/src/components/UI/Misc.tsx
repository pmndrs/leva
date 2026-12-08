import React, { useContext, useState } from 'react'
import * as P from '@radix-ui/react-portal'
import { ThemeContext } from '../../context'
import { getPortalContainer } from '../../utils/portal'
export { Overlay } from './StyledUI'

// @ts-ignore
export function Portal({ children, container }) {
  const { className } = useContext(ThemeContext)!
  // Resolve the default target once: an open popover keeps its container (and
  // its positioning) even if fullscreen is entered or exited while it is shown.
  const [defaultContainer] = useState(getPortalContainer)
  return (
    <P.Root className={className} container={container ?? defaultContainer}>
      {children}
    </P.Root>
  )
}
