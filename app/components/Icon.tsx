type IconName = 'banking' | 'investments' | 'lending' | 'business' | 'dashboard' | 'accounts' | 'insights' | 'support' | 'shield' | 'arrow' | 'chevron' | 'plus' | 'lock' | 'globe' | 'chart'

export default function Icon({ name, size = 24, stroke = 'currentColor', className = '' }: { name: IconName; size?: number; stroke?: string; className?: string }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, className: `ui-icon ${className}`, 'aria-hidden': true }
  const paths: Record<IconName, React.ReactNode> = {
    banking: <><path d="M3 10.5h18" /><path d="M4.5 10.5V20M9 10.5V20M15 10.5V20M19.5 10.5V20" /><path d="M2.5 20h19M12 3l9.5 5H2.5L12 3Z" /></>,
    investments: <><path d="M3 19.5h18" /><path d="M5 16l4-4 3 2 6-7" /><path d="M14.5 7H18v3.5" /></>,
    lending: <><path d="M4 19.5 19.5 4" /><path d="M7 4H4v3M17 20h3v-3" /><circle cx="7" cy="17" r="2.5" /><circle cx="17" cy="7" r="2.5" /></>,
    business: <><rect x="3.5" y="7" width="17" height="13" rx="1" /><path d="M8 7V4h8v3M3.5 12h17M10 12v2h4v-2" /></>,
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    accounts: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v10M15 9.5c-.7-.7-1.7-1-3-1-1.6 0-2.5.8-2.5 1.8 0 2.8 5.5 1.1 5.5 4 0 1.1-.9 2-2.7 2-1.3 0-2.4-.4-3.2-1.1" /></>,
    insights: <><path d="M4 18V9M9.5 18V5M15 18v-6M20 18V3" /><path d="M3 21h18" /></>,
    support: <><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><path d="M4 13h3v5H4zM17 13h3v5h-3z" /><path d="M17 19c-.9 1.2-2.3 2-4 2h-1" /></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.2 8.1-8 10-4.8-1.9-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    arrow: <><path d="M5 19 19 5M9 5h10v10" /></>,
    chevron: <path d="m7 9 5 5 5-5" />,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    lock: <><rect x="5" y="10" width="14" height="10" rx="1.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.3 2.5 3.4 5.5 3.4 9S14.3 18.5 12 21M12 3c-2.3 2.5-3.4 5.5-3.4 9s1.1 6.5 3.4 9" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 3-3 3 2 5-6" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}
