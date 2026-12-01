import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { email, papers, publicationYears, scholar } from './data'
import { Publication, SelectedPaper } from './Publication'
import { LemonShell } from './LemonShell'
import { VisitorStats } from './VisitorStats'
import { Resume } from './Resume'
import './index.css'

const iconPaths = {
  orcid: <><circle cx="12" cy="12" r="9.5"/><circle cx="8.1" cy="8" r=".9" fill="currentColor" stroke="none"/><path d="M8.1 11v5m3.4-7.5h2a3.75 3.75 0 0 1 0 7.5h-2z"/></>,
  rednote: <><path d="M12 5C9 3.7 5.8 3.7 3 4.5v14c3-.9 6-.6 9 1 3-1.6 6-1.9 9-1v-14C18.2 3.7 15 3.7 12 5Z"/><path d="M12 5v14.5"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M15 8V4H4v11h4"/></>,
  scholar: <><path d="m2 9 10-5 10 5-10 5zM6 11v5c4 4 8 4 12 0v-5M22 9v7"/></>,
  github: <path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.32-3.78-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.54 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.75 10.75 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.63 5.25-5.14 5.53.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>,
  hf: <><path d="M3 14a9 9 0 1 1 18 0M8 9h.01M16 9h.01M9 13q3 3 6 0"/><path d="m2 15 4 1-1-3q3 0 5 5m12-3-4 1 1-3q-3 0-5 5M3 18q3 5 8 3m10-3q-3 5-8 3"/></>
}

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>
}

function EmailAddress({ address, zh }: { address: string; zh: boolean }) {
  const [status, setStatus] = useState<'idle' | 'ok' | 'failed'>('idle')
  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])
  const copy = async () => {
    try { await navigator.clipboard.writeText(address); setStatus('ok') }
    catch { setStatus('failed') }
  }
  const label = status === 'ok' ? (zh ? '已复制' : 'Copied') : status === 'failed' ? (zh ? '请选择地址复制' : 'Select address to copy') : (zh ? '复制' : 'Copy')
  return <div className="email-row">
    <a className="email" href={'mailto:' + address}>{address}</a>
    <button type="button" className="copy" title={label} onClick={copy} aria-label={(zh ? '复制 ' : 'Copy ') + address}>{status === 'ok' ? <span aria-hidden="true">✓</span> : <Icon name="copy"/>}<span className="sr-only" aria-live="polite">{label}</span></button>
  </div>
}

const papersPerPage = 10

