'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

type Props = {
  id: string; name: string; value: string
  options: readonly { value: string; label: string }[]
  onChange: (value: string) => void; onBlur: () => void
  invalid?: boolean; describedBy?: string
}
export function CustomSelect({ id, name, value, options, onChange, onBlur, invalid, describedBy }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const search = useRef('')
  const lastKey = useRef(0)
  useEffect(() => {
    if (!open) return
    function close(e: PointerEvent) { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  useEffect(() => {
    if (!open) return
    const option = document.getElementById(`${id}-option-${active}`)
    const list = option?.parentElement
    if (option && list) {
      const top = option.offsetTop
      if (top < list.scrollTop) list.scrollTop = top
      else if (top + option.offsetHeight > list.scrollTop + list.clientHeight)
        list.scrollTop = top + option.offsetHeight - list.clientHeight
    }
  }, [open, active, id])
  function choose(index: number) { const option = options[index]; if (option) onChange(option.value); setOpen(false) }
  return <div ref={root} className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { setOpen(false); onBlur() } }}>
    <button type="button" id={id} name={name} value={value} role="combobox" aria-expanded={open}
      aria-controls={`${id}-listbox`} aria-haspopup="listbox" aria-required="true" aria-invalid={invalid || undefined}
      aria-describedby={describedBy} aria-activedescendant={open ? `${id}-option-${active}` : undefined}
      className="flex w-full items-center justify-between gap-4 border-b border-current/25 py-3 text-left text-body focus-visible:border-decor focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-decor"
      onClick={() => { setActive(Math.max(0, options.findIndex(o => o.value === value))); setOpen(!open) }}
      onKeyDown={e => {
        if (e.key === 'Escape') { if(open) e.preventDefault(); setOpen(false); return }
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
          e.preventDefault()
          if (!open) { setOpen(true); setActive(e.key === 'End' || e.key === 'ArrowUp' ? options.length - 1 : 0); return }
          setActive(i => e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length)
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); if (open) choose(active); else { setOpen(true); setActive(Math.max(0, options.findIndex(o => o.value === value))) }
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          search.current = Date.now() - lastKey.current > 700 ? e.key : search.current + e.key
          lastKey.current = Date.now()
          const index = options.findIndex(o => o.label.toLocaleLowerCase().startsWith(search.current.toLocaleLowerCase()))
          if (index >= 0) { setOpen(true); setActive(index) }
        }
      }}>
      <span className={value ? '' : 'text-current/40 italic'}>{options.find(o => o.value === value)?.label ?? 'Elige un motivo'}</span>
      <ChevronDown aria-hidden className={`size-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
    {open ? <div id={`${id}-listbox`} role="listbox" aria-label="Motivo de contacto" className="absolute inset-x-0 top-full z-50 mt-2 max-h-64 overflow-y-auto border hairline bg-surface p-2 text-fg shadow-xl">
      {options.map((option, i) => <div key={option.value} id={`${id}-option-${i}`} role="option" aria-selected={value === option.value}
        className={`flex cursor-pointer items-center justify-between gap-4 px-4 py-3 text-body ${active === i ? 'bg-fg/10' : ''}`}
        onPointerMove={() => setActive(i)} onPointerDown={e => e.preventDefault()} onClick={() => choose(i)}>
        {option.label}{value === option.value ? <Check aria-hidden className="size-4" /> : null}
      </div>)}
    </div> : null}
  </div>
}
