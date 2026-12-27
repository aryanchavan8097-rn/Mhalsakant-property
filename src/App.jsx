import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  CarFront,
  Check,
  Compass,
  Droplets,
  Flower2,
  Globe,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Shapes,
  Sparkles,
  Sun,
  Users,
  X,
  Zap,
} from "lucide-react";
import { findProjectImage, getProjectImages } from "./assets/images.js";
import Lightbox from "./components/Lightbox.jsx";
import ProjectImage from "./components/ProjectImage.jsx";
import { navigation, project } from "./data/project.js";

const iconByName = {
  "flower-2": Flower2,
  shapes: Shapes,
  sparkles: Sparkles,
  users: Users,
  "car-front": CarFront,
  droplets: Droplets,
  sun: Sun,
  landmark: Landmark,
  zap: Zap,
  "building-2": Building2,
  mail: Mail,
  "shield-check": ShieldCheck,
  camera: Camera,
};

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <motion.div
      className={`section-heading${light ? " section-heading-light" : ""}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
    >
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

function Brand({ onClick }) {
  const logo = findProjectImage("logo", ["vindhya-heights-project-logo"], true);

  return (
    <a className="brand" href="#home" aria-label="Vindhya Heights home" onClick={onClick}>
      {logo ? <img className="brand-image" src={logo.url} alt="" /> : <span className="brand-symbol">V<span>.</span></span>}
      <span className="brand-copy">
        <strong>VINDHYA HEIGHTS</strong>
        <small>BY MHALSAKANT PROPERTIES</small>
      </span>
    </a>
  );
}

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.371-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.438-9.884 9.888-9.884 2.64 0 5.122 1.03 6.989 2.898a9.825 9.825 0 0 1 2.893 6.993c-.003 5.45-4.439 9.885-9.887 9.885m8.413-18.297A11.815 11.815 0 0 0 12.06 0C5.434 0 .044 5.39.041 12.016c0 2.12.554 4.19 1.606 6.012L0 24l6.141-1.612a12.02 12.02 0 0 0 5.913 1.504h.005c6.626 0 12.015-5.39 12.018-12.017a11.95 11.95 0 0 0-3.513-8.387Z" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [whatsappFormLink, setWhatsappFormLink] = useState("");
  const heroPhotoMissing = !findProjectImage("building", ["hero"]);
  const [activeImage, setActiveImage] = useState(null);
  const galleryImages = getProjectImages().filter(
    (image) =>
      !["logo", "floor-plans"].includes(image.category) && !image.reference,
  );
  const floorPlanImages = getProjectImages("floor-plans");
  const lightboxImages = [...galleryImages, ...floorPlanImages];
  const developerLogo = findProjectImage("logo", ["mhalasakant-properties"], true);
  const whatsappGreetingUrl = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(project.whatsappGreeting)}`;
  const closeMenu = () => setMenuOpen(false);

  function handleFormChange() {
    setFormStatus("");
    setWhatsappFormLink("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const getValue = (name) => String(formData.get(name) ?? "").trim();
    const name = getValue("name");
    const phone = getValue("phone");
    const email = getValue("email");
    const interest = getValue("interest");
    const message = getValue("message");
    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 8 || phoneDigits.length > 15 || phoneDigits[0] === "0") {
      const phoneField = form.elements.namedItem("phone");
      phoneField.setCustomValidity("Enter a valid mobile number with 8 to 15 digits.");
      phoneField.reportValidity();
      phoneField.setCustomValidity("");
      return;
    }

    const enquiry = [
      "Hello VINDHYA HEIGHTS Team,",
      "",
      `Full Name: ${name}`,
      `Mobile Number: ${phone}`,
      `Email Address: ${email}`,
      `Interested Property: ${interest}`,
      `Message: ${message}`,
    ].join("\n");

    setWhatsappFormLink(
      `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(enquiry)}`,
    );
    setFormStatus(
      "Your WhatsApp message is ready. Review it and press Send in WhatsApp to submit your enquiry.",
    );
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <Brand onClick={closeMenu} />
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <ProjectImage
            category="building"
            keywords={["hero"]}
            alt="Vindhya Heights building"
            className="hero-image"
            imageClassName="hero-photo"
            loading="eager"
          />
          <div className="hero-overlay" />
          <div className="hero-grain" />
          {heroPhotoMissing && (
            <div className="hero-photo-note">
              <span>Project photograph</span>
              <small>Add your building photo to src/assets/images/building/</small>
            </div>
          )}
          <motion.div className="hero-content" initial="hidden" animate="visible" variants={reveal}>
            <span className="hero-kicker"><span /> A landmark in Shikrapur</span>
            <h1>VINDHYA<br /><em>HEIGHTS</em></h1>
            <p className="hero-tagline">{project.tagline}</p>
            <p className="hero-description">{project.description}</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#residences">Explore residences <ArrowRight size={16} /></a>
              <a className="button button-glass" href="#contact">Schedule a visit <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-credit">A considered address <span /> {project.location}</div>
          </motion.div>
          <a className="hero-scroll" href="#about"><span>Scroll to discover</span><ArrowDown size={16} /></a>
          <span className="hero-edition">01 <i>/</i> ARTISTIC IMPRESSION</span>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-photo-stack">
            <ProjectImage category="exterior" alt="Vindhya Heights exterior" className="about-main-photo" />
            <ProjectImage category="exterior" keywords={["night-elevation"]} alt="Vindhya Heights evening elevation, brochure artistic impression" className="about-detail-photo" />
            <span className="photo-caption"><span>01 — 02</span> A new perspective on home</span>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="The art of coming home"
              title={<>A place with<br /><em>room for more.</em></>}
              copy={`Welcome to ${project.name}, where considered design meets the ease of everyday living. Created by ${project.developer}, this residential and commercial destination brings contemporary homes, thoughtful amenities and spaces for business together in Shikrapur.`}
            />
            <div className="project-facts">
              <div><span className="fact-index">01</span><span><strong>Residential &amp; commercial</strong><small>Distinct spaces, one destination</small></span><Building2 size={17} /></div>
              <div><span className="fact-index">02</span><span><strong>Shikrapur, Pune</strong><small>Along the Pune–Ahmednagar Highway</small></span><MapPin size={17} /></div>
              <div><span className="fact-index">03</span><span><strong>MahaRERA registration</strong><small>{project.reraNumber} (as printed in brochure)</small></span><ShieldCheck size={17} /></div>
            </div>
            <a className="text-link" href="#residences">Discover the residences <ArrowRight size={15} /></a>
          </div>
          <div className="about-signature"><span>V</span><small>A beautiful address<br />in Shikrapur</small></div>
        </section>

        <section className="residences-section section-pad" id="residences">
          <div className="section-top">
            <SectionHeading
              eyebrow="The residences"
              title={<>Spaces that feel<br /><em>like your own.</em></>}
              copy="Find a home that fits your life today, and gives you room to imagine what's next."
            />
            <span className="section-number">01 <i>/</i> LIVING</span>
          </div>
          <div className="residence-grid">
            {project.residences.map((residence, index) => (
              <article className={`residence-card residence-card-${index + 1}`} key={residence.name}>
                <ProjectImage
                  category={residence.category}
                  keywords={residence.imageMatch}
                  alt={`${residence.name} illustrative interior reference, not Vindhya Heights project photography`}
                  className="residence-photo residence-interior-photo"
                  imageClassName="residence-interior-image"
                />
                <div className="residence-number">0{index + 1}</div>
                <div className="residence-info">
                  <span className="eyebrow">{index === 0 ? "A considered beginning" : "Space to grow"}</span>
                  <div className="residence-title-line">
                    <h3>{residence.name}</h3>
                    <a className="round-arrow" href="#contact" aria-label={`Enquire about ${residence.name}`}><ArrowUpRight size={18} /></a>
                  </div>
                  <p>{residence.description}</p>
                  <div className="spec-list">{residence.features.map((feature) => <span key={feature}><Check size={13} />{feature}</span>)}</div>
                  <a className="text-link" href="#contact">Enquire about this home <ArrowRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="residence-note">Interior photographs are illustrative stock references, not images of Vindhya Heights residences.</p>
        </section>

        <section className="floorplans-section section-pad" id="floor-plans">
          <div className="section-top">
            <SectionHeading
              eyebrow="Plans &amp; layouts"
              title={<>A closer look<br /><em>at the details.</em></>}
              copy="Explore the residential, commercial and site layouts reproduced from the project brochure."
            />
            <span className="section-number">01 <i>/</i> PLANS</span>
          </div>
          <div className="floorplan-grid">
            {project.floorPlans.map((plan, index) => {
              const image = findProjectImage("floor-plans", plan.imageMatch, true);
              const imageIndex = floorPlanImages.findIndex((entry) => entry.url === image?.url);

              return (
                <button
                  className="floorplan-card"
                  key={plan.name}
                  type="button"
                  disabled={!image}
                  onClick={() => image && setActiveImage(galleryImages.length + imageIndex)}
                  aria-label={image ? `View ${plan.name}` : `${plan.name} image unavailable`}
                >
                  <ProjectImage
                    category="floor-plans"
                    keywords={plan.imageMatch}
                    strictKeywords
                    alt={`${plan.name}, reproduced from the brochure`}
                    className="floorplan-photo"
                    imageClassName="floorplan-image"
                  />
                  <span className="floorplan-index">0{index + 1}</span>
                  <span className="floorplan-info">
                    <strong>{plan.name}</strong>
                    <small>{plan.detail}</small>
                  </span>
                  <ArrowUpRight className="floorplan-arrow" size={17} />
                </button>
              );
            })}
          </div>
          <p className="floorplan-note">Select a plan to enlarge it. Brochure plans and schedules are indicative and should be confirmed against current approved documents.</p>
        </section>

        <section className="specifications-section section-pad" id="specifications">
          <div className="section-top">
            <SectionHeading
              eyebrow="Project specifications"
              title={<>Considered in<br /><em>every detail.</em></>}
              copy="A summary of the finishes and provisions described in the project brochure."
            />
            <span className="section-number">08 <i>/</i> CATEGORIES</span>
          </div>
          <div className="specifications-grid">
            {project.specifications.map((specification, index) => (
              <article className="specification-card" key={specification.name}>
                <span className="specification-index">0{index + 1}</span>
                <h3>{specification.name}</h3>
                <ul>
                  {specification.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="specification-note">Specifications are transcribed from the brochure and may be subject to revision. Please confirm final details with the developer and current project documents.</p>
        </section>

        <section className="commercial-section" id="commercial">
          <div className="commercial-copy section-pad">
            <SectionHeading
              eyebrow="The commercial collection"
              title={<>A setting for<br /><em>what's next.</em></>}
              copy="A distinctive address for business, with retail and office spaces in the heart of a growing Shikrapur."
              light
            />
            <p className="commercial-location"><Compass size={17} /> {project.highway}</p>
          </div>
          <div className="commercial-list">
            {project.commercial.map((space) => (
              <article className="commercial-row" key={space.name}>
                <div className="commercial-details">
                  <span>{space.number} <i>/</i> {space.type}</span>
                  <h3>{space.name}</h3>
                  <p>{space.description}</p>
                  <a href="#contact" aria-label={`Enquire about ${space.name}`}><ArrowUpRight size={18} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="amenities-section section-pad" id="amenities">
          <div className="section-top">
            <SectionHeading
              eyebrow="A life well considered"
              title={<>Everyday, with<br /><em>a little more.</em></>}
              copy="Thoughtful shared spaces for unwinding, gathering, moving and making time for what matters."
            />
            <span className="section-number">13 <i>/</i> AMENITIES</span>
          </div>
          <div className="amenities-grid">
            {project.amenities.map((amenity, index) => {
              const Icon = iconByName[amenity.icon];
              const image = findProjectImage("amenities", amenity.imageMatch, true);
              return (
                <motion.article
                  className={`amenity-item${image?.reference ? " amenity-item-reference" : ""}`}
                  key={amenity.name}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: (index % 3) * 0.06 }}
                >
                  <ProjectImage
                    category="amenities"
                    keywords={amenity.imageMatch}
                    strictKeywords
                    alt={`${amenity.name}${image?.reference ? ", illustrative stock reference, not an actual Vindhya Heights facility" : ", brochure artistic impression"}`}
                    className="amenity-photo"
                  />
                  <span className="amenity-index">0{index + 1}</span>
                  <span className="amenity-icon"><Icon size={17} strokeWidth={1.4} /></span>
                  <h3>{amenity.name}</h3>
                  <span className="amenity-rule" />
                </motion.article>
              );
            })}
          </div>
          <p className="amenities-note">Brochure visuals are artistic impressions. Stock photographs are illustrative references only and do not depict actual Vindhya Heights facilities.</p>
        </section>

        <section className="location-section" id="location">
          <div className="location-content section-pad">
            <SectionHeading
              eyebrow="The neighbourhood"
              title={<>Find your dream home<br /><em>at the perfect location.</em></>}
              copy="Experience convenient connectivity and a well-connected lifestyle at VINDHYA HEIGHTS, Shikrapur."
            />
            <div className="location-details">
              {project.locationHighlights.map((highlight, index) => (
                <div key={highlight}><span>0{index + 1}</span><strong>{highlight}</strong><ArrowDownRight size={15} /></div>
              ))}
            </div>
            <a
              className="button button-gold directions-button"
              href={project.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions <ArrowUpRight size={16} />
            </a>
            <p className="location-note">{project.locationNote}</p>
          </div>
          <div className="map-frame">
            <ProjectImage category="location" alt="Location map and nearby landmarks reproduced from the brochure" className="location-photo" />
            <iframe
              title="Google Maps address search for Vindhya Heights, Shikrapur"
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${project.name}, ${project.address}, India`)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-label"><MapPin size={16} /><span>VINDHYA HEIGHTS<small>Address search · verify exact pin</small></span></div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-top">
            <SectionHeading
              eyebrow="The project, in detail"
              title={<>A closer look<br /><em>at home.</em></>}
              copy="A collection of project visuals and layouts extracted from the Vindhya Heights brochure."
            />
            <span className="section-number">{String(galleryImages.length).padStart(2, "0")} <i>/</i> PHOTOGRAPHS</span>
          </div>
          {galleryImages.length > 0 ? (
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <button
                  className={`gallery-tile gallery-tile-${index % 5}`}
                  key={`${image.category}/${image.filename}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Open photo: ${image.name}`}
                >
                  <img src={image.url} alt={image.name} loading="lazy" />
                  <span className="gallery-caption"><span>{image.name}</span><ArrowUpRight size={17} /></span>
                </button>
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              <ProjectImage category="exterior" alt="Vindhya Heights exterior project photograph" className="gallery-empty-image" />
              <div><span className="eyebrow">Your project photography</span><h3>The gallery is ready<br />for your images.</h3><p>Add original photos to <code>src/assets/images/</code> to see them here.</p></div>
            </div>
          )}
          <p className="gallery-note">{project.disclaimer}</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orbit contact-orbit-one" />
          <div className="contact-orbit contact-orbit-two" />
          <div className="contact-inner section-pad">
            <div className="contact-copy">
              <span className="eyebrow"><span /> Begin a conversation</span>
              <h2>Your beautiful<br /><em>address awaits.</em></h2>
              <p>Share a few details and the Mhalasakant Properties team can help you explore Vindhya Heights.</p>
              <div className="contact-actions">
                {project.phoneNumbers.map((phone) => (
                  <a className="contact-option" href={phone.href} key={phone.href}>
                    <Phone size={17} />
                    <span><small>Call our team</small><strong>{phone.display}</strong></span>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                <a className="contact-option contact-option-whatsapp" href={whatsappGreetingUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /><span><small>WhatsApp</small><strong>Chat with our team</strong></span><ArrowUpRight size={16} /></a>
                <a className="contact-option" href={`mailto:${project.email}`}><Mail size={17} /><span><small>Email the developer</small><strong>{project.email}</strong></span><ArrowUpRight size={16} /></a>
                <a className="contact-option" href={project.website} target="_blank" rel="noreferrer"><Globe size={17} /><span><small>Developer website</small><strong>mhalsakantproperties.com</strong></span><ArrowUpRight size={16} /></a>
              </div>
              <p className="contact-address">{project.address}</p>
            </div>
            <form className="enquiry-form" onSubmit={handleSubmit} onChange={handleFormChange}>
              <span className="form-eyebrow">PRIVATE ENQUIRY</span>
              <h3>Let's make an introduction.</h3>
              <label>Full name<input name="name" type="text" autoComplete="name" minLength={2} placeholder="How should we address you?" required /></label>
              <label>Mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="\+?[0-9\s()-]{8,20}" placeholder="+91 74472 05363" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>I'm interested in
                <select name="interest" defaultValue="" required>
                  <option value="" disabled>Select a space</option>
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>Commercial Shop</option>
                  <option>Office Space</option>
                </select>
              </label>
              <label>Message<textarea name="message" rows={3} minLength={5} placeholder="Tell us what you would like to know." required /></label>
              <button className="button button-gold form-submit" type="submit">Prepare WhatsApp message <ArrowRight size={16} /></button>
              {formStatus && (
                <div className="form-confirmation" role="status" aria-live="polite">
                  <p>{formStatus}</p>
                  <a className="form-whatsapp-link" href={whatsappFormLink} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={17} /> Review and send in WhatsApp <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
              <small className="form-note">Your enquiry is not sent until you review it and press Send in WhatsApp.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <Brand />
          <p>{project.tagline}<br />{project.location}<br /><a href={`mailto:${project.email}`}>{project.email}</a></p>
          {developerLogo && <img className="footer-developer-logo" src={developerLogo.url} alt={`${project.developer} logo`} />}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {project.developer}. All rights reserved.</span>
        </div>
      </footer>

      <a className="mobile-enquire" href="#contact"><span>Enquire now</span><ArrowUpRight size={17} /></a>
      <a
        className="whatsapp-float"
        href={whatsappGreetingUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VINDHYA HEIGHTS on WhatsApp"
        title="Chat with VINDHYA HEIGHTS on WhatsApp"
      >
        <WhatsAppIcon size={27} />
      </a>
      {activeImage !== null && (
        <Lightbox
          images={lightboxImages}
          activeIndex={activeImage}
          onClose={() => setActiveImage(null)}
          onChange={setActiveImage}
        />
      )}
    </div>
  );
}

export default App;
