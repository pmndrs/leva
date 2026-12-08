import React, { useContext } from 'react'
import * as P from '@radix-ui/react-portal'
import { ThemeContext } from '../../context'
import { getPortalContainer } from '../../utils/portal'
export { Overlay } from './StyledUI'

// @ts-ignore
export function Portal({ children, container }) {
  const { className } = useContext(ThemeContext)!
  container ??= getPortalContainer()
  return (
    <P.Root className={className} container={container}>
      {children}
    </P.Root>
  )
}
