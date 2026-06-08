import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Globe, ShoppingBag, Rocket, Search, Server, Wrench,
  Check, ArrowRight, Mail, Sparkles, Zap, Shield, Award,
  ChevronDown, Menu, X
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HeritageDigitalGR | Κατασκευή Ιστοσελίδων & E-Shop" },
      { name: "description", content: "Επαγγελματική κατασκευή ιστοσελίδων, e-shop, landing pages και SEO. Ψηφιακές λύσεις premium για την επιχείρησή σας." },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Globe, title: "Κατασκευή Ιστοσελίδων", desc: "Σύγχρονες, responsive ιστοσελίδες που αντιπροσωπεύουν επάξια την επιχείρησή σας." },
  { icon: ShoppingBag, title: "E-Shop", desc: "Ολοκληρωμένα ηλεκτρονικά καταστήματα με ασφαλείς πληρωμές και διαχείριση προϊόντων." },
  { icon: Rocket, title: "Landing Pages", desc: "High-converting σελίδες προορισμού για τις καμπάνιες marketing σας." },
  { icon: Search, title: "SEO Βελτιστοποίηση", desc: "Ανέβα στα κορυφαία αποτελέσματα της Google και προσέγγισε νέους πελάτες." },
  { icon: Server, title: "Hosting & Domain", desc: "Γρήγορο, ασφαλές hosting και επαγγελματική διαχείριση domain." },
  { icon: Wrench, title: "Συντήρηση Ιστοσελίδων", desc: "Συνεχής υποστήριξη, ενημερώσεις και τεχνική φροντίδα." },
];

const whyUs = [
  { icon: Award, title: "Premium Σχεδιασμός", desc: "Μοντέρνα αισθητική που εμπνέει εμπιστοσύνη." },
  { icon: Zap, title: "Αστραπιαία Ταχύτητα", desc: "Βελτιστοποιημένος κώδικας για κορυφαία απόδοση." },
  { icon: Shield, title: "Ασφάλεια & Αξιοπιστία", desc: "SSL, backups και προστασία από επιθέσεις." },
  { icon: Sparkles, title: "Αποτελέσματα", desc: "Επικεντρωνόμαστε στη μετατροπή επισκεπτών σε πελάτες." },
];

const packages = [
  {
    name: "Starter",
    price: "από 390€",
    desc: "Ιδανικό για μικρές επιχειρήσεις",
    features: ["Έως 5 σελίδες", "Responsive Design", "Φόρμα Επικοινωνίας", "Basic SEO", "SSL Πιστοποιητικό"],
  },
  {
    name: "Business",
    price: "από 790€",
    desc: "Για αναπτυσσόμενες επιχειρήσεις",
    features: ["Έως 12 σελίδες", "Premium Design", "Blog/News Section", "Advanced SEO", "Google Analytics", "1 έτος Συντήρηση"],
    featured: true,
  },
  {
    name: "E-Shop",
    price: "από 1290€",
    desc: "Ολοκληρωμένη λύση e-commerce",
    features: ["Απεριόριστα Προϊόντα", "Ασφαλείς Πληρωμές", "Διαχείριση Παραγγελιών", "SEO E-Commerce", "Σύνδεση με Marketplaces", "1 έτος Υποστήριξη"],
  },
];

const process = [
  { step: "01", title: "Γνωριμία & Ανάλυση", desc: "Κατανοούμε τους στόχους και τις ανάγκες της επιχείρησής σας." },
  { step: "02", title: "Σχεδιασμός & Πρόταση", desc: "Δημιουργούμε mockups και προτείνουμε την ιδανική λύση." },
  { step: "03", title: "Ανάπτυξη", desc: "Υλοποιούμε το project με σύγχρονες τεχνολογίες." },
  { step: "04", title: "Δοκιμές & Παράδοση", desc: "Ελέγχουμε κάθε λεπτομέρεια και κάνουμε το launch." },
];

