import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface ContainerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'main'
}

export function Container({ children, className, as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full max-w-[var(--spacing-container-max)]',
        'px-margin-mobile md:px-margin-tablet lg:px-margin-desktop',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
