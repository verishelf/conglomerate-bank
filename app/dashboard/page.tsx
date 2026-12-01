'use client'

import { useMemo, useState } from 'react'

const ranges = ['1M', '3M', '1Y', '3Y', 'ALL']
const chartData: Record<string, number[]> = {
  '1M': [38, 42, 40, 48, 46, 54, 57, 62, 60, 67, 70, 74],
  '3M': [32, 40, 38, 45, 48, 44, 53, 57, 55, 66, 70, 78],
  '1Y': [24, 30, 27, 36, 34, 42, 40, 51, 48, 61, 63, 76],
  '3Y': [18, 25, 22, 31, 29, 40, 37, 49, 46, 60, 58, 76],
  ALL: [12, 20, 18, 27, 25, 38, 34, 48, 46, 58, 64, 76],
}

const holdings = [
  { name: 'Global quality equities', type: 'Equities', value: '$4,820,400', share: '42%', color: '#c7a86b' },
  { name: 'Strategic fixed income', type: 'Fixed income', value: '$2,645,700', share: '23%', color: '#6f9273' },
  { name: 'Private markets', type: 'Alternatives', value: '$1,955,300', share: '17%', color: '#a6b58c' },
  { name: 'Liquidity reserve', type: 'Cash', value: '$1,150,100', share: '10%', color: '#4e6d5d' },
  { name: 'Real assets', type: 'Real assets', value: '$920,500', share: '8%', color: '#d6c38e' },
]

export default function DashboardPage() {
  const [range, setRange] = useState('1Y')
  const [showValues, setShowValues] = useState(true)
  const [notice, setNotice] = useState('')
  const points = useMemo(() => chartData[range].map((value, index) => `${index * 9.1},${100 - value}`).join(' '), [range])

  return (
    <main className="client-shell">
      <header className="client-header">
        <a className="wordmark" href="/"><span className="mark"><i /><i /><i /></span><span>CONGLOMERATE BANK</span></a>
        <nav className="client-nav"><a className="active" href="/dashboard">Portfolio</a><a href="/accounts">Accounts</a><a href="/insights">Insights</a></nav>
        <div className="client-user"><span className="status-dot" /> A. Morgan <button onClick={() => setNotice('Your secure session is active.')}>⌄</button></div>
      </header>
      <div className="client-body">
        <div className="client-topline"><div><p className="client-eyebrow">CONGLOMERATE / PRIVATE CLIENT VIEW</p><h1>Good morning, Alexander.</h1><p className="client-muted">Here is your consolidated wealth view as of 01 December 2026.</p></div><div className="client-actions"><button className="outline-small" onClick={() => setShowValues(!showValues)}>{showValues ? 'Hide values' : 'Show values'}</button><button className="gold-small" onClick={() => setNotice('Secure report preparation has started.')}>Download report ↘</button></div></div>
        <div className="portfolio-hero"><div><span className="card-label">TOTAL PORTFOLIO VALUE <i>USD</i></span><strong>{showValues ? '$11,492,000' : '••••••••'}</strong><span className="positive">↑ 8.4% <small>since 01 Jan 2026</small></span></div><div className="hero-meta"><span>Risk profile</span><strong>Balanced growth</strong><span>Last rebalance</span><strong>14 Oct 2026</strong></div><div className="hero-orbit-small" /></div>
        <section className="dashboard-grid"><div className="dashboard-panel performance-panel"><div className="panel-heading"><div><span className="card-label">PERFORMANCE</span><h2>Steady, by design.</h2></div><div className="range-tabs">{ranges.map((item) => <button className={range === item ? 'selected' : ''} onClick={() => setRange(item)} key={item}>{item}</button>)}</div></div><div className="chart-legend"><span>Portfolio value</span><strong>{showValues ? '$11.49m' : '••••'}</strong><span className="positive">+8.4%</span></div><div className="chart-wrap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Portfolio performance chart"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c7a86b" stopOpacity=".25" /><stop offset="100%" stopColor="#c7a86b" stopOpacity="0" /></linearGradient></defs><polygon points={`0,100 ${points} 100,100`} fill="url(#fill)" /><polyline points={points} fill="none" stroke="#c7a86b" strokeWidth=".8" vectorEffect="non-scaling-stroke" /></svg><div className="chart-labels"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Dec</span></div></div></div><div className="dashboard-panel allocation-panel"><div className="panel-heading"><div><span className="card-label">ALLOCATION</span><h2>Capital at work.</h2></div><button className="more-button" onClick={() => setNotice('Allocation detail is available in your secure report.')}>↗</button></div><div className="allocation-content"><div className="donut"><span>100%<small>allocated</small></span></div><div className="legend-list">{holdings.map((holding) => <div className="legend-row" key={holding.name}><i style={{ background: holding.color }} /><span>{holding.name}</span><b>{holding.share}</b></div>)}</div></div></div></section>
        <section className="dashboard-panel holdings-panel"><div className="panel-heading"><div><span className="card-label">TOP HOLDINGS</span><h2>What is shaping the view.</h2></div><a className="panel-link" href="/accounts">View all positions ↗</a></div><div className="holdings-table"><div className="holding-head"><span>Holding</span><span>Type</span><span>Value</span><span>Day change</span></div>{holdings.slice(0, 4).map((holding, index) => <div className="holding-row" key={holding.name}><div><i className="holding-avatar">{index + 1}</i><span>{holding.name}</span></div><span>{holding.type}</span><strong>{showValues ? holding.value : '••••••'}</strong><span className="positive">+{[2.1, 0.8, 1.7, 0.2][index]}%</span></div>)}</div></section>
        <div className="client-footnote"><span>Secure client environment</span><span>Need a different view? <a href="/contact">Speak with your team ↗</a></span></div>
      </div>{notice && <button className="toast" onClick={() => setNotice('')}>{notice} <span>×</span></button>}
    </main>
  )
}
