export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SV</span>
              </div>
              <span className="font-bold text-white text-lg">SV Pro Accounting</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Professional accounting and bookkeeping services that help businesses of all sizes manage their finances with confidence.
            </p>
            <div className="flex gap-3 mt-5">
              {['LinkedIn', 'Facebook', 'Twitter'].map(s => (
                <a key={s} href="#" className="w-9 h-9 bg-white/5 hover:bg-blue-600 rounded-lg flex items-center justify-center text-xs transition-colors">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2">
              {['Bookkeeping', 'Accounting', 'Tax Preparation', 'Payroll', 'Financial Reporting', 'Business Advisory'].map(s => (
                <li key={s}>
                  <a href="#services" className="text-sm hover:text-blue-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {['About Us', 'Why Choose Us', 'Contact', 'Free Consultation'].map(s => (
                <li key={s}>
                  <a href="#" className="text-sm hover:text-blue-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
            <div className="text-sm">
              <div className="text-white font-medium mb-1">📞 +1 (555) 123-4567</div>
              <div className="text-sm">hello@svproaccounting.com</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>© {year} SV Pro Accounting. All rights reserved.</span>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#" className="hover:text-blue-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