function App() {
  const [zh, setZh] = useState(() => { try { return localStorage.getItem('profile-language') === 'zh' } catch { return false } })
  const t = (en: string, cn: string) => zh ? cn : en
  const [fullAuthors, setFullAuthors] = useState(false)
  const [section, setSection] = useState('about')
  const pendingSection = useRef<string | null>(null)
  const [year, setYear] = useState<string | null>(null)
  const [leadOnly, setLeadOnly] = useState(false)
  const [correspondingOnly, setCorrespondingOnly] = useState(false)
  const [page, setPage] = useState(1)
  const publicationsHeading = useRef<HTMLHeadingElement>(null)
  const filteredPapers = papers.filter(paper => {
    if (year && !paper.date.startsWith(year)) return false
    if (!leadOnly && !correspondingOnly) return true
    const lead = paper.authors.startsWith('Zihan Guo,') || paper.coFirstAuthors?.includes('Zihan Guo')
    return (leadOnly && lead) || (correspondingOnly && paper.correspondingAuthors?.includes('Zihan Guo'))
  })
  const pageCount = Math.ceil(filteredPapers.length / papersPerPage)
  const firstIndex = (page - 1) * papersPerPage
  const visiblePapers = filteredPapers.slice(firstIndex, firstIndex + papersPerPage)
  function goToPage(nextPage: number) {
    if (nextPage === page) return
    setPage(nextPage)
    publicationsHeading.current?.focus({ preventScroll: true })
    publicationsHeading.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
  const biography = t('Biography', '个人简介')
  const highlight = t('Highlight', '精选工作')
  const allPublications = t('All Publications', '全部论文')
  const links = [
    ['about', biography], ['selected-papers', highlight],
    ['all-publications', allPublications], ['experience', t('Experience', '履历')]
  ]
  useEffect(() => {
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
    document.title = zh ? '郭子晗 · 学术主页' : 'Zihan Guo · Academic Homepage'
    try { localStorage.setItem('profile-language', zh ? 'zh' : 'en') } catch {}
  }, [zh])
  useLayoutEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1))
    anchor?.scrollIntoView({ behavior: 'instant' })
  }, [])
  useEffect(() => {
    const ids = ['about', 'selected-papers', 'all-publications', 'experience']
    const update = () => {
      const threshold = Math.min(innerHeight * 0.2, 120)
      const active = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
        ? 'experience'
        : ids.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold).at(-1) ?? 'about'
      if (pendingSection.current && pendingSection.current !== active) return
      pendingSection.current = null
      setSection(active)
    }
    const resumeTracking = () => {
      pendingSection.current = null
      update()
    }
    window.addEventListener('scroll', update, { passive: true })
    const onHistoryChange = () => {
      if (pendingSection.current !== window.location.hash.slice(1)) resumeTracking()
    }
    window.addEventListener('popstate', onHistoryChange)
    window.addEventListener('wheel', resumeTracking, { passive: true })
    window.addEventListener('touchstart', resumeTracking, { passive: true })
    window.addEventListener('keydown', resumeTracking)
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(document.querySelector('main')!)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('popstate', onHistoryChange)
      window.removeEventListener('wheel', resumeTracking)
      window.removeEventListener('touchstart', resumeTracking)
      window.removeEventListener('keydown', resumeTracking)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <>
    <a className="skip" href="#about">{t('Skip to content', '跳到正文')}</a>
    <div className="profile-layout" id="home">
      <aside className="profile-rail" aria-label={t('Profile', '个人资料')}>
        <div className="profile-card">
          <img className="portrait" src="./zihan-guo.jpg" alt={t('Illustrated portrait of Zihan Guo', '郭子晗的插画肖像')} width="1250" height="1250"/>
          <div className="profile-name">
            <h1>{t('Zihan Guo', '郭子晗')}</h1>
            <p className="other-name" lang={zh ? 'en' : 'zh-CN'}>{t('郭子晗', 'Zihan Guo')}</p>
            <p className="profile-role">{t('PhD student', '博士研究生')}</p>
            <p className="profile-affiliations">{t('Sun Yat-sen University', '中山大学')}<br/>{t('Shanghai Innovation Institute', '上海创智学院')}</p>
          </div>
          <div className="profile-links">
            <a href={scholar} target="_blank" rel="noreferrer"><Icon name="scholar"/>Google Scholar</a>
            <a href="https://www.xiaohongshu.com/user/profile/5d9802b40000000001002d4c" target="_blank" rel="noreferrer" title={t('Rednote ID 459914169', '小红书号 459914169')}><Icon name="rednote"/>{t('Rednote', '小红书')}</a>
            <a href="https://github.com/ZihanGuo1024" target="_blank" rel="noreferrer"><Icon name="github"/>GitHub</a>
            <a href="https://huggingface.co/SII-ZihanGuo" target="_blank" rel="noreferrer"><Icon name="hf"/>Hugging Face</a>
            <a href="https://orcid.org/0000-0002-2401-9174" target="_blank" rel="noreferrer"><Icon name="orcid"/>ORCID</a>
          </div>
          <div className="addresses" id="contact">
            <EmailAddress address={email} zh={zh}/>
          </div>
        </div>
        <nav className="section-nav" aria-label={t('On this page', '页面导航')}>
          {links.map(([id,label]) => <a key={id} href={'#' + id} onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            pendingSection.current = id === section ? null : id
            setSection(id)
          }} aria-current={section === id ? 'location' : undefined}>{label}</a>)}
        </nav>
        <button className="lang" onClick={() => setZh(!zh)} aria-label={t('切换到中文', 'Switch to English')}>{t('中文', 'English')}</button>
      </aside>
      <main className="reading-column">
      <section id="about" className="about content-section">
        <div className="bio" id="research">
          <h2>{biography}<span>.</span></h2>
          {zh ? <p>
            我在中山大学智能工程学院攻读博士学位，导师为<a href="https://www.intsys-lab.com/#/peopledetail?id=11">由林麟老师</a>，并自 2025 年 9 月起在上海创智学院接受联合培养，师从<a href="https://wnzhang.net/">张伟楠老师</a>。2026 年 10 月起，我在上海交通大学 APEX 数据与知识管理实验室访问，研究物理智能与大模型智能体。2023 年，我获得中山大学交通工程专业学士学位，本科导师同为由林麟老师。
          </p> : <p>
            I am a PhD student in the School of Intelligent Systems Engineering at Sun Yat-sen University, advised by <a href="https://www.intsys-lab.com/#/peopledetail?id=11">Prof. Linlin You</a>, and have pursued joint doctoral training at Shanghai Innovation Institute under the supervision of <a href="https://wnzhang.net/">Prof. Weinan Zhang</a> since September 2025. Since October 2026, I have been a visiting scholar at Shanghai Jiao Tong University’s APEX Data &amp; Knowledge Management Lab, where I study Physical AI and LLM Agents. I earned my bachelor’s degree in Transportation Engineering from Sun Yat-sen University in 2023, also under Prof. You’s supervision.
          </p>}
          <ul className="interests" aria-label={t('Research interests', '研究方向')}>
            <li lang="en">Agents</li><li lang="en">Physical AI</li>
          </ul>
        </div>
      </section>
      <section id="publications" className="works">
        <section id="selected-papers" className="selection" aria-labelledby="selected-heading">
          <div className="section-head"><h2 id="selected-heading">{highlight}<span>.</span></h2></div>
          <div className="selected-grid">{papers.filter(paper => paper.highlight).map(paper => <SelectedPaper key={paper.url} paper={paper} zh={zh}/>)}</div>
        </section>
        <div className="section-head" id="all-publications"><h2 ref={publicationsHeading} tabIndex={-1}>{allPublications}<span>.</span></h2></div>
        <div className="publication-controls">
          <div className="publication-toolbar">
            <div className="year-filters" role="group" aria-label={t('Filter publications by year', '按年份筛选论文')}>
              <button aria-pressed={year === null} onClick={() => { setYear(null); setPage(1) }}>{t('All', '全部')} · {papers.length}</button>
              {publicationYears.map(value =>
                <button key={value} aria-pressed={year === value} onClick={() => { setYear(value); setPage(1) }}>{value}</button>)}
            </div>
            <button type="button" role="switch" aria-checked={fullAuthors} className="author-switch" onClick={() => setFullAuthors(value => !value)}>
              {t('Full author lists', '完整署名')}<span aria-hidden="true" className="switch-track"/>
            </button>
          </div>
          <div className="authorship-row">
            <p className="author-key"><span><b aria-hidden="true">*</b> {t('Co-first author', '共同第一作者')}</span><span><b aria-hidden="true">✉</b> {t('Corresponding author', '通讯作者')}</span></p>
            <div className="author-options" role="group" aria-label={t('Authorship', '作者署名')}>
            <label><input type="checkbox" checked={leadOnly} onChange={e => { setLeadOnly(e.target.checked); setPage(1) }}/>{t('First or co-first author', '第一或共同第一作者')}</label>
            <label><input type="checkbox" checked={correspondingOnly} onChange={e => { setCorrespondingOnly(e.target.checked); setPage(1) }}/>{t('Corresponding author', '通讯作者')}</label>
            </div>
          </div>
        </div>
        {visiblePapers.map(paper => <Publication key={paper.url} paper={paper} zh={zh} fullAuthors={fullAuthors}/>)}
        {filteredPapers.length === 0 && <p className="results-note" role="status">{t('No papers match this year and author role.', '这个年份没有符合所选署名角色的论文。')}</p>}
        {pageCount > 1 && <nav className="pagination" aria-label={t('Publication pages', '论文分页')}>
          <button type="button" aria-label={t('Previous page', '上一页')} disabled={page === 1} onClick={() => goToPage(page - 1)}>←</button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map(number =>
            <button type="button" key={number} aria-label={t('Page ' + number, '第 ' + number + ' 页')} aria-current={number === page ? 'page' : undefined} onClick={() => goToPage(number)}>{number}</button>)}
          <button type="button" aria-label={t('Next page', '下一页')} disabled={page === pageCount} onClick={() => goToPage(page + 1)}>→</button>
        </nav>}
      </section>
      <Resume zh={zh}/>
      <footer id="footer">
        <div className="footer-signature">
          <span>© 2026 {t('Zihan Guo', '郭子晗')}</span>
          <LemonShell zh={zh}/>
        </div>
        <VisitorStats zh={zh}/>
        <a href="#home">{t('Back to top', '返回顶部')} ↑</a>
      </footer>
      </main>
    </div>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
