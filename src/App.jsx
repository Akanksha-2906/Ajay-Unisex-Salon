import React, { useMemo, useState } from "react";
import {
  ArrowUpRight, Menu, X, Scissors, Sparkles, ShieldCheck, Star,
  Clock3, MapPin, Phone, Instagram, Check, ChevronRight, MessageCircle,
  CalendarDays, Heart, Crown, Users, Quote
} from "lucide-react";
import { salonConfig, whatsappUrl } from "./config";
import hairTreatmentImg from "./assets/lookbook/hair-treatment.jpg";
import facialSkinCareImg from "./assets/lookbook/facial-skin-care.jpg";
import manicurePedicureImg from "./assets/lookbook/manicure-pedicure.jpg";
import makeupServicesImg from "./assets/lookbook/makeup-services.jpg";

const categories = {
  "Haircuts & Styling": [
    ["Classic Haircut", "30 min", "₹300"],
    ["Wash + Cut + Blow Dry", "45 min", "₹550"],
    ["Layer / Bob Cut", "45 min", "₹650"],
    ["Hair Spa", "60 min", "₹999"],
    ["Styling & Finish", "30 min", "₹450"]
  ],
  "Beard & Grooming": [
    ["Beard Trim & Shape", "20 min", "₹200"],
    ["Premium Shave", "25 min", "₹250"],
    ["Haircut + Beard", "45 min", "₹450"],
    ["Head Massage", "20 min", "₹250"]
  ],
  "Hair Color & Keratin": [
    ["Root Touch-up", "60 min", "₹999"],
    ["Global Hair Color", "120 min", "From ₹2,499"],
    ["Highlights / Balayage", "150 min", "From ₹3,499"],
    ["Keratin Treatment", "180 min", "From ₹3,999"]
  ],
  "Skin & Bridal/Groom Spa": [
    ["Express Facial", "30 min", "₹699"],
    ["Cleanup", "45 min", "₹599"],
    ["Premium Facial", "60 min", "From ₹1,299"],
    ["Bridal / Groom Package", "By consultation", "Custom"]
  ]
};

const stylists = [
  { name: "Senior Stylist", role: "Precision Cut Specialist", exp: "8+ years", image: "photo-1503951914875-452162b0f3f1", tag: "Cuts & styling" },
  { name: "Colour Expert", role: "Balayage & Colour Artist", exp: "7+ years", image: "photo-1521590832167-7bcbfaa6381f", tag: "Colour transformations" },
  { name: "Grooming Expert", role: "Fade & Beard Specialist", exp: "6+ years", image: "photo- barber", tag: "Men's grooming" },
  { name: "Beauty Specialist", role: "Skin & Occasion Expert", exp: "5+ years", image: "photo-1487412720507-e7ab37603c6f", tag: "Skin & bridal" }
];

const gallery = [
  ["Hair Cut & Styling", "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80"],
  ["Beard Grooming", "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80"],
  ["Hair Treatment", hairTreatmentImg],
  ["Facial & Skin Care", facialSkinCareImg],
  ["Manicure & Pedicure", manicurePedicureImg],
  ["Makeup Services", makeupServicesImg]
];

const packages = [
  { name: "The Fresh Look", price: "₹799", old: "₹1,050", detail: "Haircut + Beard Trim + Express Facial", flag: "Popular", icon: Sparkles },
  { name: "The Self-Care Edit", price: "₹1,499", old: "₹1,900", detail: "Hair Spa + Cleanup + Head Massage", flag: "Great value", icon: Heart },
  { name: "The Occasion Ready", price: "Custom", old: "", detail: "Consultation + Styling + Grooming / Skin prep", flag: "Made for you", icon: Crown }
];

