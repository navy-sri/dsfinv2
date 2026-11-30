import React, { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Plus } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)

const BASE = import.meta.env.BASE_URL
const homeHash = (id) => `${BASE}#${id}`
const eventsUrl = `${BASE}#/events`
const isEventsPage = () => window.location.hash === '#/events'

const services = [
  ['01', 'Working capital', 'Flexible funding to support operating needs and business momentum.'],
  ['02', 'Structured debt', 'Debt funding through our broad network of private equity and venture funds, family business offices.'],
  ['03', 'Private equity', 'Growth investment from private equity and venture funds, family business offices, and other investors.'],
  ['04', 'Strategic M&A', 'Advice on strategic mergers and acquisitions, from opportunity to execution.'],
]
const sectors = ['Consumer', 'Energy / Power', 'Infrastructure', 'Healthcare', 'Industrials', 'Technology']
const clients = ['HIBROW', 'Sai Mirra Innopharm', 'MMC Pharmaceuticals Ltd', 'Ravoos Laboratories Ltd', 'Kauvery Hospital, Hosur', 'NTC', 'ICM Logistics', 'Ecopmin Technologies', 'Resulticks', 'Indalium', 'MAHA Auto Components', 'Indoshell Mould', 'Strata', 'Raj TV', 'SIAA']
const events = [
  { id: 'event-01', date: 'DATE TO BE ANNOUNCED', category: 'EVENT / 01', title: 'Event title to be added', description: 'Add the event announcement, details and registration information here.' },
  { id: 'event-02', date: 'DATE TO BE ANNOUNCED', category: 'EVENT / 02', title: 'Event title to be added', description: 'Add the event announcement, details and registration information here.' },
]

const testimonials = [
  { quote: 'Ms Jayanthi identified our potential early and inspired us to dream big. The entire team is highly experienced, empathetic and optimistic and goes out of the way to support the growth of the business with their critical observations.', name: 'Nalini Parthiban', company: 'Sweet Karam Coffee' },
  { quote: 'Dhanasri Finvisory are not a consultant or guide, rather a companion in pursuing our goals. Extremely committed, ethical and passionate about the work they do. They stand and guide the company, not just on fundraising, but beyond.', name: 'Mr J Jayaseelan', company: 'Saimirra Innopharm Pvt Ltd & Delvin Formulations' },
]

const people = [
  { initials: 'JG', name: 'Jayanthi Giridharan', role: 'Founder', phone: '9840416488' },
  { initials: 'JR', name: 'Jayakumar R', role: 'Associate' },
]

