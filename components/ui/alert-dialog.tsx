'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

type AlertDialogContextType = {
  open: boolean
  setOpen: (open: boolean) => void
}

const AlertDialogContext = React.createContext<AlertDialogContextType | null>(null)

function useAlertDialogContext() {
  const ctx = React.useContext(AlertDialogContext)
  if (!ctx) throw new Error('AlertDialog components must be wrapped in AlertDialog')
  return ctx
}

function AlertDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return <AlertDialogContext.Provider value={{ open, setOpen }}>{children}</AlertDialogContext.Provider>
}

function AlertDialogTrigger({
  children,
  asChild,
}: {
  children: React.ReactElement<any>
  asChild?: boolean
}) {
  const { setOpen } = useAlertDialogContext()
  const onClick = () => setOpen(true)

  if (asChild && React.isValidElement(children)) {
    const childProps = children.props as { onClick?: (...args: any[]) => void }
    return React.cloneElement(children, {
      onClick: (...args: any[]) => {
        childProps.onClick?.(...args)
        onClick()
      },
    } as Partial<typeof childProps>)
  }

  return <button onClick={onClick}>{children}</button>
}

function AlertDialogContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open, setOpen } = useAlertDialogContext()
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <div className={cn('relative z-10 w-full max-w-lg rounded-xl border bg-background p-6 shadow-xl', className)}>
        {children}
      </div>
    </div>
  )
}

function AlertDialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-2 text-center sm:text-left', className)} {...props} />
}

function AlertDialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)} {...props} />
}

function AlertDialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn('text-lg font-semibold', className)} {...props} />
}

function AlertDialogDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />
}

function AlertDialogCancel({
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useAlertDialogContext()
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium', className)}
      onClick={(e) => {
        onClick?.(e)
        setOpen(false)
      }}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useAlertDialogContext()
  return (
    <button
      className={cn('inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium', className)}
      onClick={(e) => {
        onClick?.(e)
        if (!props.disabled) setOpen(false)
      }}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
