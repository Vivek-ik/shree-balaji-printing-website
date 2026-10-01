import React, {useEffect, useState} from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, CheckCircle2, ChevronDown, Clock3, Facebook, Instagram,
  MapPin, Menu, MessageCircle, Phone, Printer, Quote, Send, Sparkles,
  Star, X, Zap
} from "lucide-react";
import "./styles.css";

const services = [
  ["01","Offset Printing","Premium brochures, flyers, letterheads, books and business stationery."],
  ["02","Large Format","Flex, vinyl, hoardings and high-impact outdoor branding."],
  ["03","Visiting Cards","Sharp, professional cards with premium paper and finishing."],
  ["04","Sign Boards","Glow signs, acrylic, LED and custom shop-front branding."],
  ["05","Wedding Printing","Invitations, envelopes, menus and complete event stationery."],
  ["06","Custom Branding","T-shirts, mugs, stickers, labels and promotional products."]
];

const work = [
  ["Outdoor Branding","Large-format campaign printing","https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=1000&q=80"],
  ["Premium Stationery","Corporate identity & cards","https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80"],
  ["Retail Signage","Shop boards & illuminated signs","https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80"],
  ["Event Printing","Invitations & event materials","https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80"]
];

function App(){
  const [menu,setMenu]=useState(false);
  const [faq,setFaq]=useState(0);
  const [sent,setSent]=useState(false);

  useEffect(()=>{
    const els=document.querySelectorAll(".reveal");
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12});
    els.forEach(e=>io.observe(e));
    return()=>io.disconnect();
  },[]);

  const go=id=>{
    document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
    setMenu(false);
  };

  return <div>
    <div className="topbar"><span>Mon–Sat: 9:00 AM – 8:00 PM</span><span>Fast turnaround • Bulk orders welcome</span></div>
    <nav>
      <div className="brand" onClick={()=>go("home")}><span className="brandmark"><Printer size={20}/></span><span>SHREE BALAJI<small>PRINTING & ADVERTISING</small></span></div>
      <div className={"navlinks "+(menu?"open":"")}>
        {["home","services","about","work","reviews","contact"].map(x=><button key={x} onClick={()=>go(x)}>{x[0].toUpperCase()+x.slice(1)}</button>)}
      </div>
      <button className="navcta" onClick={()=>go("contact")}>Get Quote <ArrowRight size={16}/></button>
      <button className="menubtn" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </nav>

    <main id="home">
      <section className="hero">
        <div className="heroGlow"/>
        <div className="heroCopy reveal">
          <div className="eyebrow"><Sparkles size={15}/> PRINT. BRAND. STAND OUT.</div>
          <h1>Ideas that look <em>better</em> on paper.</h1>
          <p>From everyday business printing to bold outdoor branding, we turn your ideas into professional, high-quality prints.</p>
          <div className="actions">
            <button className="primary" onClick={()=>go("contact")}>Start Your Project <ArrowRight/></button>
            <a className="whatsapp" href="https://wa.me/919876543210" target="_blank"><MessageCircle/> WhatsApp Us</a>
          </div>
          <div className="trust"><span><CheckCircle2/> Quality checked</span><span><Zap/> Quick delivery</span><span><Star/> 4.9/5 service</span></div>
        </div>
        <div className="heroVisual reveal">
          <div className="visualCard">
            <div className="paper p1">BRAND</div><div className="paper p2">YOUR<br/>STORY</div>
            <div className="machine"><Printer size={70}/><span>PRECISION<br/>PRINTING</span></div>
          </div>
          <div className="floatCard"><span>500+</span><small>Projects delivered</small></div>
        </div>
      </section>

      <section className="strip">
        <div>COMMERCIAL PRINTING</div><div>CREATIVE BRANDING</div><div>OUTDOOR ADVERTISING</div><div>EVENT STATIONERY</div>
      </section>

      <section id="services" className="section">
        <div className="sectionHead reveal"><div><span className="label">WHAT WE DO</span><h2>Everything you need to <span>get noticed.</span></h2></div><p>One reliable print partner for businesses, events, retailers and individuals.</p></div>
        <div className="serviceGrid">
          {services.map(([n,t,d])=><article className="service reveal" key={n}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p><button onClick={()=>go("contact")}>Explore service <ArrowRight size={17}/></button></article>)}
        </div>
      </section>

      <section id="about" className="darkSection">
        <div className="aboutImg reveal"><img src="https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=1200&q=80" /><div className="experience"><strong>10+</strong><span>Years of craft</span></div></div>
        <div className="aboutCopy reveal"><span className="label">WHY BALAJI</span><h2>Printing is our work.<br/><span>Your reputation is our priority.</span></h2><p>We combine dependable production, practical design support and transparent communication to deliver prints that represent your business properly.</p>
          <div className="checks">{["Premium materials & sharp finishing","Local service with dependable timelines","Custom quantities for every budget","Design support when you need it"].map(x=><div><CheckCircle2 size={19}/>{x}</div>)}</div>
          <button className="primary" onClick={()=>go("contact")}>Talk to our team <ArrowRight/></button>
        </div>
      </section>

      <section id="work" className="section">
        <div className="sectionHead reveal"><div><span className="label">RECENT WORK</span><h2>Made to look <span>memorable.</span></h2></div><p>A few examples of the kind of work we produce for growing local businesses.</p></div>
        <div className="workGrid">{work.map(([t,s,img])=><div className="work reveal"><img src={img}/><div><span>{s}</span><h3>{t}</h3></div></div>)}</div>
      </section>

      <section id="reviews" className="reviewSection">
        <div className="centerHead reveal"><span className="label">CLIENT LOVE</span><h2>Good work gets <span>remembered.</span></h2></div>
        <div className="reviews">
          {[
            ["Rahul Sharma","Business Owner","“Excellent quality and very quick delivery. They handled our complete shop branding professionally.”"],
            ["Priya Jain","Event Planner","“The invitation printing came out beautiful. Communication was easy and the finishing was premium.”"],
            ["Amit Verma","Retailer","“Our boards and promotional material were ready exactly when promised. Highly recommended for local businesses.”"]
          ].map(([n,r,q])=><article className="review reveal"><div className="stars">{[1,2,3,4,5].map(i=><Star size={15} fill="currentColor"/>)}</div><Quote className="quote"/><p>{q}</p><strong>{n}</strong><small>{r}</small></article>)}
        </div>
      </section>

      <section className="process section">
        <div className="centerHead reveal"><span className="label">HOW IT WORKS</span><h2>Simple from idea to <span>delivery.</span></h2></div>
        <div className="steps">{[["01","Share your requirement","Send your size, quantity, artwork or simply tell us what you need."],["02","Approve the quote","We suggest the right material, finish and timeline for your project."],["03","We print & finish","Our team handles production and quality checks before dispatch."],["04","Collect or deliver","Pick it up or arrange local delivery at your convenience."]].map(([n,t,d])=><div className="step reveal"><b>{n}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="faq section">
        <div className="centerHead reveal"><span className="label">FAQ</span><h2>Questions? We've got <span>answers.</span></h2></div>
        {[
          ["Do you provide design support?","Yes. You can send ready artwork, or our team can help prepare and adjust your design for print."],
          ["Can you handle bulk orders?","Absolutely. We work with businesses, schools, events and retailers for small as well as bulk requirements."],
          ["How fast can an order be ready?","Timelines depend on the product and quantity. Share your requirement and we’ll confirm an estimated delivery time."],
          ["Do you offer delivery?","Local delivery can be arranged. Delivery availability and charges depend on your location and order size."]
        ].map(([q,a],i)=><div className={"faqItem "+(faq===i?"active":"")} onClick={()=>setFaq(faq===i?-1:i)}><div><b>{q}</b><ChevronDown/></div>{faq===i&&<p>{a}</p>}</div>)}
      </section>

      <section id="contact" className="contact">
        <div className="contactInner">
          <div className="contactCopy reveal"><span className="label">LET'S PRINT SOMETHING</span><h2>Have a project?<br/><span>Let's make it real.</span></h2><p>Tell us what you need and we'll get back with a practical quote.</p>
            <div className="contactInfo"><a href="tel:+919876543210"><Phone/> +91 98765 43210</a><a href="https://wa.me/919876543210"><MessageCircle/> WhatsApp enquiry</a><div><MapPin/> Bhopal, Madhya Pradesh</div><div><Clock3/> Mon–Sat · 9 AM–8 PM</div></div>
          </div>
          <form className="form reveal" onSubmit={e=>{e.preventDefault();setSent(true)}}>{sent?<div className="success"><CheckCircle2 size={48}/><h3>Enquiry received!</h3><p>We'll contact you shortly.</p><button type="button" className="primary" onClick={()=>setSent(false)}>Send another</button></div>:<><div className="formRow"><input placeholder="Your name" required/><input placeholder="Phone number" required/></div><input placeholder="Business / company name"/><select defaultValue=""><option value="" disabled>What do you need?</option>{services.map(s=><option>{s[1]}</option>)}</select><textarea placeholder="Tell us about your project..." rows="5"/><button className="primary" type="submit">Request a Quote <Send size={17}/></button></>}</form>
        </div>
      </section>
    </main>

    <footer><div className="brand"><span className="brandmark"><Printer size={20}/></span><span>SHREE BALAJI<small>PRINTING & ADVERTISING</small></span></div><p>Professional printing & branding for businesses that want to stand out.</p><div className="social"><Instagram/><Facebook/><MessageCircle/></div><div className="copy">© 2026 Shree Balaji Printing & Advertising. All rights reserved.</div></footer>
    <a className="floatWhats" href="https://wa.me/919876543210" target="_blank"><MessageCircle/></a>
  </div>
}

createRoot(document.getElementById("root")).render(<App/>);