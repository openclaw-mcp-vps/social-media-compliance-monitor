export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg tracking-tight">ComplianceWatch</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors">Start Free Trial</a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">Built for Financial Services &amp; HR Teams</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          Monitor Employee Social Posts<br />
          <span className="text-[#58a6ff]">Before They Become Violations</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-2xl mx-auto mb-10">
          AI scans your team&apos;s social media in real time, flags compliance risks, and alerts HR before a post becomes a regulatory nightmare.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base">Get Started — $18/mo</a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors text-base">See How It Works</a>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["Real-time scanning","AI violation detection","Role-based access","Automated alerts","Audit-ready reports","Multi-platform support"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple, Transparent Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-bold text-xl">Pro Plan</span>
            <span className="bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-2 py-1 rounded">POPULAR</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-white">$18</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              "Up to 50 monitored employees",
              "LinkedIn, Twitter/X, Facebook",
              "AI compliance analysis",
              "Instant violation alerts",
              "Audit trail & PDF reports",
              "Team dashboard & roles",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5 font-bold">✓</span>{item}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full text-center bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors">Start Free Trial</a>
          <p className="text-center text-[#8b949e] text-xs mt-3">No credit card required · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">Which social platforms do you monitor?</h3>
            <p className="text-[#8b949e] text-sm">ComplianceWatch connects to LinkedIn, Twitter/X, and Facebook. We scan public posts and, where authorized, semi-public content linked to employee profiles you add to your account.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">How does the AI detect compliance violations?</h3>
            <p className="text-[#8b949e] text-sm">Our AI is trained on SEC, FINRA, GDPR, and common HR policy frameworks. It flags posts containing insider information, discriminatory language, unauthorized disclosures, and brand-risk content — then routes alerts to the right team member.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">Is employee monitoring legal?</h3>
            <p className="text-[#8b949e] text-sm">ComplianceWatch only monitors publicly visible posts. We recommend pairing the tool with a clear social media policy that employees acknowledge. We provide a policy template to help you stay compliant with local labor laws.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} ComplianceWatch. All rights reserved.</p>
      </footer>
    </main>
  );
}