function Eyebrow({ children, light = false }) { return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><i />{children}</div> }
function Reveal({ children, className = '', delay = 0 }) { const ref = useRef(null); useEffect(() => { const el = ref.current; if (!el) return; gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }); return () => gsap.killTweensOf(el) }, [delay]); return <div ref={ref} className={className}>{children}</div> }
function Header() { const [open, setOpen] = useState(false); const [onEventsPage, setOnEventsPage] = useState(isEventsPage()); useEffect(() => { const sync = () => setOnEventsPage(isEventsPage()); window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync) }, []); const links = [['01','The firm',homeHash('firm')],['02','What we do',homeHash('services')],['03','Sectors',homeHash('sectors')],['04','Clients',homeHash('clients')],['05','Events',eventsUrl],['06','Approach',homeHash('approach')],['07','People',homeHash('people')],['08','Contact',homeHash('contact')]]; useEffect(()=>{document.body.classList.toggle('menu-open',open); return ()=>document.body.classList.remove('menu-open')},[open]); return <><header className="header"><a className="brand" href={homeHash('top')}><img src={`${BASE}dhanasri-logo.png`} alt="Dhanasri Finvisory"/><span>DHANASRI<br/>FINVISORY</span></a><nav className="desktop-nav">{links.slice(0,6).map(([n,t,h])=><a href={h} key={n}><small>{n}</small>{t}</a>)}</nav><a className="header-contact" href={homeHash('contact')}>Start a conversation <ArrowUpRight size={15}/></a><button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></header>{open&&<div className="menu-overlay"><div className="menu-top"><span>DHANASRI FINVISORY / CHENNAI</span><button onClick={()=>setOpen(false)}><X/></button></div><div className="menu-links">{links.map(([n,t,h])=><a href={h} key={n} onClick={()=>setOpen(false)}><small>{n}</small>{t}<ArrowUpRight/></a>)}</div><div className="menu-bottom">INDEPENDENT ADVICE / CAPITAL / STRATEGY / TRANSACTIONS</div></div>}</> }
function Hero() { const hero = useRef(null); useEffect(()=>{const ctx=gsap.context(()=>{const tl=gsap.timeline({delay:.25}); tl.from('.hero-kicker',{y:18,opacity:0,duration:.7,ease:'power3.out'}).from('.hero-line span',{y:'110%',duration:1.05,stagger:.13,ease:'power4.out'},'-=.25').from('.hero-bottom > *',{y:20,opacity:0,duration:.8,stagger:.12,ease:'power3.out'},'-=.45'); gsap.to('.hero-architecture',{yPercent:13,ease:'none',scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:1}})},hero); return ()=>ctx.revert()},[]); return <section className="hero" id="top" ref={hero}><div className="hero-architecture"/><div className="hero-kicker"><span>INDEPENDENT ADVICE</span><span>CAPITAL / STRATEGY / TRANSACTIONS</span><span>CHENNAI / INDIA</span></div><div className="hero-title"><div className="hero-line"><span>CAPITAL</span></div><div className="hero-line hero-second"><span>THAT</span></div><div className="hero-line"><span>MOVES<span className="period">.</span></span></div></div><div className="hero-bottom"><p>Independent advice<br/>for what comes next.</p><a href={homeHash('firm')} className="scroll-link"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={19}/></a><span className="hero-index">01 — 07</span></div></section> }
function Firm(){return <section className="section firm" id="firm"><div className="section-label"><Eyebrow>01 / The firm</Eyebrow><span>INDEPENDENT THINKING</span></div><div className="firm-grid"><Reveal><h2>The right advice<br/>changes the <em>trajectory.</em></h2></Reveal><Reveal delay={.12} className="firm-copy"><p className="lead">A boutique Indian investment banking firm focused on finding strategic matches between investors and mid-market companies.</p><p>We combine deep domain expertise with strong investor relationships to help established businesses access the right capital and growth opportunities.</p><a className="text-link" href={homeHash('approach')}>Discover our approach <ArrowUpRight size={16}/></a></Reveal></div><div className="firm-foot"><span>THE QUESTION BEFORE THE ANSWER</span><strong>Clarity precedes action.</strong><div className="firm-equation">STRATEGY <b>+</b> CAPITAL <b>+</b> EXECUTION</div></div></section>}
function Services(){return <section className="section services" id="services"><div className="section-label"><Eyebrow light>02 / What we do</Eyebrow><span>ADVISORY WITH PURPOSE</span></div><div className="services-heading"><h2>Built around<br/><em>the situation.</em></h2><p>We help businesses secure the right growth capital at every stage, from early growth to expansion.</p></div><div className="service-list">{services.map(([n,title,desc])=><Reveal key={n} className="service-row"><span className="service-no">{n}</span><h3>{title}</h3><p>{desc}</p><span className="service-arrow"><ArrowUpRight/></span></Reveal>)}</div><div className="services-bottom"><span>CAPITAL SOLUTIONS / TRANSACTION ADVISORY</span><span>01 — 04</span></div></section>}
function Sectors(){return <section className="section sectors" id="sectors"><div className="section-label"><Eyebrow>03 / Sectors</Eyebrow><span>WHERE WE WORK</span></div><div className="sectors-intro"><h2>Perspective across<br/><em>industries.</em></h2><p>Sector knowledge matters.<br/>But disciplined thinking travels.</p></div><div className="sector-grid">{sectors.map((s,i)=><Reveal key={s} className="sector-item"><span>0{i+1}</span><h3>{s}</h3><ArrowUpRight size={17}/></Reveal>)}</div><div className="sector-note">A FOCUSED VIEW. A WIDE NETWORK.</div></section>}
function Clients(){return <section className="section clients" id="clients"><div className="section-label"><Eyebrow light>04 / Selected relationships</Eyebrow><span>CLIENTS</span></div><div className="clients-heading"><h2>Built on <em>trust.</em></h2><p>Organisations we have advised, worked alongside or engaged with across different mandates and situations.</p></div><div className="ticker-wrap"><div className="ticker">{[...clients,...clients].map((c,i)=><span key={i}>{c}<b>✳</b></span>)}</div></div><div className="client-list">{clients.map((c,i)=><div key={c}><span>0{i+1}</span>{c}<ArrowUpRight size={14}/></div>)}</div><div className="clients-foot">SELECTED RELATIONSHIPS / A RECORD BUILT OVER TIME</div></section>}

