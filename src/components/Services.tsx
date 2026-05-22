const cardBgs: Record<string, { svg: string; tint: string }> = {
  Bookkeeping: {
    tint: 'rgba(59,130,246,0.12)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.18' stroke='%2393c5fd' stroke-width='1'%3E%3Cline x1='0' y1='40' x2='260' y2='40'/%3E%3Cline x1='0' y1='80' x2='260' y2='80'/%3E%3Cline x1='0' y1='120' x2='260' y2='120'/%3E%3Cline x1='0' y1='160' x2='260' y2='160'/%3E%3C/g%3E%3Cg opacity='0.13' fill='%2393c5fd' font-size='11' font-family='monospace'%3E%3Ctext x='10' y='35'%3E1,240.00%3C/text%3E%3Ctext x='130' y='35'%3E3,890.50%3C/text%3E%3Ctext x='10' y='75'%3E780.25%3C/text%3E%3Ctext x='130' y='75'%3E12,400.00%3C/text%3E%3Ctext x='10' y='115'%3E560.00%3C/text%3E%3Ctext x='130' y='115'%3E8,750.75%3C/text%3E%3Ctext x='10' y='155'%3E2,100.00%3C/text%3E%3Ctext x='130' y='155'%3E4,320.00%3C/text%3E%3C/g%3E%3Ccircle cx='220' cy='30' r='28' fill='none' stroke='%2393c5fd' stroke-width='0.8' stroke-opacity='0.15'/%3E%3Ccircle cx='220' cy='30' r='18' fill='none' stroke='%2393c5fd' stroke-width='0.8' stroke-opacity='0.1'/%3E%3C/svg%3E")`,
  },
  Accounting: {
    tint: 'rgba(99,102,241,0.12)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.2'%3E%3Crect x='20' y='100' width='28' height='80' rx='3' fill='%23818cf8'/%3E%3Crect x='60' y='60' width='28' height='120' rx='3' fill='%23818cf8'/%3E%3Crect x='100' y='80' width='28' height='100' rx='3' fill='%236366f1'/%3E%3Crect x='140' y='40' width='28' height='140' rx='3' fill='%23818cf8'/%3E%3Crect x='180' y='70' width='28' height='110' rx='3' fill='%236366f1'/%3E%3Crect x='220' y='90' width='28' height='90' rx='3' fill='%23818cf8'/%3E%3C/g%3E%3Cpolyline points='20,140 60,100 100,120 140,60 180,85 250,50' fill='none' stroke='%23a5b4fc' stroke-width='1.5' stroke-opacity='0.25' stroke-dasharray='4,3'/%3E%3C/svg%3E")`,
  },
  'Tax Preparation': {
    tint: 'rgba(20,184,166,0.12)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.18' stroke='%235eead4' fill='none'%3E%3Crect x='60' y='20' width='140' height='170' rx='8' stroke-width='1.2'/%3E%3Cline x1='80' y1='60' x2='180' y2='60' stroke-width='1'/%3E%3Cline x1='80' y1='85' x2='180' y2='85' stroke-width='1'/%3E%3Cline x1='80' y1='110' x2='180' y2='110' stroke-width='1'/%3E%3Cline x1='80' y1='135' x2='150' y2='135' stroke-width='1'/%3E%3Crect x='80' y='148' width='14' height='14' rx='2' stroke-width='1'/%3E%3Crect x='104' y='148' width='14' height='14' rx='2' stroke-width='1'/%3E%3C/g%3E%3Ctext x='73' y='48' font-size='10' fill='%235eead4' opacity='0.2' font-family='monospace'%3EFORM 1040%3C/text%3E%3Ctext x='155' y='168' font-size='18' fill='%235eead4' opacity='0.15' font-family='monospace'%3E%24%3C/text%3E%3C/svg%3E")`,
  },
  'Payroll Services': {
    tint: 'rgba(234,179,8,0.10)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.15' fill='%23fde68a' font-family='Georgia,serif'%3E%3Ctext x='15' y='55' font-size='38'%3E%24%3C/text%3E%3Ctext x='100' y='40' font-size='22'%3E%24%3C/text%3E%3Ctext x='185' y='65' font-size='30'%3E%24%3C/text%3E%3Ctext x='55' y='120' font-size='24'%3E%24%3C/text%3E%3Ctext x='155' y='130' font-size='18'%3E%24%3C/text%3E%3Ctext x='210' y='150' font-size='26'%3E%24%3C/text%3E%3Ctext x='30' y='175' font-size='16'%3E%24%3C/text%3E%3Ctext x='120' y='180' font-size='32'%3E%24%3C/text%3E%3C/g%3E%3Ccircle cx='195' cy='45' r='35' fill='none' stroke='%23fde68a' stroke-width='0.8' stroke-opacity='0.12'/%3E%3Ccircle cx='195' cy='45' r='22' fill='none' stroke='%23fde68a' stroke-width='0.8' stroke-opacity='0.08'/%3E%3C/svg%3E")`,
  },
  'Financial Reporting': {
    tint: 'rgba(16,185,129,0.12)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.15' stroke='%236ee7b7' fill='none'%3E%3Cline x1='20' y1='180' x2='240' y2='180' stroke-width='1'/%3E%3Cline x1='20' y1='20' x2='20' y2='180' stroke-width='1'/%3E%3Cpolyline points='20,150 60,110 100,130 140,70 180,50 220,30' stroke='%2334d399' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='220' cy='30' r='4' fill='%2334d399' stroke='none' opacity='0.4'/%3E%3Ccircle cx='140' cy='70' r='3' fill='%2334d399' stroke='none' opacity='0.3'/%3E%3Ccircle cx='60' cy='110' r='3' fill='%2334d399' stroke='none' opacity='0.3'/%3E%3C/g%3E%3Cg opacity='0.08' stroke='%236ee7b7' stroke-width='0.5'%3E%3Cline x1='20' y1='140' x2='240' y2='140'/%3E%3Cline x1='20' y1='100' x2='240' y2='100'/%3E%3Cline x1='20' y1='60' x2='240' y2='60'/%3E%3C/g%3E%3C/svg%3E")`,
  },
  'Business Advisory': {
    tint: 'rgba(168,85,247,0.12)',
    svg: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='200' viewBox='0 0 260 200'%3E%3Crect width='260' height='200' fill='none'/%3E%3Cg opacity='0.18' fill='%23c4b5fd' stroke='none'%3E%3Crect x='10' y='90' width='30' height='110'/%3E%3Crect x='50' y='60' width='40' height='140'/%3E%3Crect x='100' y='40' width='50' height='160'/%3E%3Crect x='160' y='70' width='35' height='130'/%3E%3Crect x='205' y='100' width='45' height='100'/%3E%3C/g%3E%3Cg opacity='0.12' fill='none' stroke='%23c4b5fd' stroke-width='0.6'%3E%3Crect x='10' y='90' width='30' height='110'/%3E%3Crect x='50' y='60' width='40' height='140'/%3E%3Crect x='100' y='40' width='50' height='160'/%3E%3Crect x='160' y='70' width='35' height='130'/%3E%3Crect x='205' y='100' width='45' height='100'/%3E%3Crect x='15' y='70' width='20' height='20'/%3E%3Crect x='55' y='40' width='30' height='20'/%3E%3Crect x='110' y='20' width='30' height='20'/%3E%3C/g%3E%3C/svg%3E")`,
  },
}

