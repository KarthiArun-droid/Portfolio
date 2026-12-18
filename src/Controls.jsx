import { useLayoutEffect, useRef } from 'react'
import { profile } from './content'

const paths = {
  mail: <><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  grid: <>{[3, 14].flatMap(x => [3, 14].map(y => <rect key={x + ':' + y} x={x} y={y} width="7" height="7" rx=".7"/>))}</>,
  prev: <path d="m15 5-7 7 7 7"/>,
  next: <path d="m9 5 7 7-7 7"/>,
  plus: <path d="M5 12h14M12 5v14"/>,
  close: <path d="m5 5 14 14M5 19 19 5"/>,
  menu: <path d="M2 8h20M2 16h20"/>,
  copy: <><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1"/></>,
  done: <path d="m3 12 6 6L21 6"/>,
  certificate: <><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M6 9h8m-8 4h5m4 3v5l2-1 2 1v-5"/><circle cx="17" cy="14" r="2.7" fill="var(--paper)"/></>,
}

export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label={profile.name + ', home'}>
      <svg viewBox="0 0 73 44" width="69" height="42" fill="currentColor" aria-hidden="true">
        <path d="M1 4h18v1.2c-5.4.3-6.1.9-6.1 5.3v22.9c0 4.5.7 5 6.1 5.4V40H1v-1.2c5.2-.3 5.9-1.1 5.9-5.4V10.5C6.9 6.1 6.2 5.6 1 5.2Z"/>
        <path d="M24 4h15v1.2c-3.5.6-5.2 1.2-8.2 4.1L18.6 21l12.6 14.7c2.6 2.7 3.9 2.8 7.4 3.1V40H27.2L12.6 22.6l14.3-14C29 6.5 27.1 5.4 24 5.2Z"/>
        <path fillRule="evenodd" d="M47.5 3h1.4l13.3 32.1c1.3 2.9 2.3 3.4 5 3.7V40H51.8v-1.2c4.5-.1 5.1-1.2 3.9-4.4l-2.6-6.6H39.7l-2.3 6c-1.2 3.1-.8 4.6 3.8 5V40H28v-1.2c3.7-.2 5.1-1.1 6.8-5L47.5 3Zm-1.1 8.1-6 15h12l-6-15Z"/>
        <circle cx="69" cy="36.9" r="3.3" fill="var(--orange)"/>
      </svg>
    </a>
  )
}

export function Dialog({ children, onDismiss, label, className = '' }) {
  const element = useRef(null)
  useLayoutEffect(() => {
    const dialog = element.current
    const trigger = document.activeElement
    dialog.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = oldOverflow
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog ref={element} aria-label={label} className={className}
      onCancel={event => { event.preventDefault(); onDismiss() }}
      onClick={event => { if (event.target === event.currentTarget) onDismiss() }}>
      <div className="dialog-body">
        <button className="round close" aria-label="Close" onClick={onDismiss}><Icon name="close" /></button>
        {children}
      </div>
    </dialog>
  )
}
