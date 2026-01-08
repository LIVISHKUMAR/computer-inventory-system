import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react'

type ConfirmOptions = {
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
}

type ConfirmContextValue = {
  confirm: (options: ConfirmOptions) => Promise<boolean>
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null)

export function useConfirm() {
  const ctx = useContext(ConfirmContext)
  if (!ctx) throw new Error('useConfirm must be used within ConfirmProvider')
  return ctx
}

type PendingConfirm = {
  options: ConfirmOptions
  resolve: (value: boolean) => void
}

export default function ConfirmProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<PendingConfirm | null>(null)

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      setPending({ options, resolve })
    })
  }, [])

  const value = useMemo(() => ({ confirm }), [confirm])

  const close = (result: boolean) => {
    if (!pending) return
    pending.resolve(result)
    setPending(null)
  }

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      {pending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => close(false)} />
          <div className="relative w-full max-w-md mx-4 rounded-xl shadow-medium p-6" style={{ backgroundColor: 'var(--card)', color: 'var(--text)' }}>
            <div className="text-lg font-semibold">{pending.options.title || 'Confirm'}</div>
            <div className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>{pending.options.message}</div>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-secondary btn-md" onClick={() => close(false)}>
                {pending.options.cancelText || 'Cancel'}
              </button>
              <button className="btn btn-primary btn-md" onClick={() => close(true)}>
                {pending.options.confirmText || 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  )
}
