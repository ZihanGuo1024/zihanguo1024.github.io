import { Fragment } from 'react'
import type { Paper } from './data'

const resourceLabels = {
  paper: ['Paper', '论文'],
  project: ['Project page', '项目主页'],
  github: ['GitHub', 'GitHub'],
  hf: ['Hugging Face', 'Hugging Face'],
  dataset: ['Dataset', '数据集'],
  earlierVersion: ['Earlier preprint', '早期预印本']
} as const

type ResourceKind = keyof typeof resourceLabels

function ResourceIcon({ kind }: { kind: ResourceKind }) {
  const paths = {
    hf: <><path d="M3 14a9 9 0 1 1 18 0M8 9h.01M16 9h.01M9 13q3 3 6 0"/><path d="m2 15 4 1-1-3q3 0 5 5m12-3-4 1 1-3q-3 0-5 5M3 18q3 5 8 3m10-3q-3 5-8 3"/></>,
    paper: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6m-6 4h6"/></>,
    project: <><path d="m2.5 10 9.5-8 9.5 8M5 9v12h14V9"/><path d="M10 21v-7h4v7"/></>,
    github: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-3 18"/></>,
    earlierVersion: <><path d="M5 5v5h5"/><path d="M5.4 9a8 8 0 1 1-.3 5M12 7v5l3 2"/></>,
    dataset: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>
  }
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>
}

function ResourceLinks({ paper, zh, labeled = false }: { paper: Paper; zh: boolean; labeled?: boolean }) {
  const urls = { paper: paper.url, ...paper.resources }
  return <div className={'resource-links' + (labeled ? ' labeled' : '')}>
    {(Object.keys(resourceLabels) as ResourceKind[]).map(kind => {
      const url = urls[kind]
      if (!url) return null
      const label = resourceLabels[kind][zh ? 1 : 0]
      return <a key={kind} href={url} target="_blank" rel="noreferrer" title={label} aria-label={label + ' · ' + paper.title}>
        <ResourceIcon kind={kind}/>{labeled && label}
      </a>
    })}
  </div>
}

function AuthorLine({ paper, full, zh }: { paper: Paper; full: boolean; zh: boolean }) {
  const names = paper.authors.split(', ')
  const coFirst = new Set(paper.coFirstAuthors)
  const equal = new Set(paper.equalContributors)
  const corresponding = new Set(paper.correspondingAuthors)
  const shown = names.map((name, i) =>
    full || names.length <= 4 || i < 3 || name === 'Zihan Guo' || coFirst.has(name) || corresponding.has(name)
  )

  const entries: string[] = []
  names.forEach((name, i) => {
    if (shown[i]) entries.push(name)
    else if (shown[i - 1]) entries.push('…')
  })
  if (entries.at(-1) === '…') entries[entries.length - 1] = zh ? '等' : 'et al.'

  return <p className="author-line">{entries.map((name, i) => {
    const contribution = coFirst.has(name) ? '*' : equal.has(name) ? '‡' : ''
    const roles = [
      coFirst.has(name) && (zh ? '共同第一作者' : 'Co-first author'),
      equal.has(name) && (zh ? '同等贡献' : 'Equal contribution'),
      corresponding.has(name) && (zh ? '通讯作者' : 'Corresponding author')
    ].filter(Boolean).join(zh ? '、' : ', ')
    return <Fragment key={i}><span className="author-entry">{name === 'Zihan Guo' ? <strong>{name}</strong> : name}
      {roles && <sup className="author-mark" title={roles}><span className="role-symbols" aria-hidden="true">{contribution && <span>{contribution}</span>}{corresponding.has(name) && <svg viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1" y="1" width="14" height="10" rx="1.5"/><path d="m2 2 6 5 6-5"/></svg>}</span><span className="sr-only"> ({roles})</span></sup>}
      {i < entries.length - 1 && entries[i + 1] !== '等' && ','}
    </span>{i < entries.length - 1 && ' '}</Fragment>
  })}</p>
}

const dateFormats = {
  en: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
  zh: new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

function PaperMeta({ paper, zh }: { paper: Paper; zh: boolean }) {
  return <div className="pub-meta"><time dateTime={paper.date}>{dateFormats[zh ? 'zh' : 'en'].format(new Date(paper.date))}</time><span>{paper.venue}</span></div>
}

export function Publication({ paper, zh, fullAuthors }: { paper: Paper; zh: boolean; fullAuthors: boolean }) {
  return <article className="paper">
    <PaperMeta paper={paper} zh={zh}/>
    <div className="paper-info">
      <div className="paper-heading"><h3><a href={paper.url} target="_blank" rel="noreferrer">{paper.title}</a></h3><ResourceLinks paper={paper} zh={zh}/></div>
      <AuthorLine paper={paper} full={fullAuthors} zh={zh}/>
    </div>
  </article>
}

export function SelectedPaper({ paper, zh }: { paper: Paper; zh: boolean }) {
  return <article className="selected-paper">
    <PaperMeta paper={paper} zh={zh}/>
    <div>
      <h3><a href={paper.url} target="_blank" rel="noreferrer">{paper.title}</a></h3>
      <AuthorLine paper={paper} zh={zh} full={false}/>
      <p className="selected-summary"><strong>TL;DR</strong> {paper.highlight?.[zh ? 1 : 0]}</p>
      <ResourceLinks paper={paper} zh={zh} labeled/>
      <video className="project-film" controls playsInline preload="none" poster="./enrealworld/poster.jpg" aria-label={zh ? 'EnRealWorld 项目演示' : 'EnRealWorld project demo'} src="./enrealworld/demo.mp4"/>
    </div>
  </article>
}