function Testimonials(){
  const [active,setActive]=useState(0);
  const item=testimonials[active];
  const move=(step)=>setActive((active+step+testimonials.length)%testimonials.length);
  return <section className="section testimonials" id="reviews">
    <div className="section-label"><Eyebrow light>05 / Client perspective</Eyebrow><span>IN THEIR WORDS</span></div>
    <div className="testimonials-layout">
      <div className="testimonials-heading"><p>A CLIENT'S PERSPECTIVE</p><h2>Beyond the<br/><em>transaction.</em></h2><div className="testimonial-controls"><button onClick={()=>move(-1)} aria-label="Previous review">←</button><span>0{active+1} / 0{testimonials.length}</span><button onClick={()=>move(1)} aria-label="Next review">→</button></div></div>
      <div className="testimonial-quote" aria-live="polite"><span className="testimonial-mark">“</span><blockquote>{item.quote}</blockquote><div className="testimonial-byline"><strong>{item.name}</strong><span>{item.company}</span></div></div>
    </div>
    <p className="testimonial-source">Client comments reproduced from the firm's published testimonials.</p>
  </section>
}

function EventCard({ event, index }) { return <article className="event-card"><div className="event-card-top"><span>{event.category || `EVENT / 0${index+1}`}</span><span>{event.date}</span></div><div className="event-card-rule"/><h3>{event.title}</h3><p>{event.description}</p>{event.link && <a href={event.link} target="_blank" rel="noreferrer" className="text-link">Event details <ArrowUpRight size={16}/></a>}</article>}
function Events(){return <section className="section events" id="events"><div className="section-label"><Eyebrow>05 / Events</Eyebrow><span>CONVERSATIONS & PERSPECTIVES</span></div><div className="events-heading"><div><h2>Ideas worth<br/><em>bringing together.</em></h2><p>Selected events, conversations and announcements from Dhanasri Finvisory.</p></div><a className="events-all-link" href={eventsUrl}>VIEW ALL EVENTS <ArrowUpRight size={17}/></a></div><div className="events-preview-grid">{events.slice(0,2).map((event,i)=><EventCard event={event} index={i} key={event.id}/>)}</div></section>}
function EventsArchive(){return <><section className="events-archive-hero"><div className="archive-kicker">DHANASRI FINVISORY&nbsp; / &nbsp;EVENTS</div><h1>Events &<br/><em>conversations.</em></h1><p>A record of our events, discussions and announcements.</p><a href={homeHash('events')} className="archive-back"><ArrowDownRight size={16}/> BACK TO HOMEPAGE</a></section><section className="section events-archive"><div className="section-label"><Eyebrow>EVENT ARCHIVE</Eyebrow><span>{events.length} LISTED</span></div><div className="events-archive-list">{events.length ? events.map((event,i)=><EventCard event={event} index={i} key={event.id}/>) : <p className="events-archive-empty">Event announcements will appear here.</p>}</div></section><Contact/></>}

