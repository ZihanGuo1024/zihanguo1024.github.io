import { useState } from 'react'

const counterId = '9614221852'
const report = 'https://www.stats4u.net/live/' + counterId

function counterImage() {
  if (location.hostname !== 'zihanguo1024.github.io') return null
  const params = new URLSearchParams({
    action: 'pic', s4uid: counterId, s4ustyleid: '950', form: 'ghost',
    c1: 'aab6a8', c2: 'aab6a8', url: location.origin + '/',
  })
  if (/^https?:\/\//i.test(document.referrer)) params.set('sndref', new URL(document.referrer).origin)
  return 'https://www.stats4u.net/index.php?' + params
}

export function VisitorStats({ zh }: { zh: boolean }) {
  const [src] = useState(counterImage)
  const [failed, setFailed] = useState(false)
  const label = zh ? '浏览量与访客来源' : 'Page views and visitor origins'
  const hasImage = src && !failed
  return <a className="visitor-stats" href={report} target="_blank" rel="noreferrer" aria-label={label} title={label}>
    {hasImage && <img src={src} alt="" referrerPolicy="origin" onError={() => setFailed(true)}/>}
    <span>{hasImage ? (zh ? '来源' : 'Origins') : (zh ? '访问统计' : 'Visitor stats')} ↗</span>
  </a>
}