const reviews = [
  ["“Great attention to detail and a comfortable experience. Loved the finish!”", "A salon visitor", "Haircut"],
  ["“Professional service, clean setup and friendly staff. Will visit again.”", "A salon visitor", "Grooming"],
  ["“The team understood exactly what I wanted. Very happy with the result.”", "A salon visitor", "Hair styling"]
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
function BookButton({ children = "Book now", message, className = "" }) {
  return <a className={`btn btn-primary ${className}`} href={whatsappUrl(message || `Hi ${salonConfig.name}, I'd like to book an appointment. Please share available slots.`)} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Haircuts & Styling");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [booking, setBooking] = useState({ service: "Haircut", date: "", time: "" });
  const [form, setForm] = useState({ name: "", phone: "", notes: "", website: "" });
  const [formError, setFormError] = useState("");
  const serviceRows = useMemo(() => categories[activeTab], [activeTab]);

  function submitBooking(e) {
    e.preventDefault();
    setFormError("");
    if (form.website) return; // honeypot: silently discard bot submissions
    const phone = form.phone.replace(/[^\d+]/g, "");
    if (form.name.trim().length < 2) return setFormError("Please enter your name.");
    if (!/^\+?[0-9]{8,15}$/.test(phone)) return setFormError("Please enter a valid phone number (8–15 digits).");
    if (/[<>]/.test(form.name + form.notes)) return setFormError("Please remove unsupported characters.");
    const msg = `Hi ${salonConfig.name}, I'd like to book an appointment.%0AName: ${encodeURIComponent(form.name.trim())}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(booking.service)}%0APreferred date: ${encodeURIComponent(booking.date || "Flexible")}%0APreferred time: ${encodeURIComponent(booking.time || "Flexible")}%0ANotes: ${encodeURIComponent(form.notes.trim())}`;
    window.open(whatsappUrl(decodeURIComponent(msg)), "_blank", "noopener,noreferrer");
  }

  const navLinks = [["Services", "#services"], ["Stylists", "#stylists"], ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Contact", "#contact"]];
  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="ambient ambient-three" />
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Ajay Unisex Salon home"><span className="brand-mark"><Scissors size={21} /></span><span>AJAY <small>UNISEX SALON</small></span></a>
      <nav className={mobileOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>)}
        <BookButton className="nav-book">Book Now</BookButton>
      </nav>
      <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR STYLE. OUR SIGNATURE.</span>
          <h1>Look good.<br /><em>Feel</em> unforgettable.</h1>
          <p className="hero-sub">A premium unisex salon experience for every version of you. Expert cuts, thoughtful care and styles that feel like you.</p>
          <div className="hero-actions"><BookButton>Book your visit</BookButton><a className="text-link" href="#services">Explore services <ChevronRight size={16} /></a></div>
          <div className="trust-row">
            <div className="trust-item"><span className="trust-icon"><Star size={16} /></span><div><strong>Client-first care</strong><small>Thoughtful every visit</small></div></div>
            <div className="trust-item"><span className="trust-icon"><ShieldCheck size={17} /></span><div><strong>Hygiene focused</strong><small>Clean tools & setup</small></div></div>
          </div>

        </div>
        <div className="hero-visual">
          <div className="hero-image"><img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85" alt="Modern salon interior" fetchPriority="high" /></div>
          <div className="image-caption"><span>THE ART OF SELF-CARE</span><span>NAGPUR · INDIA</span></div>
          <div className="quick-book glass">
            <div className="quick-top"><span className="mini-icon"><CalendarDays size={17} /></span><span className="eyebrow">YOUR NEXT GOOD HAIR DAY</span></div>
            <h3>Make time for you.</h3>
            <p>Tell us what you're looking for. We'll help you find the right slot.</p>
            <BookButton message={`Hi ${salonConfig.name}, I'd like to check appointment availability.`}>Check availability</BookButton>
            <small><Clock3 size={13} /> Quick reply during business hours</small>
          </div>
          <div className="hero-stamp"><Sparkles size={18} /><span>STYLE<br />WITH CARE</span></div>
        </div>
      </section>

      <section className="services section-wrap section-space" id="services">
        <SectionHeading eyebrow="THE SERVICE MENU" title={<>A little care.<br /><em>A lot of confidence.</em></>} text="Find your next look, refresh your routine or get ready for a special moment." />
        <div className="service-layout">
          <div className="service-tabs" role="tablist" aria-label="Service categories">
            {Object.keys(categories).map((cat, i) => <button key={cat} role="tab" aria-selected={activeTab === cat} className={activeTab === cat ? "service-tab active" : "service-tab"} onClick={() => setActiveTab(cat)}><span>0{i + 1}</span>{cat}<ChevronRight size={16} /></button>)}
            <div className="service-note"><Sparkles size={17} /><p>Not sure what to choose? Our team can guide you.</p></div>
          </div>
          <div className="service-panel glass" role="tabpanel">
            <div className="panel-heading"><div><span className="eyebrow">OUR SERVICES</span><h3>{activeTab}</h3></div><span className="price-label">PRICE GUIDE</span></div>
            {serviceRows.map(([name, duration, price]) => <div className="service-row" key={name}><div><strong>{name}</strong><small><Clock3 size={13} />{duration}</small></div><b>{price}</b><a aria-label={`Book ${name}`} href={whatsappUrl(`Hi ${salonConfig.name}, I'd like to book ${name}. Please share available slots.`)} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={18} /></a></div>)}
            <p className="price-disclaimer">Prices are indicative and may vary by hair length, product and consultation. Confirm final pricing before booking.</p>
          </div>
        </div>
      </section>

      <section className="stylists section-wrap section-space" id="stylists">
        <SectionHeading eyebrow="THE HANDS BEHIND THE LOOK" title={<>Good people.<br /><em>Great hair days.</em></>} text="Meet the talent ready to bring your next look to life." />
        <div className="stylist-grid">
          {stylists.map((s, i) => <article className="stylist-card glass" key={s.name}>
            <div className="stylist-photo"><img src={i === 2 ? "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80" : `https://images.unsplash.com/${s.image}?auto=format&fit=crop&w=700&q=80`} alt={`${s.role} at Ajay Unisex Salon`} loading="lazy" /><span className="stylist-index">0{i + 1}</span></div>
            <div className="stylist-info"><span className="eyebrow">{s.tag}</span><h3>{s.name}</h3><p>{s.role}</p></div>
          </article>)}
        </div>
        {/* <p className="fine-print">*Stylist names, experience and availability are sample content. Replace with verified team details.</p> */}
      </section>

      <section className="gallery-section section-space" id="gallery">
        <div className="section-wrap"><SectionHeading eyebrow="THE LOOKBOOK" title={<>A look for every<br /><em>kind of you.</em></>} text="A little inspiration for your next salon visit." />
          <div className="gallery-grid">{gallery.map(([label, src], i) => <div className={`gallery-item gallery-${i + 1}`} key={label}><img src={src} alt={label} loading="lazy" /><span>{label}</span></div>)}</div>
        </div>
      </section>

      <section className="packages section-wrap section-space" id="packages">
        <div className="package-intro"><span className="eyebrow">MORE YOU TIME, MORE VALUE</span><h2>Good things<br /><em>come together.</em></h2><p>Make your salon visit even better with curated service combinations. Ask us about current offers and membership benefits.</p><BookButton message={`Hi ${salonConfig.name}, please share your latest combo packages and membership offers.`}>Ask about offers</BookButton></div>
        <div className="package-grid">{packages.map((p, i) => <article className={`package-card glass ${i === 0 ? "featured" : ""}`} key={p.name}><div className="package-top"><span className="package-icon"><p.icon size={19} /></span><span className="package-flag">{p.flag}</span></div><h3>{p.name}</h3><p>{p.detail}</p><div className="package-price">{p.price} {p.old && <del>{p.old}</del>}</div></article>)}</div>
      </section>

      <section className="reviews section-wrap section-space" id="reviews">
        <SectionHeading eyebrow="KIND WORDS, GOOD FEELINGS" title={<>The best part is<br /><em>how you feel.</em></>} text="Your experience matters to us. Here are sample testimonial layouts—publish only genuine, permissioned customer reviews." />
        <div className="review-grid">{reviews.map(([quote, person, service]) => <article className="review-card glass" key={service}><Quote size={22} /><div className="review-stars">★★★★★</div><p>{quote}</p><div className="review-person"><span className="avatar">{person[0]}</span><div><strong>{person}</strong><small>{service}</small></div><Check size={16} /></div></article>)}</div>
        {/* <p className="fine-print">These are illustrative placeholders, not verified customer reviews or a Google rating. Replace them with genuine feedback before publishing.</p> */}
      </section>

      <section className="booking-band section-wrap">
        <div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Your next look<br /><em>starts here.</em></h2><p>Send us your preferred service and time. We'll confirm availability on WhatsApp.</p></div>
        <div className="booking-band-action"><span><MessageCircle size={18} /> Easy WhatsApp booking</span><BookButton message={`Hi ${salonConfig.name}, I'd like to book an appointment. Please share available slots.`}>Let's book your visit</BookButton></div>
      </section>

      <section className="contact section-wrap section-space" id="contact">
        <div className="contact-info"><SectionHeading eyebrow="COME SAY HELLO" title={<>Your chair<br /><em>is waiting.</em></>} text="Drop by, call us or send a quick message. We’d love to help you plan your visit." />
          <div className="contact-details">
            <div><span className="contact-icon"><MapPin size={18} /></span><p><small>FIND US</small><strong>{salonConfig.address}</strong></p></div>
            <div><span className="contact-icon"><Clock3 size={18} /></span><p><small>OPENING HOURS</small>{salonConfig.openingHours.map(([d, h]) => <strong key={d}>{d}: {h}</strong>)}</p></div>
            <div><span className="contact-icon"><Phone size={18} /></span><p><small>CALL THE SALON</small><a href={`tel:${salonConfig.phoneLink}`}>{salonConfig.phoneDisplay}</a></p></div>
          </div>
          {/* <div className="contact-actions"><BookButton>Chat on WhatsApp</BookButton><a className="social-link" href={salonConfig.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17} /> Instagram <ArrowUpRight size={14} /></a></div> */}
        </div>
        <div className="contact-form glass">
          <span className="eyebrow">QUICK APPOINTMENT REQUEST</span><h3>Let's find your slot.</h3><p>Fill in a few details. We'll open WhatsApp with your request ready to send.</p>
          <form onSubmit={submitBooking} noValidate>
            <label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" autoComplete="name" required maxLength="70" /></label>
            {/* <label>Phone number<input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" inputMode="tel" autoComplete="tel" required maxLength="15" /></label> */}
            <label>Service<select value={booking.service} onChange={e => setBooking({ ...booking, service: e.target.value })}><option>Hair Cut & Styling</option><option>Beard Grooming</option><option>Hair Treatment</option><option>Facial & Skin Care</option><option>Manicure & Pedicure</option><option>Makeup Services</option><option>Something Else</option></select></label>
            <div className="form-row"><label>Preferred date<input type="date" value={booking.date} onChange={e => setBooking({ ...booking, date: e.target.value })} min={new Date().toISOString().split("T")[0]} /></label><label>Preferred time<select value={booking.time} onChange={e => setBooking({ ...booking, time: e.target.value })}><option value="">Flexible</option><option>10 AM – 12 PM</option><option>12 PM – 3 PM</option><option>3 PM – 6 PM</option><option>6 PM – 9 PM</option></select></label></div>
            <label>Anything else? (optional)<textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Tell us what you'd like..." rows="3" maxLength="300" /></label>
            <input className="honeypot" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button className="btn btn-primary submit-btn" type="submit">Continue to WhatsApp <ArrowUpRight size={17} /></button>
            <small className="form-privacy">Your details are used to respond to this appointment request.</small>
          </form>
        </div>
      </section>
      <section className="map-wrap section-wrap"><iframe title="Map showing Ajay Unisex Salon search in Nagpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Temple+Bazar+Rd,+Sitabuldi,+Nagpur,+Maharashtra+440012&output=embed" allowFullScreen /><a href="https://maps.app.goo.gl/ZoxfHYcaZw1c4B4o8" target="_blank" rel="noopener noreferrer" className="map-link">Open directions <ArrowUpRight size={14} /></a></section>
    </main >

    <footer className="footer"><div className="footer-main"><a className="brand" href="#home"><span className="brand-mark"><Scissors size={21} /></span><span>AJAY <small>UNISEX SALON</small></span></a><p>Feel good in your own style.</p><BookButton>Book your visit</BookButton></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ajay Unisex Salon. All rights reserved.</span><span>Made for good hair days in Nagpur.</span><a href="#home">Back to top ↑</a></div></footer>
    <a className="whatsapp-float" href={whatsappUrl(`Hi ${salonConfig.name}, I'd like to book an appointment.`)} target="_blank" rel="noopener noreferrer" aria-label="Book an appointment on WhatsApp"><MessageCircle size={21} /><span>Book on WhatsApp</span></a>
  </>;
}