import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react'

type ToastVariant = 'success' | 'error' | 'info'

type Toast = {
  id: string
  title: string
  variant: ToastVariant
}

type ToastContextValue = {
  showToast: (title: string, variant?: ToastVariant) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((title: string, variant: ToastVariant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    const toast: Toast = { id, title, variant }
    setToasts((prev) => [toast, ...prev])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  const value = useMemo(() => ({ showToast }), [showToast])

  const getStyles = (variant: ToastVariant) => {
    if (variant === 'success') return 'bg-green-50 border-green-200 text-green-800'
    if (variant === 'error') return 'bg-red-50 border-red-200 text-red-800'
    return 'bg-blue-50 border-blue-200 text-blue-800'
  }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-[60] space-y-2 w-[320px] max-w-[calc(100vw-2rem)]">
        {toasts.map((t) => (
          <div key={t.id} className={`border rounded-lg px-4 py-3 shadow-medium ${getStyles(t.variant)}`}>
            <div className="text-sm font-medium">{t.title}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
