import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const WHATSAPP_NUMBER = "919999999999"; // Replace with the restaurant's WhatsApp number, country code included.

const dishes = [
  {
    id: 1, name: "Smoked Paneer Tikka", category: "Starters", price: 349, tag: "Guest favourite",
    description: "Charred cottage cheese, mint chutney, pickled onion.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2, name: "Malai Broccoli", category: "Starters", price: 329, tag: "Vegetarian",
    description: "Creamy cashew marinade, gentle charcoal smoke.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3, name: "Royal Dum Biryani", category: "Mains", price: 429, tag: "Signature",
    description: "Aromatic basmati, slow-cooked spices, saffron.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4, name: "Butter Chicken", category: "Mains", price: 469, tag: "Classic",
    description: "Tandoor-kissed chicken in a rich tomato gravy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5, name: "Saffron Kulfi", category: "Desserts", price: 199, tag: "House-made",
    description: "Pistachio, saffron, slow-reduced milk.",
    image: "https://images.pexels.com/photos/29699512/pexels-photo-29699512.jpeg?auto=compress&cs=tinysrgb&w=900"
  },
  {
    id: 6, name: "Rose & Cardamom Panna Cotta", category: "Desserts", price: 229, tag: "New",
    description: "Silky set cream, rose syrup, toasted nuts.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
  }
];

const categories = ["All", "Starters", "Mains", "Desserts"];