function Approach(){return <section className="section approach" id="approach"><div className="section-label"><Eyebrow>05 / Approach</Eyebrow><span>HOW WE THINK</span></div><div className="approach-layout"><h2>Complex doesn't<br/>have to mean <em>unclear.</em></h2><div className="approach-steps">{['Understand the situation before prescribing the solution.','Challenge assumptions. Identify what actually matters.','Execute with discipline from idea to outcome.'].map((s,i)=><Reveal key={s} className="approach-step"><span>0{i+1}</span><p>{s}</p><ArrowUpRight size={17}/></Reveal>)}</div></div></section>}
function People(){
  const [active,setActive]=useState(0);
  const track=useRef(null);
  const go=(index)=>{const next=(index+people.length)%people.length;setActive(next);track.current?.scrollTo({left:next*(track.current.clientWidth*.72),behavior:'smooth'});};
  return <section className="section people" id="people">
    <div className="section-label"><Eyebrow>06 / People</Eyebrow><span>THE PEOPLE BEHIND THE ADVICE</span></div>
    <div className="people-head"><h2>Experience<br/>is <em>earned.</em></h2><div className="people-controls"><button onClick={()=>go(active-1)} aria-label="Previous person">←</button><span>0{active+1} / 0{people.length}</span><button onClick={()=>go(active+1)} aria-label="Next person">→</button></div></div>
    <div className="people-slider" ref={track} onScroll={(e)=>{const n=Math.round(e.currentTarget.scrollLeft/(e.currentTarget.clientWidth*.72));setActive(Math.min(n,people.length-1));}}>
      {people.map((p,i)=><article className="person-tile" key={p.initials}>
        <div className="person-photo-wrap">{i===0?<img className="person-photo" src="https://www.chanakyafinserv.com/assets/img/team/jayanthi.jpeg" alt="Jayanthi Giridharan" loading="lazy"/>:<div className="person-photo-pending"><span>JR</span><small>PORTRAIT TO BE ADDED</small></div>}<span className="person-index">0{i+1} / 0{people.length}</span></div>
        <div className="person-tile-info"><div><span>DHANASRI FINVISORY</span><h3>{p.name}</h3><p>{p.role}</p></div>{p.phone ? <a href={`tel:+91${p.phone}`} aria-label={`Call ${p.name}`}><ArrowUpRight/></a> : <span aria-hidden="true"/>}</div>
      </article>)}
    </div>
    <div className="people-slider-foot"><span>DRAG TO EXPLORE</span><div>{people.map((p,i)=><button key={p.initials} className={i===active?'active':''} onClick={()=>go(i)} aria-label={`Show ${p.name}`}/>)}</div></div>
  </section>
}
function Contact(){return <footer className="contact" id="contact"><div className="contact-top"><Eyebrow light>07 / Start a conversation</Eyebrow><span>HAVE A QUESTION?</span></div><h2>Let's talk about<br/>what comes <em>next.</em></h2><div className="contact-grid"><div><small>OFFICE</small><p>No. 32, 2nd Floor, 1st Cross Street<br/>Kasturba Nagar, Adyar<br/>Chennai 600 020, India</p></div><div><small>CONTACT / JAYANTHI GIRIDHARAN</small><p><a href="tel:+919840416488">+91 98404 16488</a></p></div><div><small>WEB</small><p><a href="https://www.dsfinv.in">www.dsfinv.in</a></p></div></div><div className="footer-bottom"><span>DHANASRI FINVISORY © 2026</span><span>CHENNAI / INDIA</span><a href="#top">BACK TO TOP ↑</a></div></footer>}
export default function App(){const [onEventsPage,setOnEventsPage]=useState(isEventsPage());useEffect(()=>{const sync=()=>setOnEventsPage(isEventsPage());window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[]);useEffect(()=>{if(onEventsPage)return;const lenis=new Lenis({duration:1.15,smoothWheel:true});let raf;const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);lenis.on('scroll',ScrollTrigger.update);const onRefresh=()=>ScrollTrigger.refresh();window.addEventListener('load',onRefresh);return()=>{cancelAnimationFrame(raf);lenis.destroy();window.removeEventListener('load',onRefresh)}},[onEventsPage]);return <><Header/><main>{onEventsPage?<EventsArchive/>:<><Hero/><Firm/><Services/><Sectors/><Clients/><Testimonials/><Events/><Approach/><People/><Contact/></>}</main></>}
