import type { ReactNode } from 'react'

type Text<T = string> = readonly [english: T, chinese: T]
type Entry = { title: Text; detail: Text<ReactNode> }

const weinanZhang: Text<ReactNode> = [
  <a href="https://wnzhang.net/">Prof. Weinan Zhang</a>,
  <a href="https://wnzhang.net/">张伟楠老师</a>
]
const linlinYou: Text<ReactNode> = [
  <a href="https://www.intsys-lab.com/#/peopledetail?id=11">Prof. Linlin You</a>,
  <a href="https://www.intsys-lab.com/#/peopledetail?id=11">由林麟老师</a>
]

const experience: (Entry & { date: Text })[] = [
  {
    date: ['Oct 2026 – present', '2026 年 10 月至今'],
    title: ['Shanghai Jiao Tong University · School of Computer Science · APEX Lab', '上海交通大学计算机学院 · APEX 数据与知识管理实验室'],
    detail: [
      <>Visiting scholar · {weinanZhang[0]}</>,
      <>访问学者 · {weinanZhang[1]}</>
    ]
  },
  {
    date: ['Sep 2025 – present', '2025 年 9 月至今'],
    title: ['Shanghai Innovation Institute', '上海创智学院'],
    detail: [
      <>Joint doctoral training · Advisor: {weinanZhang[0]}</>,
      <>联合培养博士研究生 · 导师：{weinanZhang[1]}</>
    ]
  },
  {
    date: ['Sep 2023 – present', '2023 年 9 月至今'],
    title: ['Sun Yat-sen University', '中山大学'],
    detail: [
      <>Integrated master’s–doctoral program in Electronic Information, School of Intelligent Systems Engineering · Advisor: {linlinYou[0]}</>,
      <>智能工程学院，电子信息专业，硕博连读 · 导师：{linlinYou[1]}</>
    ]
  },
  {
    date: ['Sep 2019 – Jun 2023', '2019 年 9 月至 2023 年 6 月'],
    title: ['Sun Yat-sen University', '中山大学'],
    detail: [
      <>Undergraduate degree in Transportation Engineering, School of Intelligent Systems Engineering · Advisor: {linlinYou[0]}</>,
      <>智能工程学院，交通工程专业，本科 · 导师：{linlinYou[1]}</>
    ]
  }
]

const projects: Entry[] = [
  {
    title: ['Mechanisms of collaborative evolution in decentralized multi-agent systems', '去中心化多智能体协同演进机制研究'],
    detail: ['NSFC Young Student Basic Research Program (Doctoral Students)', '国家自然科学基金青年学生基础研究项目（博士研究生）']
  },
  {
    title: ['Theory and service applications of globally guided personalized travel using federated learning', '基于联邦学习的全局引导个性化出行理论与服务应用研究'],
    detail: ['National Undergraduate Training Program for Innovation and Entrepreneurship', '国家级大学生创新创业训练计划项目']
  }
]

type Patent = { publication: string; date: string; title: Text; firstInventor?: boolean }

const patents: Patent[] = [
  {
    publication: 'CN114330742B', date: '2025-09-09',
    title: ['A federated learning system based on crowdsourcing and incentive mechanisms', '一种基于众包方式和激励机制的联邦学习系统']
  },
  {
    publication: 'CN120509458A', date: '2025-08-19', firstInventor: true,
    title: ['A method and system for mutual distillation of large and small models across devices, edge servers and the cloud in autonomous transportation', '面向自主式交通端边云协同的大小模型互蒸馏方法及系统']
  },
  {
    publication: 'CN115713113B', date: '2025-07-15',
    title: ['Federated learning with adaptive aggregation: system, method, apparatus and storage medium', '一种自适应聚合的联邦学习系统、方法、装置及存储介质']
  },
  {
    publication: 'CN115841160B', date: '2025-07-15',
    title: ['Microservice-based federated learning for crowdsourcing: method, system, apparatus and medium', '面向众包的微服务化联邦学习方法、系统、装置及介质']
  },
  {
    publication: 'CN115499307B', date: '2025-07-08',
    title: ['Deploying federated learning at the edge: system architecture, method, apparatus and storage medium', '面向边缘联邦学习部署系统架构、方法、装置及存储介质']
  },
  {
    publication: 'CN115619057B', date: '2025-07-08',
    title: ['A safe personalized travel recommendation system based on federated learning and area avoidance', '一种基于联邦学习和区域规避的安全个性化出行推荐系统']
  },
  {
    publication: 'CN114037089B', date: '2025-07-01',
    title: ['Asynchronous federated learning in heterogeneous settings: method, apparatus and storage medium', '一种面向异质场景的异步联邦学习方法、装置及存储介质']
  },
  {
    publication: 'CN114861931B', date: '2025-04-08', firstInventor: true,
    title: ['Asynchronous federated learning with a decoupled front end and back end: method, system, apparatus and storage medium', '前后端分离的异步联邦学习方法、系统、装置及存储介质']
  }
]

const honors: [string, Text][] = [
  ['2025.12',['National Scholarship for Doctoral Students','博士研究生国家奖学金']],
  ['2025.12',['President’s Scholarship, Sun Yat-sen University','中山大学校长奖学金']],
  ['2023.06',['Outstanding Undergraduate Thesis, Sun Yat-sen University','中山大学优秀本科毕业论文']],
  ['2021.12',['National Scholarship for Undergraduate Students','本科生国家奖学金']],

]
export function Resume({ zh }: { zh: boolean }) {
  const render = (pair: Text<ReactNode>) => pair[zh ? 1 : 0]
  return <section id="experience" className="content-section cv">
    <h2>{zh ? '履历' : 'Experience'}<span>.</span></h2>
    <h3>{zh ? '教育与访问经历' : 'Education & academic visits'}</h3>
    <ol className="timeline">{experience.map(row => <li key={row.date[0]}>
      <span className="cv-date">{render(row.date)}</span>
      <div><h4>{render(row.title)}</h4><p>{render(row.detail)}</p></div>
    </li>)}</ol>
    <details open><summary>{zh ? '主持项目' : 'Projects led'}</summary>
      <ul>{projects.map(row => <li className="cv-item" key={row.title[0]}>
        <span className="cv-date">{zh ? '主持' : 'Project lead'}</span>
        <div><h4>{render(row.title)}</h4><p>{render(row.detail)}</p></div>
      </li>)}</ul>
    </details>
    <details open><summary>{zh ? '荣誉与奖学金' : 'Honors & scholarships'}</summary><ul>{honors.map(([date,title]) =>
        <li className="cv-item" key={title[0]}><time className="cv-date" dateTime={date.replace('.', '-')}>{new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(date.replace('.', '-') + '-01T00:00:00Z'))}</time><h4>{render(title)}</h4></li>)}</ul></details>
    <details open id="patents"><summary>{zh ? '专利' : 'Patents'} · {patents.length}</summary>
      <ul>{patents.map(patent => <li className="cv-item" key={patent.publication}>
        <time className="cv-date" dateTime={patent.date}>{patent.date}</time>
        <div><h4>{render(patent.title)}</h4><p>
          <a href={`https://patents.google.com/patent/${patent.publication}/${zh ? 'zh' : 'en'}`} target="_blank" rel="noreferrer">{patent.publication} ↗</a>
          {' · '}{patent.publication.endsWith('B') ? render(['Grant', '授权公告']) : render(['Published application', '申请公开'])}
          {' · '}{patent.firstInventor ? render(['First inventor', '第一发明人']) : render(['Co-inventor', '共同发明人'])}
        </p></div>
      </li>)}</ul>
    </details>
  </section>
}
