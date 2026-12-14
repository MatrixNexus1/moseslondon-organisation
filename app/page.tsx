"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Sparkles, Shirt,
  Cpu, HeartPulse, RadioTower, Wallet, ShieldCheck, Building2,
  Sprout, Globe2, Layers3, Send, CheckCircle2, Mail, MapPin,
  Linkedin, Instagram, Facebook, Plus, Minus
} from "lucide-react";

type Business = {
  name: string;
  short: string;
  description: string;
  image: string;
  icon: typeof Shirt;
  accent: string;
  areas: string[];
  interests: string;
  website: string;
};

const businesses: Business[] = [
  {
    name: "Greenfoot Global Resources Ltd",
    short: "Technology, software, ISP & infrastructure.",
    description: "A group business focused on technology, software, internet service provision and infrastructure.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    icon: Globe2, accent: "#13b8a6",
    areas: ["SmartLab HMS Suite", "EcofiberX FTTH", "OneApp360", "ISP & Network Solutions"],
    interests: "Technology, software, internet service provision and infrastructure solutions.",
    website: "https://greenfoot.com.ng" 
  },
  {
    name: "MosesLondon Fashion",
    short: "Fashion, apparel & lifestyle.",
    description: "A fashion and lifestyle business focused on apparel, African fashion, corporate and casual wear, and export opportunities.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    icon: Shirt, accent: "#b5a0ff",
    areas: ["MosesLondon (ML)", "African Native Apparel", "Corporate & Casual Wear", "Export (Europe, USA & Beyond)"],
    interests: "Fashion, apparel, lifestyle and international fashion markets.",
    website: "https://pixel-to-clothing-store-du5h.vercel.app/"
  },
  {
    name: "MosesLondon Healthcare",
    short: "Healthcare & medical services.",
    description: "A healthcare business covering hospital and diagnostic services, occupational health, health insurance and medical technology.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    icon: HeartPulse, accent: "#13b8a6",
    areas: ["Hospital & Diagnostics", "Occupational Health (OCH)", "Health Insurance (CoverX)", "Medical Technology"],
    interests: "Healthcare delivery, diagnostics, occupational health, health insurance and medical technology.",
    website: ""
  },
  {
    name: "MosesLondon Technologies",
    short: "Technology, software & innovation.",
    description: "A technology and innovation business focused on enterprise software, cloud and SaaS solutions, digital platforms and IT consulting.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    icon: Cpu, accent: "#246bfd",
    areas: ["Enterprise Software", "Cloud & SaaS Solutions", "AI & Digital Solutions", "IT Consulting & Support"],
    interests: "Enterprise technology, software, cloud services, AI-enabled digital solutions and IT support.",
    website: ""
  },
  {
    name: "MosesLondon Real Estate",
    short: "Real estate & property development.",
    description: "A property business focused on residential and commercial property, estate development, facility management and real estate investment.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    icon: Building2, accent: "#f2b84b",
    areas: ["Residential & Commercial", "Estate Development", "Facility Management", "Real Estate Investment"],
    interests: "Property development, residential and commercial real estate, facilities and investment.",
    website: ""
  },
  {
    name: "MosesLondon Trade & Exports",
    short: "International trade & exports.",
    description: "An international trade business focused on export of African products, global sourcing, supply chain and logistics, and import and distribution.",
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85",
    icon: Layers3, accent: "#246bfd",
    areas: ["Export of African Products", "Global Sourcing & Trade", "Supply Chain & Logistics", "Import & Distribution"],
    interests: "International trade, sourcing, exports, logistics, import and distribution.",
    website: ""
  },
  {
    name: "MosesLondon Agribusiness",
    short: "Agriculture, agro processing & food.",
    description: "An agribusiness focused on crop production, agro processing, agribusiness supply chain, and food and commodity trade.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    icon: Sprout, accent: "#13b8a6",
    areas: ["Crop Production", "Agro Processing", "Agribusiness Supply Chain", "Food & Commodity Trade"],
    interests: "Agriculture, crop production, agro processing, food and commodity markets.",
    website: ""
  },
  {
    name: "Employee Insurance",
    short: "Employee health, life & welfare insurance.",
    description: "An employee insurance business focused on group life insurance, group health insurance, employee welfare plans and payroll-linked coverage.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    icon: ShieldCheck, accent: "#b5a0ff",
    areas: ["Group Life Insurance", "Group Health Insurance", "Employee Welfare Plans", "Payroll-Linked Coverage"],
    interests: "Employee health, life, welfare and workplace insurance coverage.",
    website: ""
  },
  {
    name: "Fintech / Corporate Bank",
    short: "Digital finance, payments & banking.",
    description: "A financial services business focused on corporate banking, payments and collections, loans and business finance, and wallet and investment services.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    icon: Wallet, accent: "#f2b84b",
    areas: ["Corporate Banking", "Payments & Collections", "Loans & Business Finance", "Wallet & Investment Services"],
    interests: "Digital finance, corporate banking, payments, collections and business finance.",
    website: ""
  },
  {
    name: "MosesLondon Investments",
    short: "Investments, holdings & ventures.",
    description: "An investment business focused on strategic investments, venture development, equity and partnership opportunities, and asset management.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    icon: Building2, accent: "#f2b84b",
    areas: ["Strategic Investments", "Venture Development", "Equity & Partnership", "Asset Management"],
    interests: "Strategic investments, ventures, partnerships, holdings and asset management.",
    website: ""
  }
];

