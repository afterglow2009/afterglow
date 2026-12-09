import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface PinInputHandle {
  reset: () => void
  shake: () => void
  success: () => void
  pushDigit: (d: string) => void
  deleteLast: () => void
}

type Status = 'idle' | 'error' | 'success'

interface Props {
  length?: number
  onComplete: (pin: string) => void
  disabled?: boolean
}

export const PinInput = forwardRef<PinInputHandle, Props>(
  ({ length = 4, onComplete, disabled }, ref) => {
    const [values, setValues] = useState<string[]>(Array(length).fill(''))
    const [status, setStatus] = useState<Status>('idle')
    const inputsRef = useRef<(HTMLInputElement | null)[]>([])

    const commit = (next: string[]) => {
      setValues(next)
      if (next.every((v) => v !== '')) onComplete(next.join(''))
    }

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          setValues(Array(length).fill(''))
          setStatus('idle')
          inputsRef.current[0]?.focus()
        },
        shake: () => {
          setStatus('error')
          setTimeout(() => setStatus('idle'), 650)
        },
        success: () => {
          setStatus('success')
        },
        pushDigit: (d) => {
          const digit = d.replace(/\D/g, '').slice(-1)
          if (!digit) return
          setStatus('idle')
          const idx = values.findIndex((v) => v === '')
          if (idx === -1) return
          const next = [...values]
          next[idx] = digit
          commit(next)
          const focusIdx = Math.min(idx + 1, length - 1)
          inputsRef.current[focusIdx]?.focus()
        },
        deleteLast: () => {
          const next = [...values]
          for (let i = next.length - 1; i >= 0; i--) {
            if (next[i] !== '') {
              next[i] = ''
              break
            }
          }
          setValues(next)
        },
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [values, length],
    )

    const handleChange = (idx: number, raw: string) => {
      const digit = raw.replace(/\D/g, '').slice(-1)
      setStatus('idle')
      const next = [...values]
      next[idx] = digit
      commit(next)
      if (digit && idx < length - 1) inputsRef.current[idx + 1]?.focus()
    }

    const handleKeyDown = (
      idx: number,
      e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
      if (e.key !== 'Backspace' || values[idx]) return
      e.preventDefault()
      if (idx > 0) {
        const next = [...values]
        next[idx - 1] = ''
        setValues(next)
        inputsRef.current[idx - 1]?.focus()
      }
    }

    return (
      <motion.div
        className="flex justify-center gap-3"
        animate={
          status === 'error'
            ? { x: [0, -12, 12, -12, 12, -6, 6, 0] }
            : status === 'success'
              ? { scale: [1, 1.1, 1] }
              : { x: 0, scale: 1 }
        }
        transition={{ duration: status === 'error' ? 0.55 : 0.5 }}
      >
        {values.map((v, i) => {
          const filled = v !== ''
          const isSuccess = status === 'success'
          const isError = status === 'error'
          return (
            <motion.div
              key={i}
              animate={filled && !isError ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={{ duration: 0.18 }}
              className={cn(
                'relative flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300',
                filled
                  ? 'border-rose-300/60 bg-rose-300/10'
                  : 'border-white/15 bg-white/[0.04]',
                isSuccess &&
                  'border-emerald-300/80 bg-emerald-300/15 shadow-[0_0_18px_rgba(110,231,183,0.5)]',
                isError && 'border-rose-400/80 bg-rose-400/15',
              )}
            >
              <input
                ref={(el) => {
                  inputsRef.current[i] = el
                }}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={v}
                disabled={disabled}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                aria-label={`Digit ${i + 1}`}
                className="absolute inset-0 h-full w-full cursor-text rounded-full bg-transparent text-center text-transparent caret-transparent focus:outline-none"
              />
              <AnimatePresence>
                {filled && (
                  <motion.span
                    key="dot"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 700, damping: 16 }}
                    className={cn(
                      'pointer-events-none h-3 w-3 rounded-full',
                      isSuccess
                        ? 'bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.95)]'
                        : isError
                          ? 'bg-rose-400'
                          : 'bg-rose-100 shadow-[0_0_10px_rgba(244,114,182,0.7)]',
                    )}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </motion.div>
    )
  },
)
PinInput.displayName = 'PinInput'