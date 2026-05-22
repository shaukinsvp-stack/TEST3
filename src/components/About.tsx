const values = [
  { icon: '🎯', title: 'Accuracy First', desc: 'Every number matters. We deliver precise, error-free financials you can rely on.' },
  { icon: '🔒', title: 'Confidential', desc: 'Your financial data is handled with the highest standards of security and discretion.' },
  { icon: '⚡', title: 'Responsive', desc: 'Questions answered within 24 hours. We\'re your financial partner, not just a vendor.' },
  { icon: '📅', title: 'Always On Time', desc: 'Deadlines are non-negotiable. We file on time, every time — no exceptions.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
              Built on Trust,{' '}
              <span className="text-blue-600">Driven by Results</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              SV Pro Accounting was founded with a simple mission: give small and mid-sized businesses access to the same quality financial expertise that large corporations rely on — without the big-firm price tag.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With over 15 years of combined experience across industries including real estate, retail, healthcare, and technology, our team brings deep expertise and genuine care to every client relationship.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-5">
              {values.map(v => (
                <div key={v.title} className="flex gap-3">
                  <span className="text-2xl flex-shrink-0">{v.icon}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{v.title}</div>
                    <div className="text-gray-500 text-sm mt-0.5">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-10 text-white shadow-2xl">
              <div className="font-display text-2xl font-bold mb-8">SV Pro Accounting</div>

              <div className="space-y-6">
                {[
                  { label: 'Client Satisfaction', value: 99, color: 'bg-cyan-400' },
                  { label: 'On-Time Filing Rate', value: 100, color: 'bg-green-400' },
                  { label: 'Tax Savings Delivered', value: 94, color: 'bg-yellow-400' },
                ].map(bar => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-blue-200">{bar.label}</span>
                      <span className="font-bold">{bar.value}%</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className={`h-full ${bar.color} rounded-full`} style={{ width: `${bar.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/20 grid grid-cols-3 gap-4 text-center">
                {[
                  { n: '500+', l: 'Clients' },
                  { n: '15+', l: 'Years' },
                  { n: 'CPA', l: 'Certified' },
                ].map(s => (
                  <div key={s.l}>
                    <div className="text-2xl font-bold">{s.n}</div>
                    <div className="text-blue-300 text-xs mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative dots */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-100 rounded-full -z-10" />
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-indigo-100 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