function WhatsAppLink({ children, message = "Hello! I'd like to know more about Saffron & Ember." , className = "" }) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  return <a className={className} href={url} target="_blank" rel="noreferrer">{children}</a>;
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", date: "", guests: "2", time: "7:00 PM" });
  const [notice, setNotice] = useState("");

  const visibleDishes = activeCategory === "All"
    ? dishes
    : dishes.filter((dish) => dish.category === activeCategory);

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submitReservation(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.date) {
      setNotice("Please add your name and preferred date.");
      return;
    }
    const message = `Hello Saffron & Ember! I'd like to request a table. Name: ${form.name}. Date: ${form.date}. Guests: ${form.guests}. Preferred time: ${form.time}. Please confirm availability.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setNotice("Your WhatsApp reservation request is ready. Please send it to confirm with the restaurant.");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement">A TABLE WORTH GATHERING AROUND <span>✦</span> OPEN DAILY · 12 PM – 11 PM</div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Saffron and Ember home">
          <span className="brand-mark">S<span>✦</span>E</span>
          <span className="brand-name">SAFFRON <i>&</i> EMBER<small>A MODERN INDIAN TABLE</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#story" onClick={closeMenu}>Our Story</a>
          <a href="#menu" onClick={closeMenu}>The Menu</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#visit" onClick={closeMenu}>Find Us</a>
          <a className="nav-cta" href="#reserve" onClick={closeMenu}>Reserve a Table <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image"></div>
          <div className="hero-shade"></div>
          <div className="hero-content">
            <p className="eyebrow light">GOOD FOOD. SLOW MOMENTS. GOOD COMPANY.</p>
            <h1>Where every<br/><em>flavour</em> finds its fire.</h1>
            <p className="hero-copy">A thoughtful take on Indian favourites, made for lingering conversations and one more bite.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#menu">Explore the Menu <span>↗</span></a>
              <a className="text-link light-link" href="#story">Discover our story <span>↓</span></a>
            </div>
          </div>
          <div className="hero-side-note">CRAFTED WITH FIRE & HEART · EST. 2024</div>
          <div className="hero-bottom"><span>01 / 03</span><span className="hero-line"></span><span>AN EXPERIENCE IN EVERY COURSE</span></div>
        </section>

        <section className="intro section-wrap" id="story">
          <div className="intro-label"><span className="eyebrow">A LITTLE ABOUT US</span><span className="vertical-line"></span><span className="small-muted">01 — THE PHILOSOPHY</span></div>
          <div className="intro-main">
            <p className="overline">ROOTED IN TRADITION, MADE FOR TODAY</p>
            <h2>Some meals feed you.<br/><em>Some stay with you.</em></h2>
            <p className="body-copy">At Saffron & Ember, we bring familiar Indian flavours to the table with a fresh point of view. Seasonal ingredients, honest cooking and a little fire make every visit feel special.</p>
            <a className="text-link dark-link" href="#experience">A seat at our table <span>↗</span></a>
          </div>
          <div className="intro-photo">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85" alt="Warmly lit restaurant dining room" />
            <span className="photo-caption">A PLACE TO PAUSE, CONNECT & ENJOY.</span>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-wrap">
            <div className="section-heading">
              <div><p className="eyebrow">MADE TO BE SHARED</p><h2>A taste of <em>what's cooking.</em></h2></div>
              <p className="heading-note">Thoughtful ingredients. Familiar comfort.<br/>A few unexpected twists.</p>
            </div>
            <div className="menu-tabs" role="tablist" aria-label="Filter menu">
              {categories.map((category) => (
                <button key={category} role="tab" aria-selected={activeCategory === category}
                  className={activeCategory === category ? "tab active" : "tab"}
                  onClick={() => setActiveCategory(category)}>{category}</button>
              ))}
            </div>
            <div className="dish-grid">
              {visibleDishes.map((dish) => (
                <article className="dish-card" key={dish.id}>
                  <div className="dish-image"><img src={dish.image} alt={dish.name} loading="lazy"/><span>{dish.tag}</span></div>
                  <div className="dish-info"><div><h3>{dish.name}</h3><p>{dish.description}</p></div><strong>₹{dish.price}</strong></div>
                </article>
              ))}
            </div>
            <div className="menu-foot"><span>MENU SHOWN IS A SAMPLE · SUBJECT TO SEASONAL CHANGE</span><WhatsAppLink className="text-link dark-link" message="Hello! Please share your complete menu.">Ask for the full menu <span>↗</span></WhatsAppLink></div>
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="experience-photo"><img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85" alt="Elegant fine dining table setting" loading="lazy"/></div>
          <div className="experience-content">
            <p className="eyebrow light">MORE THAN JUST A MEAL</p>
            <h2>Make room for<br/><em>the good moments.</em></h2>
            <p>Come for a quick lunch, stay for another conversation. Whether it's a date night, a family celebration or a spontaneous dinner, there's always a place for you here.</p>
            <a className="button button-outline" href="#reserve">Plan your visit <span>↗</span></a>
            <div className="experience-detail"><span>01</span><div><b>WARM HOSPITALITY</b><small>Thoughtful service, every time.</small></div></div>
            <div className="experience-detail"><span>02</span><div><b>FRESHLY PREPARED</b><small>Made with care, served with heart.</small></div></div>
          </div>
        </section>

        <section className="reservation section-wrap" id="reserve">
          <div className="reservation-copy">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>
            <h2>Let's make it<br/><em>a date.</em></h2>
            <p className="body-copy">Tell us when you'd like to visit. We'll help you find the perfect table.</p>
            <div className="reservation-note"><span>✦</span> For groups of 8 or more, please contact us directly.</div>
          </div>
          <form className="reservation-form" onSubmit={submitReservation}>
            <label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="e.g. Ananya Rao" required/></label>
            <div className="form-row">
              <label>Preferred date<input type="date" name="date" value={form.date} onChange={updateForm} min={new Date().toISOString().split("T")[0]} required/></label>
              <label>Guests<select name="guests" value={form.guests} onChange={updateForm}><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8+</option></select></label>
            </div>
            <label>Preferred time<select name="time" value={form.time} onChange={updateForm}><option>12:00 PM</option><option>1:00 PM</option><option>2:00 PM</option><option>7:00 PM</option><option>8:00 PM</option><option>9:00 PM</option><option>10:00 PM</option></select></label>
            <button className="button button-dark" type="submit">Request a Reservation <span>↗</span></button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
            <small className="form-disclaimer">This demo sends a request through WhatsApp; it does not confirm a booking automatically.</small>
          </form>
        </section>

        <section className="visit-section" id="visit">
          <div className="visit-image"><img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85" alt="Restaurant table with food and warm ambience" loading="lazy"/></div>
          <div className="visit-content">
            <p className="eyebrow light">COME ON IN</p>
            <h2>Find your way<br/><em>to the table.</em></h2>
            <div className="visit-details">
              <div><span>FIND US</span><p>12, Example High Street<br/>Bengaluru, Karnataka 560001</p></div>
              <div><span>OPENING HOURS</span><p>Monday – Sunday<br/>12:00 PM – 11:00 PM</p></div>
              <div><span>SAY HELLO</span><p>+91 99999 99999<br/>hello@example.com</p></div>
            </div>
            <WhatsAppLink className="button button-gold" message="Hello! I'd like directions and details for Saffron & Ember.">Get in touch <span>↗</span></WhatsAppLink>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">S<span>✦</span>E</span><span className="brand-name">SAFFRON <i>&</i> EMBER<small>A MODERN INDIAN TABLE</small></span></a>
        <p>GOOD FOOD. SLOW MOMENTS. GOOD COMPANY.</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SAFFRON & EMBER · DEMO WEBSITE</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