const portfolio = [
  { title: "Boutique Hotel", category: "Ξενοδοχειακό Website", color: "from-amber-200 to-orange-300" },
  { title: "Fashion Store", category: "E-Commerce Platform", color: "from-rose-200 to-pink-300" },
  { title: "Law Firm", category: "Corporate Website", color: "from-slate-300 to-slate-400" },
  { title: "Restaurant", category: "Landing Page", color: "from-emerald-200 to-teal-300" },
  { title: "Real Estate", category: "Property Portal", color: "from-blue-200 to-indigo-300" },
  { title: "Wellness Studio", category: "Booking Website", color: "from-violet-200 to-purple-300" },
];

const faqs = [
  { q: "Πόσος χρόνος χρειάζεται για την κατασκευή ιστοσελίδας;", a: "Συνήθως 2-4 εβδομάδες για ένα τυπικό website και 4-8 εβδομάδες για e-shop, ανάλογα με την πολυπλοκότητα." },
  { q: "Θα μπορώ να ενημερώνω μόνος/η μου το περιεχόμενο;", a: "Ναι. Παραδίδουμε εύχρηστο CMS με εκπαίδευση ώστε να διαχειρίζεστε εύκολα το site σας." },
  { q: "Παρέχετε υπηρεσίες SEO;", a: "Ναι, όλες οι ιστοσελίδες μας είναι SEO-friendly και προσφέρουμε πακέτα προώθησης στη Google." },
  { q: "Τι περιλαμβάνει η συντήρηση;", a: "Ενημερώσεις ασφαλείας, backups, τεχνική υποστήριξη και μικρές τροποποιήσεις περιεχομένου." },
  { q: "Πώς γίνεται η πληρωμή;", a: "Με 50% προκαταβολή και 50% στην παράδοση. Εκδίδουμε νόμιμα παραστατικά." },
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "Κατασκευή Ιστοσελίδας", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Αίτημα Προσφοράς - ${form.service}`);
    const body = encodeURIComponent(
      `Όνομα: ${form.name}\nEmail: ${form.email}\nΕπιχείρηση: ${form.company}\nΥπηρεσία: ${form.service}\n\nΜήνυμα:\n${form.message}`
    );
    window.location.href = `mailto:HeritageDigitalGR@outlook.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nav = [
    { label: "Υπηρεσίες", id: "services" },
    { label: "Γιατί Εμάς", id: "why" },
    { label: "Πακέτα", id: "packages" },
    { label: "Διαδικασία", id: "process" },
    { label: "Portfolio", id: "portfolio" },
    { label: "FAQ", id: "faq" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-navy/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-gold-gradient flex items-center justify-center">
              <span className="font-display font-bold text-navy">H</span>
            </div>
            <span className="font-display font-semibold tracking-tight">HeritageDigital<span className="text-gradient-gold">GR</span></span>
          </button>
          <nav className="hidden lg:flex items-center gap-8">
            {nav.map(n => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="text-sm text-white/70 hover:text-gold transition-colors">{n.label}</button>
            ))}
          </nav>
          <button onClick={() => scrollTo("contact")} className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-navy text-sm font-semibold hover:shadow-gold transition-all">
            Ζήτησε Προσφορά <ArrowRight className="w-4 h-4" />
          </button>
          <button className="lg:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileOpen && (
          <div className="lg:hidden bg-navy border-t border-white/5 px-6 py-4 flex flex-col gap-4 animate-fade-in">
            {nav.map(n => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="text-left text-white/80 hover:text-gold">{n.label}</button>
            ))}
            <button onClick={() => scrollTo("contact")} className="mt-2 px-5 py-2.5 rounded-full bg-gold-gradient text-navy font-semibold">Ζήτησε Προσφορά</button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="relative bg-hero text-white pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.78 0.13 85 / 0.15), transparent 40%), radial-gradient(circle at 80% 60%, oklch(0.4 0.15 260 / 0.4), transparent 50%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold/30 text-gold text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Premium Digital Solutions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Επαγγελματικές Ιστοσελίδες<br />
              <span className="text-gradient-gold">που Ξεχωρίζουν</span>
            </h1>
            <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
              Η HeritageDigitalGR δημιουργεί σύγχρονες, γρήγορες και αποδοτικές ιστοσελίδες που βοηθούν τις επιχειρήσεις να αποκτήσουν περισσότερους πελάτες και ισχυρή online παρουσία.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-navy font-semibold hover:shadow-gold hover:-translate-y-0.5 transition-all">
                Ζήτησε Προσφορά <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => scrollTo("services")} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all">
                Δες τις Υπηρεσίες
              </button>
            </div>
            <div className="flex items-center gap-8 mt-12 text-sm text-white/60">
              <div><div className="text-2xl font-bold text-white">100+</div>Projects</div>
              <div className="w-px h-10 bg-white/10" />
              <div><div className="text-2xl font-bold text-white">98%</div>Ικανοποίηση</div>
              <div className="w-px h-10 bg-white/10" />
              <div><div className="text-2xl font-bold text-white">24/7</div>Υποστήριξη</div>
            </div>
          </div>
          <div className="relative hidden lg:block animate-scale-in">
            <div className="absolute -inset-4 bg-gold/20 blur-3xl rounded-full" />
            <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10 p-8 backdrop-blur-sm shadow-elegant">
              <div className="h-full rounded-2xl bg-navy/60 border border-gold/20 p-6 flex flex-col gap-4">
                <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" /></div>
                <div className="space-y-3 flex-1">
                  <div className="h-3 w-2/3 bg-gold/30 rounded-full" />
                  <div className="h-3 w-1/2 bg-white/10 rounded-full" />
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="aspect-video rounded-lg bg-gradient-to-br from-gold/20 to-white/5 border border-white/5" />
                    ))}
                  </div>
                  <div className="h-10 mt-4 rounded-lg bg-gold-gradient flex items-center justify-center text-navy text-sm font-semibold">Ξεκίνα το Project σου</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Υπηρεσίες" title="Ολοκληρωμένες Ψηφιακές Λύσεις" desc="Από την ιδέα μέχρι το launch — όλα όσα χρειάζεται η επιχείρησή σας." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {services.map((s, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-card border border-border hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-elegant">
                <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center mb-5 group-hover:bg-gold-gradient group-hover:text-navy transition-all">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="py-24 lg:py-32 bg-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-3xl rounded-full" />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeader dark eyebrow="Γιατί Εμάς" title="Γιατί να επιλέξετε την HeritageDigitalGR" desc="Συνδυάζουμε σχεδιασμό, τεχνολογία και στρατηγική για μετρήσιμα αποτελέσματα." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {whyUs.map((w, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/40 transition-all">
                <div className="w-14 h-14 rounded-xl bg-gold-gradient text-navy flex items-center justify-center mb-5">
                  <w.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{w.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Πακέτα" title="Πακέτα Κατασκευής Ιστοσελίδων" desc="Διάλεξε το ιδανικό πακέτο για τις ανάγκες σου." />
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {packages.map((p, i) => (
              <div key={i} className={`relative p-8 rounded-3xl transition-all ${p.featured ? "bg-navy text-white border-2 border-gold shadow-elegant scale-105" : "bg-card border border-border"}`}>
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold-gradient text-navy text-xs font-bold">ΔΗΜΟΦΙΛΕΣ</div>
                )}
                <h3 className="font-display text-2xl font-bold mb-1">{p.name}</h3>
                <p className={`text-sm mb-5 ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>{p.desc}</p>
                <div className={`text-4xl font-bold mb-6 ${p.featured ? "text-gradient-gold" : ""}`}>{p.price}</div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${p.featured ? "text-gold" : "text-navy"}`} />
                      <span className={p.featured ? "text-white/80" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => scrollTo("contact")} className={`w-full py-3 rounded-full font-semibold transition-all ${p.featured ? "bg-gold-gradient text-navy hover:shadow-gold" : "bg-navy text-white hover:bg-navy/90"}`}>
                  Ξεκίνα το Project σου
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-24 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Διαδικασία" title="Η Διαδικασία μας" desc="Μια ξεκάθαρη, δοκιμασμένη ροή εργασίας από την πρώτη επαφή ως το launch." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {process.map((p, i) => (
              <div key={i} className="relative p-8 rounded-2xl bg-background border border-border">
                <div className="text-5xl font-display font-bold text-gradient-gold mb-4">{p.step}</div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader eyebrow="Portfolio" title="Δείγματα Έργων" desc="Επιλεγμένα projects που έχουμε υλοποιήσει για επιχειρήσεις διαφορετικών κλάδων." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {portfolio.map((p, i) => (
              <div key={i} className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color}`} />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/70 transition-all duration-500 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="text-gold text-xs font-medium mb-1">{p.category}</div>
                    <div className="text-white font-display text-2xl font-semibold">{p.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32 bg-secondary">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader eyebrow="FAQ" title="Συχνές Ερωτήσεις" desc="Απαντήσεις στα πιο συχνά ερωτήματα που λαμβάνουμε." />
          <div className="mt-12 space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-background rounded-2xl border border-border overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-6 flex items-center justify-between gap-4 text-left">
                  <span className="font-semibold">{f.q}</span>
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180 text-gold" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed animate-fade-in">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 lg:py-32 bg-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, oklch(0.78 0.13 85 / 0.2), transparent 50%)" }} />
        <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-medium mb-6">Επικοινωνία</div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Ξεκίνα το <span className="text-gradient-gold">Project σου</span> σήμερα</h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">Συμπλήρωσε τη φόρμα και θα επικοινωνήσουμε μαζί σου εντός 24 ωρών με μια δωρεάν, εξατομικευμένη προσφορά.</p>
            <a href="mailto:HeritageDigitalGR@outlook.com" className="inline-flex items-center gap-3 text-white hover:text-gold transition-colors">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-white/50">Email</div>
                <div className="font-semibold">HeritageDigitalGR@outlook.com</div>
              </div>
            </a>
          </div>
          <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-4">
            <Field label="Όνομα" required>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Το όνομά σας" />
            </Field>
            <Field label="Email" required>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="you@example.com" />
            </Field>
            <Field label="Επιχείρηση">
              <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="input-field" placeholder="Όνομα επιχείρησης" />
            </Field>
            <Field label="Υπηρεσία που ενδιαφέρει">
              <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="input-field">
                {services.map(s => <option key={s.title} className="text-navy">{s.title}</option>)}
              </select>
            </Field>
            <Field label="Μήνυμα" required>
              <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="input-field resize-none" placeholder="Πείτε μας για το project σας..." />
            </Field>
            <button type="submit" className="w-full py-3.5 rounded-full bg-gold-gradient text-navy font-semibold hover:shadow-gold transition-all flex items-center justify-center gap-2">
              Επικοινώνησε Μαζί μας <ArrowRight className="w-4 h-4" />
            </button>
            {sent && <p className="text-gold text-sm text-center">Ανοίξαμε το email σας — ολοκληρώστε την αποστολή.</p>}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy text-white/70 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold-gradient flex items-center justify-center">
              <span className="font-display font-bold text-navy">H</span>
            </div>
            <span className="font-display font-semibold text-white">HeritageDigital<span className="text-gradient-gold">GR</span></span>
          </div>
          <a href="mailto:HeritageDigitalGR@outlook.com" className="text-sm hover:text-gold transition-colors">HeritageDigitalGR@outlook.com</a>
          <p className="text-xs text-white/40">© 2026 HeritageDigitalGR. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: white;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s;
        }
        .input-field:focus {
          border-color: oklch(0.78 0.13 85);
          background: rgba(255,255,255,0.08);
        }
        .input-field::placeholder { color: rgba(255,255,255,0.4); }
      `}</style>
    </div>
  );
}

function SectionHeader({ eyebrow, title, desc, dark }: { eyebrow: string; title: string; desc: string; dark?: boolean }) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-medium mb-4 ${dark ? "bg-gold/10 border border-gold/30 text-gold" : "bg-navy/5 text-navy"}`}>{eyebrow}</div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">{title}</h2>
      <p className={`text-lg leading-relaxed ${dark ? "text-white/60" : "text-muted-foreground"}`}>{desc}</p>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm text-white/70 mb-1.5">{label}{required && <span className="text-gold ml-1">*</span>}</span>
      {children}
    </label>
  );
}