const navItems = [
  ["About", "#about"], ["Businesses", "#businesses"], ["Our Group", "#group"],
  ["Our Vision", "#vision"], ["Updates", "#updates"], ["Contact", "#contact"]
];

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="MosesLondon Organisation home">
      <span className="brand-mark">ML<span>.</span></span>
      <span className="brand-copy"><strong>MOSESLONDON</strong><small>ORGANISATION</small></span>
    </a>
  );
}

export default function Home() {
  const [active, setActive] = useState<Business | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setFormError("");
    setSubmitted(true);
    form.reset();
  }

  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <Logo />
          <nav className={`desktop-nav ${mobileOpen ? "mobile-visible" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMobileOpen(false)}>Let&apos;s Connect <ArrowUpRight size={15} /></a>
          </nav>
          <button className="menu-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-grid" />
        <div className="hero-content page-width">
          <div className="eyebrow light"><span className="eyebrow-dot" /> A connected world of opportunity</div>
          <h1>Building Possibilities.<br /><em>Connecting Industries.</em><br />Creating the Future.</h1>
          <p className="hero-lede">An interconnected organisation bringing together innovation, technology, lifestyle, healthcare, finance, infrastructure and enterprise to create opportunities and deliver meaningful solutions.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#businesses">Explore our businesses <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#about">Discover our organisation <ArrowDown size={16} /></a>
          </div>
          <div className="hero-bottomline"><span>ONE ORGANISATION</span><span className="line" /><span>MULTIPLE INDUSTRIES</span><span className="line" /><span>SHARED AMBITION</span></div>
        </div>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-index">01 <span>/</span> 10</div>
      </section>

      <section className="intro-section section-pad" id="about">
        <div className="page-width intro-grid">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> Who we are</div>
            <h2 className="section-heading">Many perspectives.<br /><em>One shared direction.</em></h2>
          </div>
          <div className="intro-copy">
            <p className="large-copy">MosesLondon Organisation brings together businesses across diverse industries under one corporate identity.</p>
            <p>Our ecosystem is shaped around the belief that meaningful progress happens when ideas, expertise and opportunities connect. Each division has its own focus, while contributing to a broader vision of possibility.</p>
            <a className="text-link" href="#businesses">Discover our business divisions <ArrowRight size={17} /></a>
          </div>
        </div>
        <div className="page-width values-row">
          {["Innovation", "Excellence", "Integrity", "Customer commitment", "Sustainability", "Global perspective"].map((v, i) => (
            <div className="value-item" key={v}><span>0{i + 1}</span>{v}</div>
          ))}
        </div>
      </section>

      <section className="business-section section-pad" id="businesses">
        <div className="page-width">
          <div className="section-top">
            <div><div className="eyebrow light"><span className="eyebrow-dot" /> Our business divisions</div><h2 className="section-heading light-heading">Ten business divisions.<br /><em>One organisation.</em></h2></div>
            <p className="section-aside">A diverse portfolio of business interests, connected by a shared commitment to explore opportunities and create value.</p>
          </div>
          <div className="business-grid">
            {businesses.map((business, index) => {
              const Icon = business.icon;
              return (
                <button className="business-card" key={business.name} onClick={() => setActive(business)} style={{ "--accent": business.accent } as React.CSSProperties}>
                  <div className="card-image" style={{ backgroundImage: `url("${business.image}")` }}>
                    <span className="card-number">0{index + 1}</span><span className="card-icon"><Icon size={20} /></span>
                    <span className="card-open"><ArrowUpRight size={19} /></span>
                  </div>
                  <div className="card-body"><span className="card-kicker">MOSESLONDON / {String(index + 1).padStart(2, "0")}</span><h3>{business.name}</h3><p>{business.short}</p><span className="card-link">Explore business <ArrowRight size={15} /></span></div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ecosystem-section section-pad">
        <div className="page-width ecosystem-layout">
          <div className="ecosystem-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> The bigger picture</div>
            <h2 className="section-heading">Different strengths.<br /><em>Connected potential.</em></h2>
            <p className="body-copy">Our divisions represent distinct areas of focus. Together, they form an ecosystem where knowledge, services and opportunities can connect across industries.</p>
            <a className="text-link" href="#vision">Explore our vision <ArrowRight size={17} /></a>
          </div>
          <div className="ecosystem-visual">
            <div className="eco-ring ring-a" /><div className="eco-ring ring-b" />
            <div className="eco-center"><span>ML</span><small>ORGANISATION</small></div>
            {businesses.map((b, i) => {
              const Icon = b.icon;
              return <div className={`eco-node node-${i + 1}`} key={b.name} title={b.name}><Icon size={19} /></div>;
            })}
            <div className="eco-caption">An interconnected business ecosystem</div>
          </div>
        </div>
      </section>

      <section className="group-section section-pad" id="group">
        <div className="page-width">
          <div className="section-top">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> How the group works</div><h2 className="section-heading">Shared direction.<br /><em>Responsible growth.</em></h2></div>
            <p className="section-aside dark-aside">The group-wide functions described in our corporate profile support coordination, oversight and collaboration across the portfolio.</p>
          </div>
          <div className="group-intro"><h3>Corporate profile</h3><p>MosesLondon.org is presented in the corporate profile as the parent holding company for a diversified group of businesses, including Greenfoot Global Resources Ltd and other subsidiaries operating across technology, healthcare, employee insurance, fintech, fashion, real estate, trade, agriculture and investments.</p><h3>Our purpose</h3><p>To build a world-class African conglomerate that creates value, empowers people and delivers sustainable solutions across multiple industries.</p></div>
          <div className="info-grid">
            <article className="info-panel"><span className="card-kicker">GROUP GOVERNANCE</span><h3>Oversight and coordination</h3><ul><li>Strategy & Investment Oversight</li><li>Corporate Governance & Compliance</li><li>Capital Allocation & Risk Management</li><li>Shared Services & Group Synergies</li></ul></article>
            <article className="info-panel"><span className="card-kicker">GROUP HIGHLIGHTS</span><h3>Our wider footprint</h3><ul><li>Multiple Business Sectors</li><li>Growing Market Presence — Nigeria, Africa & Global</li><li>Innovative Technology Platforms</li><li>Investment & Partnership Opportunities</li><li>Sustainability & Social Impact — SDG Aligned</li></ul></article>
          </div>
          <div className="leadership-panel">
            <span className="card-kicker">GROUP LEADERSHIP STRUCTURE · RECOMMENDED</span>
            <h3>Group leadership structure</h3>
            <div className="leadership-top"><strong>Group Chairman</strong><span>Board of Directors</span></div>
            <div className="leadership-top leadership-ceo"><strong>Group Managing Director</strong><span>Group CEO</span></div>
            <div className="leadership-grid">{["Group Chief Operating Officer (COO)", "Group Chief Financial Officer (CFO)", "Group Strategy & Business Development", "Group Legal & Compliance", "Group HR & Administration", "Group Risk & Insurance", "Group Fintech & Banking"].map((role) => <div key={role}>{role}</div>)}</div>
          </div>
         
<div className="sdg-panel">
  <span className="card-kicker">STRATEGIC ALIGNMENT</span>
  <h3>United Nations Sustainable Development Goals</h3>
  <p className="sdg-intro">
    Our organisation connects its vision and operations to six
    United Nations Sustainable Development Goals.
  </p>

  <div className="sdg-network">
    <div className="sdg-hub">
      <span className="hub-label">OUR ORGANISATION</span>
      <strong>MOSESLONDON</strong>
      <small>One vision. Six global commitments.</small>
      <span className="hub-pulse"></span>
    </div>

    <div className="sdg-network-line">
      <span></span>
    </div>

    <div className="sdg-goals">
      {[
        {
          id: "03",
          title: "Good Health and Well-being",
          description: "Supporting healthier lives and communities.",
          className: "sdg-goal-3"
        },
        {
          id: "08",
          title: "Decent Work and Economic Growth",
          description: "Promoting opportunity, employment and growth.",
          className: "sdg-goal-8"
        },
        {
          id: "09",
          title: "Industry, Innovation and Infrastructure",
          description: "Encouraging innovation and development.",
          className: "sdg-goal-9"
        },
        {
          id: "11",
          title: "Sustainable Cities and Communities",
          description: "Building inclusive and sustainable communities.",
          className: "sdg-goal-11"
        },
        {
          id: "13",
          title: "Climate Action",
          description: "Supporting environmental responsibility.",
          className: "sdg-goal-13"
        },
        {
          id: "17",
          title: "Partnerships for the Goals",
          description: "Building partnerships for shared progress.",
          className: "sdg-goal-17"
        }
      ].map((goal) => (
        <article className={`sdg-goal ${goal.className}`} key={goal.id}>
          <span className="sdg-goal-number">{goal.id}</span>
          <span className="sdg-goal-line"></span>
          <strong>{goal.title}</strong>
          <p>{goal.description}</p>
        </article>
      ))}
    </div>
  </div>
</div>

         
<div className="platform-panel">
  <span className="card-kicker">KEY GROUP BRANDS & PLATFORMS</span>
  <h3>Platforms across the group</h3>
  <p className="platform-description">
    Technology and service platforms supporting innovation,
    connectivity, healthcare and financial solutions.
  </p>

  <div className="platform-grid">
    {[
      { name: "SmartLab", detail: "HMS Suite", image: "/smartlab.png" },
      { name: "EcofiberX", detail: "FTTH Broadband", image: "/ecofiberx.png" },
      { name: "OneApp360°", detail: "Business Solutions", image: "/oneapp360.png" },
      { name: "CoverX", detail: "Health Insurance Platform", image: "/coverx.png" },
      { name: "ML Bank", detail: "Fintech & Corporate Bank", image: "/ml-bank.png" }
    ].map((brand) => (
      <div className="platform-item" key={brand.name}>
        <div className="platform-logo">
          <img src={brand.image} alt={`${brand.name} logo`} />
        </div>
        <strong>{brand.name}</strong>
        <span>{brand.detail}</span>
      </div>
    ))}
  </div>
</div>

        </div>
      </section>

      <section className="vision-section" id="vision">
        <div className="vision-photo" />
        <div className="vision-overlay" />
        <div className="page-width vision-content">
          <div className="eyebrow light"><span className="eyebrow-dot" /> Our mission & vision</div>
          <h2>Building value.<br /><em>Creating lasting impact.</em></h2>
          <p><strong>Our Mission:</strong> To build and grow a diversified portfolio of sustainable businesses that create value, drive innovation and improve lives across Africa and globally.</p>
          <p><strong>Our Vision:</strong> To be a leading African conglomerate with global relevance, known for excellence, innovation and long-term value creation.</p>
          <a className="button button-primary" href="#contact">Build with us <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="updates-section section-pad" id="updates">
        <div className="page-width">
          <div className="section-top updates-top">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> From the organisation</div><h2 className="section-heading">News & <em>updates.</em></h2></div>
            <p className="section-aside dark-aside">A space for announcements, developments and stories from across our organisation.</p>
          </div>
          <div className="updates-placeholder">
            <div className="updates-symbol"><Layers3 size={27} /></div>
            <div><span className="card-kicker">THE NEXT CHAPTER</span><h3>Something meaningful is taking shape.</h3><p>Corporate announcements, business updates and organisational news will be shared here.</p></div>
            <span className="coming-soon">UPDATES COMING SOON</span>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="page-width contact-grid">
          <div className="contact-copy">
            <div className="eyebrow light"><span className="eyebrow-dot" /> Start a conversation</div>
            <h2 className="section-heading light-heading">Let&apos;s create<br /><em>what&apos;s next.</em></h2>
            <p>For general enquiries, business partnerships, corporate collaborations, investment enquiries and new opportunities, we welcome a conversation.</p>
            <div className="contact-detail"><Mail size={18} /><span>General and partnership enquiries</span></div>
            <div className="contact-detail"><Globe2 size={18} /><span>Connecting opportunities across industries</span></div>
          </div>
          <form className="contact-form" onSubmit={submitForm}>
            <div className="form-heading"><span>CONTACT THE ORGANISATION</span><Sparkles size={18} /></div>
            {submitted ? <div className="form-success"><CheckCircle2 size={30} /><h3>Thank you for reaching out.</h3><p>This is a demonstration form. No message has been sent or stored yet. Connect a submission service to receive live enquiries.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight size={16} /></button></div> : <>
              <div className="form-row"><label>Full name<input name="name" placeholder="Your full name" required /></label><label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label></div>
              <label>Phone number <span className="optional">(optional)</span><input type="tel" name="phone" placeholder="+234 ..." /></label>
              <label>Enquiry category<select name="category" required defaultValue=""><option value="" disabled>Select an enquiry type</option><option>General enquiry</option><option>Business partnership</option><option>Corporate collaboration</option><option>Investment enquiry</option><option>Business opportunity</option></select></label>
              <label>Your message<textarea name="message" rows={4} placeholder="Tell us a little about your enquiry..." required /></label>
              <button className="button button-primary form-submit" type="submit">Submit enquiry <Send size={16} /></button>
              <p className="form-note">Demo interface only — submitting will not send or store your message.</p>
            </>}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width">
          <div className="footer-main">
            <div className="footer-brand"><Logo /><p>Building Possibilities.<br />Connecting Industries.<br />Creating the Future.<br /><strong>Building Africa&apos;s Next Generation Business Group.</strong></p></div>
            <div className="footer-links"><h4>EXPLORE</h4><a href="#about">About the organisation</a><a href="#businesses">Our businesses</a><a href="#group">Group governance & highlights</a><a href="#vision">Our mission & vision</a><a href="#updates">News & updates</a><a href="#contact">Contact us</a></div>
            <div className="footer-links"><h4>OUR BUSINESSES</h4>{businesses.map((b) => <button key={b.name} onClick={() => setActive(b)}>{b.name.replace("MosesLondon ", "").replace("Moses London ", "")}</button>)}</div>
            <div className="footer-links footer-social"><h4>CONNECT</h4><p>Follow our journey as our ecosystem grows.</p><div className="social-icons"><a href="#contact" aria-label="LinkedIn placeholder"><Linkedin size={17} /></a><a href="#contact" aria-label="Instagram placeholder"><Instagram size={17} /></a><a href="#contact" aria-label="Facebook placeholder"><Facebook size={17} /></a></div><span className="social-note">Social channels coming soon</span></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} MOSESLONDON ORGANISATION. All rights reserved.</span><span>moseslondon.organisation</span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>

      {active && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
        <section className="business-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="modal-close" aria-label="Close business preview" onClick={() => setActive(null)}><X size={21} /></button>
          <div className="modal-image" style={{ backgroundImage: `url("${active.image}")` }}><span className="modal-image-label">MOSESLONDON ORGANISATION / BUSINESS PROFILE</span></div>
          <div className="modal-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> Business division</div>
            <h2 id="modal-title">{active.name}</h2><p className="modal-description">{active.description}</p>
            <h4>KEY AREAS OF OPERATION</h4><div className="area-tags">{active.areas.map((area) => <span key={area}>{area}</span>)}</div>
            <h4>BUSINESS INTERESTS</h4><p className="modal-description">{active.interests}</p>
            {active.website ? <a className="button button-primary" href={active.website} target="_blank" rel="noreferrer">Visit official website <ArrowUpRight size={17} /></a> : <div className="website-soon"><Globe2 size={18} /><span><strong>Official Website Coming Soon</strong><small>The independent website for this division will be linked here when available.</small></span></div>}
          </div>
        </section>
      </div>}
    </main>
  );
}