const services = [
  {
    icon: '📒',
    title: 'Bookkeeping',
    description: 'Accurate, up-to-date records of every transaction. Monthly reconciliations, expense tracking, and clean books ready for tax season.',
    features: ['Bank reconciliation', 'Expense categorization', 'Monthly reports', 'Accounts payable/receivable'],
  },
  {
    icon: '📊',
    title: 'Accounting',
    description: 'Full-service accounting with financial statements, cash flow analysis, and strategic insights to drive smarter business decisions.',
    features: ['Financial statements', 'Cash flow analysis', 'Budget planning', 'GAAP compliance'],
  },
  {
    icon: '📋',
    title: 'Tax Preparation',
    description: 'Minimize your tax liability with expert preparation for individuals, small businesses, LLCs, and corporations.',
    features: ['Business & personal returns', 'Tax planning strategy', 'IRS representation', 'Multi-state filings'],
  },
  {
    icon: '💼',
    title: 'Payroll Services',
    description: 'Accurate, on-time payroll processing with full compliance. Direct deposit, tax filings, and W-2 preparation handled for you.',
    features: ['Direct deposit setup', 'Payroll tax filings', 'W-2 & 1099 processing', 'HR compliance'],
  },
  {
    icon: '📈',
    title: 'Financial Reporting',
    description: 'Clear, actionable financial reports that give you a real-time picture of your business health and profitability.',
    features: ['P&L statements', 'Balance sheets', 'Custom dashboards', 'KPI tracking'],
  },
  {
    icon: '🏢',
    title: 'Business Advisory',
    description: 'Go beyond numbers with strategic financial guidance for growth, restructuring, financing, and exit planning.',
    features: ['Growth strategy', 'Cash flow forecasting', 'Entity structuring', 'Merger & acquisition support'],
  },
]

const bgPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cdefs%3E%3Cpattern id='g' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0 0h80v80H0z' fill='none'/%3E%3Ccircle cx='40' cy='40' r='1' fill='%23ffffff' fill-opacity='0.07'/%3E%3Cpath d='M0 40h80M40 0v80' stroke='%23ffffff' stroke-width='0.4' stroke-opacity='0.06'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='80' height='80' fill='url(%23g)'/%3E%3C/svg%3E")`

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #0f2744 70%, #0f172a 100%)',
      }}
    >
      {/* SVG grid pattern overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: bgPattern }} />

      {/* Glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-5">
            Comprehensive Financial Services
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From day-to-day bookkeeping to long-term financial strategy — we cover every aspect of your business finances.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => {
            const bg = cardBgs[service.title]
            return (
              <div
                key={service.title}
                className="rounded-2xl p-8 border border-white/10 hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden"
                style={{
                  background: bg.tint,
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 4px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
                }}
              >
                {/* Card background illustration */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 opacity-100 group-hover:opacity-60"
                  style={{
                    backgroundImage: bg.svg,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right bottom',
                    backgroundSize: '65%',
                  }}
                />

                {/* Dark overlay so text stays readable */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-4xl mb-5">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-200">
                        <span className="w-4 h-4 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-xs flex-shrink-0 border border-blue-400/30">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
