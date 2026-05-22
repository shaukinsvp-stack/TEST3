const reasons = [
  {
    icon: '🏆',
    title: 'CPA-Certified Experts',
    desc: 'Our team holds active CPA certifications and stays current with every IRS regulation, tax code change, and accounting standard.',
  },
  {
    icon: '🤝',
    title: 'Dedicated Account Manager',
    desc: 'You\'ll have one consistent point of contact who knows your business inside and out — no call centers, no hand-offs.',
  },
  {
    icon: '💰',
    title: 'Transparent Flat-Rate Pricing',
    desc: 'No surprise invoices. We offer clear monthly pricing based on your business size. Know exactly what you\'re paying before you sign.',
  },
  {
    icon: '☁️',
    title: 'Cloud-Based & Paperless',
    desc: 'Access your financial data anytime, anywhere. We work seamlessly with QuickBooks, Xero, FreshBooks, and more.',
  },
  {
    icon: '⚖️',
    title: 'IRS Audit Support',
    desc: 'If you ever face an audit, we stand with you — providing full representation and the documentation needed to protect your business.',
  },
  {
    icon: '🚀',
    title: 'Scalable as You Grow',
    desc: 'From startup to enterprise, our services scale with your business. No need to switch accountants as you grow.',
  },
]

const testimonials = [
  {
    name: 'Michael R.',
    role: 'Owner, Riverside Landscaping',
    text: 'SV Pro saved us thousands in taxes last year and finally got our books in order after years of chaos. Best investment we\'ve made.',
  },
  {
    name: 'Sarah T.',
    role: 'CEO, TechFlow Solutions',
    text: 'As a fast-growing startup, we needed an accounting partner who could keep up. SV Pro has been exceptional from day one.',
  },
  {
    name: 'James L.',
    role: 'Real Estate Investor',
    text: 'I manage 12 properties and SV Pro handles all the financials. Their reporting is clear, timely, and always accurate.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-5">
            The SV Pro Difference
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Hundreds of businesses trust SV Pro Accounting. Here's what sets us apart.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {reasons.map(r => (
            <div key={r.title} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-colors">
              <div className="text-3xl mb-4">{r.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{r.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="border-t border-white/10 pt-16">
          <h3 className="text-center text-2xl font-bold text-white mb-10">What Our Clients Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-7">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
