```jsx
import { useState } from 'react';
import Head from 'next/head';

export default function TADentist() {
  const [activeTab, setActiveTab] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 4000);
  };

  const services = [
    {
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with our advanced cosmetic procedures including veneers, whitening, and smile makeovers.',
      icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z'
    },
    {
      title: 'Orthodontics',
      description: 'Discreet alignment solutions including Invisalign and traditional braces for all ages.',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z'
    },
    {
      title: 'Dental Implants',
      description: 'Permanent, natural-looking tooth replacement solutions crafted with precision.',
      icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
    },
    {
      title: 'Preventive Care',
      description: 'Comprehensive examinations, cleanings, and personalized oral health programs.',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
    },
    {
      title: 'Endodontics',
      description: 'Specialized root canal therapy with modern, comfort-focused techniques.',
      icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
    },
    {
      title: 'Pediatric Dentistry',
      description: 'Gentle, child-friendly dental care in a welcoming environment for our youngest patients.',
      icon: 'M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z'
    }
  ];

  const team = [
    {
      name: 'Dr. Thomas Anderson',
      role: 'Founder & Lead Dentist',
      credentials: 'DDS, MSD - Harvard School of Dental Medicine',
      bio: 'Over 20 years of experience in cosmetic and restorative dentistry.'
    },
    {
      name: 'Dr. Sophia Laurent',
      role: 'Orthodontic Specialist',
      credentials: 'DDS, Orthodontic Specialist',
      bio: 'Renowned for transformative smile design and Invisalign expertise.'
    },
    {
      name: 'Dr. James Whitmore',
      role: 'Periodontist',
      credentials: 'DDS, MS in Periodontics',
      bio: 'Specialist in dental implants and advanced gum therapy.'
    }
  ];

  return (
    <>
      <Head>
        <title>TA Dentist | Elite Dental Care</title>
        <meta name="description" content="TA Dentist - Premium dental care with elite expertise" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <div className="site">
        {/* Navigation */}
        <nav className="nav">
          <div className="nav-container">
            <div className="logo" onClick={() => setActiveTab('home')}>
              <span className="logo-mark">TA</span>
              <span className="logo-text">Dentist</span>
            </div>
            <ul className="nav-links">
              <li className={activeTab === 'home' ? 'active' : ''} onClick={() => setActiveTab('home')}>Home</li>
              <li className={activeTab === 'about' ? 'active' : ''} onClick={() => setActiveTab('about')}>About</li>
              <li className={activeTab === 'services' ? 'active' : ''} onClick={() => setActiveTab('services')}>Services</li>
              <li className={activeTab === 'contact' ? 'active' : ''} onClick={() => setActiveTab('contact')}>Contact</li>
            </ul>
            <button className="btn-primary nav-btn" onClick={() => setActiveTab('contact')}>Book Consultation</button>
          </div>
        </nav>

        {/* HOME */}
        {activeTab === 'home' && (
          <main>
            <section className="hero">
              <div className="hero-bg"></div>
              <div className="hero-content">
                <span className="eyebrow">Established 2003</span>
                <h1>Refined Dentistry.<br/>Elevated Experience.</h1>
                <p className="hero-sub">Where precision meets artistry. TA Dentist delivers exceptional dental care in an atmosphere of unparalleled comfort and sophistication.</p>
                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => setActiveTab('contact')}>Schedule Your Visit</button>
                  <button className="btn-secondary" onClick={() => setActiveTab('services')}>Explore Services</button>
                </div>
              </div>
              <div className="hero-stats">
                <div><h3>20+</h3><p>Years of Excellence</p></div>
                <div><h3>15K+</h3><p>Smiles Transformed</p></div>
                <div><h3>98%</h3><p>Patient Satisfaction</p></div>
              </div>
            </section>

            <section className="philosophy">
              <div className="container">
                <div className="philosophy-grid">
                  <div>
                    <span className="eyebrow">Our Philosophy</span>
                    <h2>Dentistry as a craft, not just a service.</h2>
                  </div>
                  <div>
                    <p>At TA Dentist, we believe that every smile is unique and deserves a thoughtful, personalized approach. Our practice combines state-of-the-art technology with timeless principles of artistry and care.</p>
                    <p>From your first consultation to your final result, we ensure every detail reflects our commitment to excellence. This is dentistry reimagined.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="featured-services">
              <div className="container">
                <div className="section-header">
                  <span className="eyebrow">Signature Treatments</span>
                  <h2>Comprehensive Dental Care</h2>
                </div>
                <div className="services-grid">
                  {services.slice(0, 3).map((s, i) => (
                    <div key={i} className="service-card">
                      <svg className="service-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                      </svg>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                  ))}
                </div>
                <div className="center">
                  <button className="btn-secondary" onClick={() => setActiveTab('services')}>View All Services</button>
                </div>
              </div>
            </section>

            <section className="testimonial">
              <div className="container">
                <span className="eyebrow center-block">Patient Voices</span>
                <blockquote>
                  "TA Dentist transformed not just my smile, but my confidence. The level of detail, care, and craftsmanship is truly extraordinary. It feels less like a dental office and more like a private atelier."
                </blockquote>
                <cite>— Catherine M., Patient since 2018</cite>
              </div>
            </section>

            <section className="cta-section">
              <div className="container">
                <h2>Begin Your Journey to an Elevated Smile</h2>
                <p>Schedule your private consultation today.</p>
                <button className="btn-primary" onClick={() => setActiveTab('contact')}>Reserve Your Appointment</button>
              </div>
            </section>
          </main>
        )}

        {/* ABOUT */}
        {activeTab === 'about' && (
          <main>
            <section className="page-hero">
              <div className="container">
                <span className="eyebrow">About TA Dentist</span>
                <h1>A Legacy of Distinguished Care</h1>
                <p>For two decades, TA Dentist has set the standard for premium dental care, blending advanced clinical expertise with an environment of refined comfort.</p>
              </div>
            </section>

            <section className="about-story">
              <div className="container">
                <div className="story-grid">
                  <div className="story-image"></div>
                  <div className="story-content">
                    <span className="eyebrow">Our Story</span>
                    <h2>Crafted with intention. Delivered with care.</h2>
                    <p>Founded in 2003 by Dr. Thomas Anderson, TA Dentist was envisioned as a sanctuary where modern dental science meets the warmth of personal service. What began as a single-chair practice has grown into a distinguished destination for discerning patients.</p>
                    <p>Our team of specialists collaborates seamlessly to deliver outcomes that are not only clinically excellent but aesthetically remarkable. We invest in continuous education, the finest materials, and the most advanced technology available.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="values">
              <div className="container">
                <div className="section-header">
                  <span className="eyebrow">Our Values</span>
                  <h2>The Principles That Guide Us</h2>
                </div>
                <div className="values-grid">
                  <div className="value-card">
                    <span className="value-number">01</span>
                    <h3>Excellence</h3>
                    <p>Uncompromising standards in every procedure, from routine care to complex reconstruction.</p>
                  </div>
                  <div className="value-card">
                    <span className="value-number">02</span>
                    <h3>Discretion</h3>
                    <p>Privacy and confidentiality are paramount in every interaction we have with our patients.</p>
                  </div>
                  <div className="value-card">
                    <span className="value-number">03</span>
                    <h3>Artistry</h3>
                    <p>We approach each smile as a bespoke creation, designed to harmonize with your unique features.</p>
                  </div>
                  <div className="value-card">
                    <span className="value-number">04</span>
                    <h3>Innovation</h3>
                    <p>Pioneering techniques and technology ensure our patients receive the most advanced care available.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="team">
              <div className="container">
                <div className="section-header">
                  <span className="eyebrow">Our Specialists</span>
                  <h2>Meet The Team</h2>
                </div>
                <div className="team-grid">
                  {team.map((m, i) => (
                    <div key={i} className="team-card">
                      <div className="team-photo"></div>
                      <h3>{m.name}</h3>
                      <p className="team-role">{m.role}</p>
                      <p className="team-cred">{m.credentials}</p>
                      <p className="team-bio">{m.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>
        )}

        {/* SERVICES */}
        {activeTab === 'services' && (
          <main>
            <section className="page-hero">
              <div className="container">
                <span className="eyebrow">Our Services</span>
                <h1>Comprehensive Dental Excellence</h1>
                <p>From routine maintenance to transformative reconstruction, our full range of services is delivered with precision and personalized attention.</p>
              </div>
            </section>

            <section className="all-services">
              <div className="container">
                <div className="services-grid">
                  {services.map((s, i) => (
                    <div key={i} className="service-card">
                      <svg className="service-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                      </svg>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="process">
              <div className="container">
                <div className="section-header">
                  <span className="eyebrow">The TA Experience</span>
                  <h2>Your Journey With Us</h2>
                </div>
                <div className="process-steps">
                  <div className="process-step">
                    <span className="step-num">01</span>
                    <h3>Consultation</h3>
                    <p>A private, unhurried conversation to understand your goals and concerns.</p>
                  </div>
                  <div className="process-step">
                    <span className="step-num">02</span>
                    <h3>Assessment</h3>
                    <p>Comprehensive examination using advanced imaging and diagnostic tools.</p>
                  </div>
                  <div className="process-step">
                    <span className="step-num">03</span>
                    <h3>Treatment Plan</h3>
                    <p>A bespoke plan crafted to deliver optimal results aligned with your vision.</p>
                  </div>
                  <div className="process-step">
                    <span className="step-num">04</span>
                    <h3>Care & Continuity</h3>
                    <p>Treatment delivered with precision, followed by ongoing support and care.</p>
                  </div>
                </div>
              </div>
            </section>
          </main>
        )}

        {/* CONTACT */}
        {activeTab === 'contact' && (
          <main>
            <section className="page-hero">
              <div className="container">
                <span className="eyebrow">Get In Touch</span>
                <h1>Reserve Your Consultation</h1>
                <p>We invite you to experience the distinction of TA Dentist. Reach out to schedule your private consultation.</p>
              </div>
            </section>

            <section className="contact-section">
              <div className="container">
                <div className="contact-grid">
                  <div className="contact-info">
                    <h2>Visit Our Practice</h2>
                    <div className="info-block">
                      <h4>Address</h4>
                      <p>1450 Madison Avenue<br/>Suite 800<br/>New York, NY 10028</p>
                    </div>
                    <div className="info-block">
                      <h4>Phone</h4>
                      <p>+1 (212) 555-0184</p>
                    </div>
                    <div className="info-block">
                      <h4>Email</h4>
                      <p>concierge@tadentist.com</p>
                    </div>
                    <div className="info-block">
                      <h4>Hours</h4>
                      <p>Monday – Friday: 8:00 AM – 7:00 PM<br/>Saturday: 9:00 AM – 4:00 PM<br/>Sunday: By appointment</p>
                    </div>
                  </div>

                  <div className="contact-form-wrap">
                    <form className="contact-form" onSubmit={handleSubmit}>
                      <h2>Send a Message</h2>
                      {submitted && (
                        <div className="success-msg">Thank you. Our concierge will be in touch within 24 hours.</div>
                      )}
                      <div className="form-row">
                        <div className="form-group">
                          <label>Full Name</label>
                          <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="form-group">
                          <label>Email Address</label>
                          <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Phone Number</label>
                          <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                        </div>
                        <div className="form-group">
                          <label>Service Interest</label>
                          <select value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})}>
                            <option value="">Select a service</option>
                            {services.map((s, i) => (
                              <option key={i} value={s.title}>{s.title}</option>
                            ))}
                            <option value="other">Other / General Inquiry</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Your Message</label>
                        <textarea rows="5" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
                      </div>
                      <button type="submit" className="btn-primary full">Submit Inquiry</button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </main>
        )}

        {/* Footer */}
        <footer>
          <div className="container">
            <div className="footer-grid">
              <div>
                <div className="logo">
                  <span className="logo-mark">TA</span>
                  <span className="logo-text">Dentist</span>
                </div>
                <p className="footer-tag">Refined dentistry. Elevated experience.</p>
              </div>
              <div>
                <h5>Practice</h5>
                <ul>
                  <li onClick={() => setActiveTab('home')}>Home</li>
                  <li onClick={() => setActiveTab('about')}>About</li>
                  <li onClick={() => setActiveTab('services')}>Services</li>
                  <li onClick={() => setActiveTab('contact')}>Contact</li>
                </ul>
              </div>
              <div>
                <h5>Contact</h5>
                <p>1450 Madison Avenue<br/>New York, NY 10028</p>
                <p>+1 (212) 555-0184</p>
              </div>
              <div>
                <h5>Hours</h5>
                <p>Mon – Fri: 8AM – 7PM<br/>Sat: 9AM – 4PM<br/>Sun: By appointment</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© {new Date().getFullYear()} TA Dentist. All rights reserved.</p>
              <p>Crafted with precision in New York.</p>
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; color: #1a1a1a; background: #fafaf7; line-height: 1.6; }
        ul { list-style: none; }
      `}</style>

      <style jsx>{`
        .site { min-height: 100vh; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 32px; }
        .eyebrow { display: inline-block; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #8b7355; font-weight: 500; margin-bottom: 24px; }
        .center-block { display: block; text-align: center; }
        .center { text-align: center; margin-top: 40px; }

        h1, h2, h3, h4, h5 { font-family: 'Cormorant Garamond', serif; font-weight: 500; color: #1a1a1a; line-height: 1.15; }
        h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); letter-spacing: -1px; }
        h2 { font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.5px; }
        h3 { font-size: 1.5rem; }
        h4 { font-size: 1.1rem; font-family: 'Inter', sans-serif; font-weight: 600; }

        /* Nav */
        .nav { position: sticky; top: 0; background: rgba(250, 250, 247, 0.95); backdrop-filter: blur(20px); border-bottom: 1px solid #e8e4dc; z-index: 100; }
        .nav-container { max-width: 1280px; margin: 0 auto; padding: 24px 32px; display: flex; justify-content: space-between; align-items: center; }
        .logo { display: flex; align-items: center; gap: 12px; cursor: pointer; }
        .logo-mark { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; background: #1a1a1a; color: #fafaf7; font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 600; letter-spacing: 1px; }
        .logo-text { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; font-weight: 500; letter-spacing: 0.5px; }
        .nav-links { display: flex; gap: 40px; }
        .nav-links li { cursor: pointer; font-size: 14px; font-weight: 500; letter-spacing: 0.5px; color: #4a4a4a; transition: color 0.3s; position: relative; padding: 8px 0; }
        .nav-links li:hover, .nav-links li.active { color: #1a1a1a; }
        .nav-links li.active::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: #8b7355; }
        .nav-btn { font-size: 13px !important; padding: 12px 24px !important; }

        /* Buttons */
        .btn-primary { background: #1a1a1a; color: #fafaf7; border: none; padding: 16px 36px; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; font-family: 'Inter', sans-serif; font-weight: 500; }
        .btn-primary:hover { background: #8b7355; }
        .btn-primary.full { width: 100%; }
        .btn-secondary { background: transparent; color: #1a1a1a; border: 1px solid #1a1a1a; padding: 16px 36px; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; font-family: 'Inter', sans-serif; font-weight: 500; }
        .btn-secondary:hover { background: #1a1a1a; color: #fafaf7; }

        /* Hero */
        .hero { position: relative; padding: 140px 32px 100px; max-width: 1280px; margin: 0 auto; }
        .hero-bg { position: absolute; top: 0; right: 0; width: 45%; height: 100%; background: linear-gradient(135deg, #d4c5a9 0%, #8b7355 100%); opacity: 0.15; z-index: 0; }
        .hero-content { position: relative; z-index: 1; max-width: 760px; }
        .hero-content h1 { margin-bottom: 32px; }
        .hero-sub { font-size: 1.25rem; color: #4a4a4a; margin-bottom: 48px; max-width: 600px; line-height: 1.7; }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; margin-top: 100px; padding-top: 60px; border-top: 1px solid #e8e4dc; position: relative; z-index: 1; }
        .hero-stats h3 { font-size: 3rem; color: #8b7355; margin-bottom: 8px; }
        .hero-stats p { font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; color: #6a6a6a; }

        /* Philosophy */
        .philosophy { padding: 120px 0; background: #fff; }
        .philosophy-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: start; }
        .philosophy-grid p { color: #4a4a4a; font-size: 1.05rem; margin-bottom: 24px; line-height: 1.8; }

        /* Sections */
        .section-header { text-align: center; max-width: 700px; margin: 0 auto 80px; }
        .featured-services, .all-services { padding: 120px 0; }
        .all-services { background: #fff; }

        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 32px; }
        .service-card { background: #fff; padding: 48px 36px; border: 1px solid #e8e4dc; transition: all 0.4s; }
        .all-services .service-card { background: #fafaf7; }
        .service-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.08); border-color: #8b7355; }
        .service-icon { width: 40px; height: 40px; color: #8b7355; margin-bottom: 28px; }
        .service-card h3 { margin-bottom: 16px; }
        .service-card p { color: #4a4a4a; font-size: 0.95rem; line-height: 1.7; }

        /* Testimonial */
        .testimonial { padding: 140px 0; background: #1a1a1a; color: #fafaf7; text-align: center; }
        .testimonial blockquote { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.5rem, 3vw, 2.25rem); font-style: italic; max-width: 900px; margin: 32px auto; line-height: 1.5; font-weight: 300; }
        .testimonial cite { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #d4c5a9; font-style: normal; }

        .cta-section { padding: 120px 0; text-align: center; background: #f3eee4; }
        .cta-section h2 { margin-bottom: 16px; }
        .cta-section p { font-size: 1.1rem; color: #4a4a4a; margin-bottom: 40px; }

        /* Page Hero */
        .page-hero { padding: 100px 0 80px; background: #fff; border-bottom: 1px solid #e8e4dc; }
        .page-hero h1 { margin-bottom: 24px; max-width: 800px; }
        .page-hero p { font-size: 1.15rem; color: #4a4a4a; max-width: 700px; line-height: 1.7; }

        /* About */
        .about-story { padding: 120px 0; }
        .story-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: center; }
        .story-image { aspect-ratio: 4/5; background: linear-gradient(135deg, #d4c5a9 0%, #8b7355 100%); }
        .story-content h2 { margin-bottom: 32px; }
        .story-content p { color: #4a4a4a; font-size: 1.05rem; margin-bottom: 24px; line-height: 1.8; }

        .values { padding: 120px 0; background: #fff; }
        .values-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 40px; }
        .value-card { padding: 40px 0; border-top: 1px solid #1a1a1a; }
        .value-number { font-family: 'Cormorant Garamond', serif; font-size: 2.5rem; color: #8b7355; display: block; margin-bottom: 16px; }
        .value-card h3 { margin-bottom: 12px; }
        .value-card p { color: #4a4a4a; font-size: 0.95rem; }

        .team { padding: 120px 0; }
        .team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; }
        .team-card { background: #fff; padding: 48px 36px; text-align: center; border: 1px solid #e8e4dc; }
        .team-photo { width: 140px; height: 140px; border-radius: 50%; margin: 0 auto 28px; background: linear-gradient(135deg, #d4c5a9 0%, #8b7355 100%); }
        .team-card h3 { margin-bottom: 8px; }
        .team-role { font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; color: #8b7355; margin-bottom: 16px; }
        .team-cred { font-size: 0.9rem; color: #6a6a6a; margin-bottom: 16px; font-style: italic; }
        .team-bio { color: #4a4a4a; font-size: 0.95rem; }

        /* Process */
        .process { padding: 120px 0; background: #fff; }
        .process-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 40px; }
        .process-step { padding: 0; }
        .step-num { font-family: 'Cormorant Garamond', serif; font-size: 3rem; color: #8b7355; display: block; margin-bottom: 16px; }
        .process-step h3 { margin-bottom: 12px; }
        .process-step p { color: #4a4a4a; font-size: 0.95rem; }

        /* Contact */
        .contact-section { padding: 100px 0 120px; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; }
        .contact-info h2 { margin-bottom: 40px; }
        .info-block { margin-bottom: 32px; }
        .info-block h4 { color: #8b7355; margin-bottom: 8px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; }
        .info-block p { color: #4a4a4a; line-height: 1.7; }

        .contact-form { background: #fff; padding: 56px; border: 1px solid #e8e4dc; }
        .contact-form h2 { margin-bottom: 32px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .form-group { margin-bottom: 24px; }
        .form-group label { display: block; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #6a6a6a; margin-bottom: 10px; font-weight: 500; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 14px 0; border: none; border-bottom: 1px solid #d4cfc4; background: transparent; font-size: 1rem; font-family: 'Inter', sans-serif; color: #1a1a1a; transition: border-color 0.3s; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-bottom-color: #8b7355; }
        .form-group textarea { resize: vertical; }
        .success-msg { background: #f3eee4; padding: 16px 20px; margin-bottom: 24px; border-left: 3px solid #8b7355; color: #1a1a1a; font-size: 0.95rem; }

        /* Footer */
        footer { background: #1a1a1a; color: #d4cfc4; padding: 80px 0 32px; }
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 60px; }
        footer .logo-mark { background: #fafaf7; color: #1a1a1a; }
        footer .logo-text { color: #fafaf7; }
        .footer-tag { margin-top: 20px; color: #8a8580; font-size: 0.9rem; }
        footer h5 { color: #fafaf7; margin-bottom: 20px; font-family: 'Inter', sans-serif; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; }
        footer ul li { padding: 6px 0; cursor: pointer; transition: color 0.3s; font-size: 0.9rem; }
        footer ul li:hover { color: #fafaf7; }
        footer p { font-size: 0.9rem; line-height: 1.8; }
        .footer-bottom { padding-top: 32px; border-top: 1px solid #2a2a2a; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px; font-size: 0.85rem; color: #6a6560; }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .philosophy-grid, .story-grid, .contact-grid { grid-template-columns: 1fr; gap: 40px; }
          .hero-stats { grid-template-columns: 1fr; gap: 32px; }
          .form-row { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
          .contact-form { padding: 32px; }
          .hero { padding: 80px 32px 60px; }
          .hero-bg { width: 100%; opacity: 0.08; }
          .philosophy, .featured-services, .all-services, .testimonial, .cta-section, .about-story, .values, .team, .process, .contact-section { padding: 80px 0; }
        }

        @media (max-width: 600px) {
          .nav-btn { display: none; }
          .footer-grid { grid-template-columns: 1fr; }
          .container, .nav-container { padding: 0 20px; }
          .hero { padding: 60px 20px 40px; }
        }
      `}</style>
    </>
  );
}
```