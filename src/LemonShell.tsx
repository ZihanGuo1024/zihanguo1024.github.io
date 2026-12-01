import { useState } from 'react'
import './lemon-shell.css'

export function LemonShell({ zh }: { zh: boolean }) {
  const [burst, setBurst] = useState(0)
  const label = zh ? '让柠贝放飞音符' : 'Release musical notes with Ningbei'

  return <button type="button" className="lemon-shell" title={label} aria-label={label} onClick={() => setBurst(value => value + 1)}>
    <img src="/ningbei.png" alt="" draggable={false}/>
    {burst > 0 && <span key={burst} className="pet-notes" aria-hidden="true">
      <span>♪</span><span>♫</span><span>♪</span>
    </span>}
  </button>
}
