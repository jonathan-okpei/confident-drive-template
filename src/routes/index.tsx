import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone, Mail, MapPin, Clock, MessageCircle, Menu, X, Check, Star,
  ShieldCheck, Calendar, Car, Users, Award, GraduationCap, ChevronDown, ArrowRight,
} from "lucide-react";
import img2 from "@/assets/2.jpg.asset.json";
import img3 from "@/assets/3.jpg.asset.json";
import img4 from "@/assets/4.jpg.asset.json";
import img5 from "@/assets/5.jpg.asset.json";
import img6 from "@/assets/6.jpg.asset.json";
import img7 from "@/assets/7.jpg.asset.json";
import imgCar from "@/assets/driving_school1.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XYZ Driving School Lagos — Learn to Drive with Confidence" },
      { name: "description", content: "Premium driving school in Lagos offering certified instructors, flexible schedules, and proven success. Enroll today from ₦50,000/month." },
      { name: "keywords", content: "Driving School Lagos, Driving Lessons Lagos, Driving School Nigeria, Learn Driving in Lagos, Driving Classes Lagos" },
      { property: "og:title", content: "XYZ Driving School Lagos" },
      { property: "og:description", content: "Become a confident, licensed driver with Lagos' premium driving school." },
      { property: "og:image", content: imgCar.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const PHONE_NUMBER = "2348012345678"; // configurable
const WHATSAPP_MSG = encodeURIComponent(
  "Hello XYZ Driving School, I am interested in your driving classes. Please send me more information."
);
const WA_LINK = `https://wa.me/${PHONE_NUMBER}?text=${WHATSAPP_MSG}`;

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground font-bold shadow-soft">
            X
          </div>
          <div className={`font-display font-bold text-lg leading-tight ${scrolled ? "text-foreground" : "text-white"}`}>
            XYZ <span className="block text-[10px] font-medium opacity-80 -mt-0.5">Driving School</span>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                scrolled ? "text-foreground/80" : "text-white/90"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-soft hover:scale-105 transition-transform"
          >
            <MessageCircle className="h-4 w-4" /> Enroll Now
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-lg ${scrolled ? "text-foreground bg-secondary" : "text-white glass-dark"}`}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden mx-5 mt-3 rounded-2xl glass shadow-elegant p-4">
          <div className="flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {n.label}
              </a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-5 py-3 text-sm font-semibold text-accent-foreground"
            >
              <MessageCircle className="h-4 w-4" /> Enroll Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />
      <div className="relative mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-medium text-white/90 mb-6">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            Now enrolling for this month
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-6">
            Learn to Drive with <span className="bg-gradient-to-r from-accent to-orange-300 bg-clip-text text-transparent">Confidence.</span>
          </h1>
          <p className="text-lg text-white/80 max-w-xl mb-8 leading-relaxed">
            Professional driving lessons in Lagos designed to help you become a safe,
            confident, and licensed driver — guided by certified instructors every step of the way.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-4 text-base font-semibold text-accent-foreground shadow-elegant hover:scale-105 transition-transform">
              Enroll Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-4 text-base font-semibold text-white hover:bg-white/15 transition-colors">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="grid grid-cols-3 gap-6 max-w-md">
            {[
              { v: "2,500+", l: "Students trained" },
              { v: "98%", l: "Pass rate" },
              { v: "10+", l: "Years experience" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl lg:text-3xl font-bold text-white">{s.v}</div>
                <div className="text-xs text-white/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src={imgCar.url} alt="XYZ Driving School training vehicle on the road in Lagos" loading="eager"
                className="w-full h-56 object-cover rounded-3xl shadow-elegant" />
              <img src={img3.url} alt="Certified driving instructor welcoming a student" loading="lazy"
                className="w-full h-44 object-cover rounded-3xl shadow-elegant" />
            </div>
            <div className="space-y-4 pt-10">
              <img src={img2.url} alt="Student driver receiving in-car instruction" loading="lazy"
                className="w-full h-48 object-cover rounded-3xl shadow-elegant" />
              <img src={img5.url} alt="Happy graduate holding her new driver's licence" loading="lazy"
                className="w-full h-52 object-cover rounded-3xl shadow-elegant" />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-elegant hidden sm:flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-success text-white">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">Licensed & Insured</div>
              <div className="text-xs text-muted-foreground">FRSC-approved curriculum</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: ShieldCheck, t: "FRSC Approved" },
    { icon: Award, t: "Certified Instructors" },
    { icon: Calendar, t: "Flexible Schedules" },
    { icon: Car, t: "Modern Vehicles" },
    { icon: Users, t: "2,500+ Graduates" },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-6 grid grid-cols-2 md:grid-cols-5 gap-6">
        {items.map((i) => (
          <div key={i.t} className="flex items-center gap-3 justify-center text-foreground/80">
            <i.icon className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold">{i.t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative order-2 lg:order-1">
          <img src={img6.url} alt="Instructor with student beside learner-driver vehicle"
            className="w-full h-[420px] object-cover rounded-3xl shadow-elegant" />
          <img src={img4.url} alt="Cones set up for driving practice"
            className="absolute -bottom-10 -right-6 w-44 h-56 object-cover rounded-2xl shadow-elegant border-4 border-background hidden md:block" />
          <div className="absolute -top-6 -left-6 glass rounded-2xl p-5 shadow-elegant hidden md:block">
            <div className="font-display text-3xl font-bold text-primary">98%</div>
            <div className="text-xs text-muted-foreground mt-1 max-w-[140px]">First-try pass rate among our students</div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <span className="inline-block rounded-full bg-secondary text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">About Us</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Lagos' trusted driving school for a new generation of safe drivers.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed text-lg">
            For over a decade, XYZ Driving School has helped thousands of Lagosians earn their licence
            with confidence. Our curriculum blends modern training methods, real-world road experience,
            and personalised coaching to make every student road-ready.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              "Experienced, FRSC-certified instructors",
              "Hands-on practical road training",
              "Weekday & weekend schedules",
              "Comprehensive road safety education",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3">
                <div className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm font-medium text-foreground">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: GraduationCap, t: "Certified Instructors", d: "FRSC-trained professionals with years of teaching experience." },
    { icon: Calendar, t: "Flexible Scheduling", d: "Morning, evening, and weekend slots that fit your lifestyle." },
    { icon: Car, t: "Modern Vehicles", d: "Well-maintained, dual-control training cars for safe learning." },
    { icon: ShieldCheck, t: "Practical Road Experience", d: "Real Lagos traffic conditions — not just empty car parks." },
    { icon: Award, t: "Affordable Pricing", d: "Premium training at honest, transparent rates." },
    { icon: Users, t: "Student-Focused Approach", d: "Patient, personalised coaching adapted to your pace." },
  ];
  return (
    <section className="py-24 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-background text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">Why Choose Us</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Built to make you a confident driver.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Six reasons thousands of students choose XYZ Driving School in Lagos.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((i, idx) => (
            <div key={i.t} className="group relative rounded-3xl bg-card p-7 shadow-card hover:shadow-elegant transition-all hover:-translate-y-1 border border-border">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
                <i.icon className="h-6 w-6" />
              </div>
              <div className="mt-5 font-display text-xl font-bold text-foreground">{i.t}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{i.d}</p>
              <div className="absolute top-6 right-6 text-5xl font-display font-bold text-secondary group-hover:text-primary/10 transition-colors">
                0{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-secondary text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">Our Courses</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            One complete course. Everything you need.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            A focused, comprehensive monthly program built to take you from beginner to licensed driver.
          </p>
        </div>
        <div className="mt-14 grid lg:grid-cols-5 gap-6 items-stretch">
          <div className="lg:col-span-3 relative rounded-3xl overflow-hidden shadow-elegant min-h-[420px]">
            <img src={img2.url} alt="In-car training session with a student driver" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/90 via-primary/60 to-transparent" />
            <div className="relative h-full p-8 lg:p-10 flex flex-col justify-end text-primary-foreground">
              <div className="inline-flex w-fit items-center gap-2 rounded-full glass-dark px-3 py-1 text-xs font-semibold">
                <Star className="h-3.5 w-3.5 text-accent" /> Most Popular
              </div>
              <h3 className="mt-4 font-display text-3xl lg:text-4xl font-bold">Monthly Driving Course</h3>
              <p className="mt-3 max-w-md text-primary-foreground/85">
                A complete training program covering theory, hands-on practical lessons, road safety,
                and full driving test preparation.
              </p>
            </div>
          </div>
          <div id="pricing" className="lg:col-span-2 rounded-3xl bg-card border border-border shadow-card p-8 lg:p-10 flex flex-col">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold text-foreground">₦50,000</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">All-inclusive. No hidden fees.</p>
            <ul className="mt-6 space-y-3 flex-1">
              {[
                "Theory lessons (highway code & road signs)",
                "Practical in-car driving lessons",
                "Comprehensive road safety training",
                "Driving test preparation & mock tests",
                "Certificate on completion",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <div className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className="text-sm text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-soft hover:scale-[1.02] transition-transform">
              <MessageCircle className="h-4 w-4" /> Book Your Spot
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Contact Us", d: "Reach out via WhatsApp, call, or our form. We'll answer all your questions." },
    { n: "02", t: "Choose a Schedule", d: "Pick the days and times that suit you — weekday, evening, or weekend." },
    { n: "03", t: "Begin Training", d: "Start with theory then move into hands-on practical driving lessons." },
    { n: "04", t: "Become a Driver", d: "Pass your test confidently and earn your full driver's licence." },
  ];
  return (
    <section className="py-24 bg-gradient-hero text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 80% 30%, white 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full glass-dark px-3 py-1 text-xs font-semibold uppercase tracking-wider">How It Works</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Four simple steps to your driver's licence.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="glass-dark rounded-3xl p-7 hover:bg-white/10 transition-colors">
              <div className="font-display text-4xl font-bold text-accent">{s.n}</div>
              <div className="mt-4 font-display text-xl font-bold">{s.t}</div>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { n: "Adaeze O.", r: "University Student", q: "I was terrified of driving in Lagos traffic. My instructor was so patient — I passed my test on the first try!", img: img5.url },
    { n: "Tunde A.", r: "Working Professional", q: "Flexible weekend slots fit my schedule perfectly. The training was thorough and very practical.", img: img3.url },
    { n: "Chiamaka E.", r: "First-time Driver", q: "Best decision I made. The instructors are professional, the cars are modern, and I feel safe on the road now.", img: img2.url },
  ];
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block rounded-full bg-secondary text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Loved by students across Lagos.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <div key={t.n} className="rounded-3xl bg-card border border-border shadow-card p-7 flex flex-col">
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-foreground/90 leading-relaxed flex-1">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-border">
                <img src={t.img} alt={t.n} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-foreground text-sm">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14">
          <img src={img7.url} alt="A student proudly holding her practical driving test pass certificate"
            className="w-full max-h-[460px] object-cover rounded-3xl shadow-elegant" />
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "How long is the course?", a: "The standard programme runs for one month, with sessions scheduled multiple times per week. Extended schedules are available if you need more practice." },
    { q: "Do I need prior driving experience?", a: "Not at all. Our course is designed for complete beginners as well as drivers looking to improve their skills." },
    { q: "What is included in the ₦50,000 fee?", a: "Theory lessons, practical in-car training, road safety education, driving test preparation, and a completion certificate — everything you need." },
    { q: "Are weekend classes available?", a: "Yes. We offer weekday, evening, and weekend slots to accommodate students, professionals, and working adults." },
    { q: "How do I register?", a: "Simply click any 'Enroll Now' button or message us on WhatsApp. We'll confirm your slot and share the next steps within minutes." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-5">
        <div className="text-center">
          <span className="inline-block rounded-full bg-background text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">FAQ</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Questions, answered.
          </h2>
        </div>
        <div className="mt-12 space-y-3">
          {items.map((it, i) => (
            <div key={it.q} className="rounded-2xl bg-card border border-border shadow-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 lg:p-6 text-left"
              >
                <span className="font-semibold text-foreground text-base lg:text-lg">{it.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 lg:px-6 pb-5 lg:pb-6 -mt-1 text-muted-foreground leading-relaxed">{it.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-10">
        <div>
          <span className="inline-block rounded-full bg-secondary text-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider">Get in Touch</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Ready to get on the road?
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Speak with our team today. We'll help you choose a schedule and answer every question.
          </p>
          <div className="mt-8 space-y-4">
            {[
              { icon: Phone, t: "Phone", v: "+234 801 234 5678" },
              { icon: MessageCircle, t: "WhatsApp", v: "+234 801 234 5678", link: WA_LINK },
              { icon: Mail, t: "Email", v: "hello@xyzdrivingschool.ng" },
              { icon: MapPin, t: "Location", v: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos" },
              { icon: Clock, t: "Operating Hours", v: "Mon – Sat · 7:00 AM – 7:00 PM" },
            ].map((c) => (
              <a
                key={c.t}
                href={c.link || "#"}
                target={c.link ? "_blank" : undefined}
                rel={c.link ? "noopener noreferrer" : undefined}
                className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant transition-shadow"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.t}</div>
                  <div className="mt-0.5 font-medium text-foreground break-words">{c.v}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(WA_LINK, "_blank");
          }}
          className="rounded-3xl bg-card border border-border shadow-elegant p-7 lg:p-9 h-fit"
        >
          <h3 className="font-display text-2xl font-bold text-foreground">Send us a message</h3>
          <p className="mt-2 text-sm text-muted-foreground">We respond within an hour during business hours.</p>
          <div className="mt-6 grid gap-4">
            {[
              { l: "Full Name", t: "text", p: "Your name" },
              { l: "Phone Number", t: "tel", p: "+234 800 000 0000" },
              { l: "Email", t: "email", p: "you@example.com" },
            ].map((f) => (
              <label key={f.l} className="block">
                <span className="text-xs font-semibold text-foreground">{f.l}</span>
                <input required type={f.t} placeholder={f.p}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition" />
              </label>
            ))}
            <label className="block">
              <span className="text-xs font-semibold text-foreground">Message</span>
              <textarea required rows={4} placeholder="Tell us when you'd like to start..."
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none" />
            </label>
            <button type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-soft hover:scale-[1.01] transition-transform">
              Get Started <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 lg:p-16 shadow-elegant text-white">
          <div className="absolute -right-10 -bottom-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
                Your driver's licence starts with one message.
              </h2>
              <p className="mt-4 text-white/80 text-lg max-w-2xl">
                Join thousands of confident drivers trained by Lagos' most trusted driving school.
              </p>
            </div>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-8 py-4 text-base font-semibold text-accent-foreground shadow-elegant hover:scale-105 transition-transform w-fit">
              <MessageCircle className="h-5 w-5" /> Chat With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto max-w-7xl px-5 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground font-bold">X</div>
            <div className="font-display font-bold text-background text-lg">XYZ Driving School</div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Lagos' premium driving school helping students become safe, confident, and licensed drivers.
          </p>
        </div>
        <div>
          <div className="font-display font-bold text-background mb-4">Quick Links</div>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-accent">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display font-bold text-background mb-4">Contact</div>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0" /> +234 801 234 5678</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0" /> hello@xyzdrivingschool.ng</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Victoria Island, Lagos</li>
          </ul>
        </div>
        <div>
          <div className="font-display font-bold text-background mb-4">Follow Us</div>
          <div className="flex gap-3">
            {["Instagram", "Facebook", "Twitter", "TikTok"].map((s) => (
              <a key={s} href="#" aria-label={s}
                className="grid h-10 w-10 place-items-center rounded-full bg-background/10 hover:bg-accent hover:text-accent-foreground transition-colors text-xs font-semibold">
                {s[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-5 py-5 text-xs text-background/60 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} XYZ Driving School. All rights reserved.</span>
          <span>Lagos, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}

function FloatingWA() {
  return (
    <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-success text-white shadow-elegant hover:scale-110 transition-transform">
      <MessageCircle className="h-6 w-6" />
      <span className="absolute inset-0 rounded-full bg-success animate-ping opacity-30" />
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <WhyUs />
        <Courses />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
