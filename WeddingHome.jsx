import React, { useState } from 'react';
import { MapPin, Calendar, Download, Copy, Clock, Navigation, Phone, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { useToast } from '../hooks/use-toast';

const WeddingHome = () => {
  const { toast } = useToast();
  const [copiedSection, setCopiedSection] = useState('');

  const venues = [
    {
      id: 'maira',
      name: 'MAIRA Retreats',
      label: 'Stay — Your accommodation',
      address: 'Sector 21D, Faridabad',
      mapUrl: 'https://maps.app.goo.gl/A5ATSJSa4Ysex44J9',
      events: ['Check-in', 'Return & Change'],
      color: '#8b6f47'
    },
    {
      id: 'maheshwari',
      name: 'Maheshwari Bhavan',
      label: 'Haldi, Brunch & Ghurchadi',
      address: 'Sector 7, Faridabad (near St. John\'s School)',
      mapUrl: 'https://maps.app.goo.gl/qtVRaTRTdP3Js5WT8',
      events: ['Haldi', 'Brunch', 'Ghurchadi'],
      color: '#a88958'
    },
    {
      id: 'klyde',
      name: 'Klyde Banquet Hall',
      label: 'Engagement — Ring Ceremony',
      address: 'Sector 31, Faridabad',
      mapUrl: 'https://maps.app.goo.gl/HDFXmbbUXJ4xs3gL8',
      events: ['Engagement'],
      color: '#8b6f47'
    },
    {
      id: 'karamveer',
      name: 'Dr. Karamveer Garden',
      label: 'Procession & Wedding',
      address: 'Sector 11, Faridabad',
      mapUrl: 'https://maps.app.goo.gl/rBD1R1cETEtEgK2G6',
      events: ['Main Wedding'],
      color: '#6d5736'
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const copyToClipboard = (text, section) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    toast({
      title: "Copied!",
      description: "Link copied to clipboard",
    });
    setTimeout(() => setCopiedSection(''), 2000);
  };

  const addToCalendar = (event) => {
    const { title, date, time, location, description } = event;
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${date}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}`;
    window.open(googleCalUrl, '_blank');
  };

  return (
    <div className="wedding-container">
      {/* Privacy Notice */}
      <div className="privacy-notice">
        <div className="privacy-content">
          <svg width="12" height="14" viewBox="0 0 12 14" fill="none" className="lock-icon">
            <path d="M10 6H9V4C9 2.34 7.66 1 6 1C4.34 1 3 2.34 3 4V6H2C1.45 6 1 6.45 1 7V12C1 12.55 1.45 13 2 13H10C10.55 13 11 12.55 11 12V7C11 6.45 10.55 6 10 6ZM6 2C7.1 2 8 2.9 8 4V6H4V4C4 2.9 4.9 2 6 2Z" fill="#666666"/>
          </svg>
          <span>This site is private — only guests with the link can view</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navigation-header">
        <div className="navigation-logo">Tripti & Jighyasu</div>
        <div className="navigation-menu">
          <a onClick={() => scrollToSection('hero')} className="navigation-link">Home</a>
          <a onClick={() => scrollToSection('schedule')} className="navigation-link">Schedule</a>
          <a onClick={() => scrollToSection('map')} className="navigation-link">Map</a>
          <a onClick={() => scrollToSection('stay')} className="navigation-link">Stay</a>
          <a onClick={() => scrollToSection('photos')} className="navigation-link">Photos</a>
          <a onClick={() => scrollToSection('faq')} className="navigation-link">FAQ</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-image-container">
          <img 
            src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/zq73tvvr_DSC09588.JPG" 
            alt="Tripti and Jighyasu" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-large">You're invited — Tripti & Jighyasu</h1>
          <p className="hero-subtitle">Two days of celebration, simple directions & timings for friends</p>
          <div className="hero-actions">
            <button onClick={() => scrollToSection('schedule')} className="btn-primary">View Schedule</button>
            <button onClick={() => scrollToSection('map')} className="btn-secondary">Open Map</button>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="section-padding">
        <div className="container">
          <h2 className="heading-1 section-title">Complete Schedule</h2>
          
          {/* Day 1 */}
          <div className="day-section">
            <div className="day-header">
              <h3 className="heading-2">Day 1 — November 28, 2025</h3>
            </div>
            
            <div className="timeline">
              {/* Haldi */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">1:00 PM – 3:30 PM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Haldi</h4>
                  <p className="body-regular">Please first reach your stay at MAIRA Retreats, Sector 21, Faridabad. Check in and then come to Maheshwari Bhavan for the Haldi.</p>
                  <div className="venue-info">
                    <MapPin size={14} />
                    <span className="body-small">Maheshwari Bhavan, Sector 7, Faridabad (near St. John's School)</span>
                  </div>
                  <div className="event-actions">
                    <button 
                      onClick={() => window.open('https://maps.app.goo.gl/qtVRaTRTdP3Js5WT8', '_blank')}
                      className="btn-icon"
                    >
                      Get Directions <Navigation size={12} />
                    </button>
                    <button 
                      onClick={() => addToCalendar({
                        title: 'Haldi - Tripti & Jighyasu Wedding',
                        date: '20251128T073000Z/20251128T100000Z',
                        location: 'Maheshwari Bhavan, Sector 7, Faridabad',
                        description: 'Haldi ceremony at Maheshwari Bhavan'
                      })}
                      className="btn-icon"
                    >
                      Add to Calendar <Calendar size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Break */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">4:00 PM – 6:30 PM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Break & Change</h4>
                  <p className="body-regular">Return to MAIRA Retreats to freshen up and get changed for the evening ceremony.</p>
                </div>
              </div>

              {/* Engagement */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">7:00 PM – 12:00 AM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Engagement / Ring Ceremony</h4>
                  <p className="body-regular">Ceremony + performances by friends. Please arrive by 7:00 PM.</p>
                  <div className="venue-info">
                    <MapPin size={14} />
                    <span className="body-small">Klyde Banquet Hall, Sector 31, Faridabad</span>
                  </div>
                  <div className="event-actions">
                    <button 
                      onClick={() => window.open('https://maps.app.goo.gl/HDFXmbbUXJ4xs3gL8', '_blank')}
                      className="btn-icon"
                    >
                      Get Directions <Navigation size={12} />
                    </button>
                    <button 
                      onClick={() => addToCalendar({
                        title: 'Engagement - Tripti & Jighyasu Wedding',
                        date: '20251128T133000Z/20251128T183000Z',
                        location: 'Klyde Banquet Hall, Sector 31, Faridabad',
                        description: 'Ring ceremony and performances'
                      })}
                      className="btn-icon"
                    >
                      Add to Calendar <Calendar size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Day 2 */}
          <div className="day-section">
            <div className="day-header">
              <h3 className="heading-2">Day 2 — November 29, 2025</h3>
            </div>
            
            <div className="timeline">
              {/* Brunch */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">12:00 PM onwards</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Brunch</h4>
                  <p className="body-regular">No menu pre-booked — casual brunch at the same venue. Come by 12 PM.</p>
                  <div className="venue-info">
                    <MapPin size={14} />
                    <span className="body-small">Maheshwari Bhavan, Sector 7, Faridabad (near St. John's School)</span>
                  </div>
                  <div className="event-actions">
                    <button 
                      onClick={() => window.open('https://maps.app.goo.gl/qtVRaTRTdP3Js5WT8', '_blank')}
                      className="btn-icon"
                    >
                      Get Directions <Navigation size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Free Time */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">Afternoon</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Free Time</h4>
                  <p className="body-regular">Day is free after brunch. Guests may rest or explore.</p>
                </div>
              </div>

              {/* Get Ready */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">From 3:00 PM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Get Ready</h4>
                  <p className="body-regular">Please return to MAIRA Retreats to prepare for the evening.</p>
                </div>
              </div>

              {/* Ghurchadi */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">5:30 PM – 6:00 PM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Ghurchadi</h4>
                  <p className="body-regular">Ghurchadi will take place in the main area of Maheshwari Bhavan (Sector 7).</p>
                  <div className="venue-info">
                    <MapPin size={14} />
                    <span className="body-small">Main area — Maheshwari Bhavan, Sector 7, Faridabad</span>
                  </div>
                  <div className="event-actions">
                    <button 
                      onClick={() => window.open('https://maps.app.goo.gl/qtVRaTRTdP3Js5WT8', '_blank')}
                      className="btn-icon"
                    >
                      Get Directions <Navigation size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Main Wedding */}
              <div className="timeline-item">
                <div className="timeline-time">
                  <Clock size={16} />
                  <span className="body-large">After 6:00 PM</span>
                </div>
                <div className="timeline-content">
                  <h4 className="heading-3">Procession Arrival & Main Wedding</h4>
                  <p className="body-regular">Dr. Karamveer Garden (Sector 11) is where the procession will arrive and where the main evening wedding events continue.</p>
                  <div className="venue-info">
                    <MapPin size={14} />
                    <span className="body-small">Dr. Karamveer Garden, Sector 11, Faridabad</span>
                  </div>
                  <div className="event-actions">
                    <button 
                      onClick={() => window.open('https://maps.app.goo.gl/rBD1R1cETEtEgK2G6', '_blank')}
                      className="btn-icon"
                    >
                      Get Directions <Navigation size={12} />
                    </button>
                    <button 
                      onClick={() => addToCalendar({
                        title: 'Wedding - Tripti & Jighyasu',
                        date: '20251129T123000Z/20251129T183000Z',
                        location: 'Dr. Karamveer Garden, Sector 11, Faridabad',
                        description: 'Main wedding ceremony and celebration'
                      })}
                      className="btn-icon"
                    >
                      Add to Calendar <Calendar size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Directions */}
      <section id="map" className="section-padding bg-secondary">
        <div className="container">
          <h2 className="heading-1 section-title">Map & Directions</h2>
          <p className="body-large section-subtitle">All venues with quick navigation</p>
          
          <div className="venue-grid">
            {venues.map((venue) => (
              <Card key={venue.id} className="venue-card">
                <div className="venue-card-header">
                  <div className="venue-icon" style={{ background: venue.color }}>
                    <MapPin size={20} color="#fffef2" />
                  </div>
                  <div>
                    <h4 className="heading-3">{venue.name}</h4>
                    <p className="body-small text-secondary">{venue.label}</p>
                  </div>
                </div>
                <p className="body-regular venue-address">{venue.address}</p>
                <div className="venue-events">
                  {venue.events.map((event, idx) => (
                    <span key={idx} className="event-badge">{event}</span>
                  ))}
                </div>
                <div className="venue-actions">
                  <button 
                    onClick={() => window.open(venue.mapUrl, '_blank')}
                    className="btn-primary btn-small"
                  >
                    <Navigation size={14} /> Get Directions
                  </button>
                  <button 
                    onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&origin=https://maps.app.goo.gl/A5ATSJSa4Ysex44J9&destination=${venue.mapUrl}`, '_blank')}
                    className="btn-secondary btn-small"
                  >
                    Route from Stay
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stay & Arrival */}
      <section id="stay" className="section-padding">
        <div className="container">
          <h2 className="heading-1 section-title">Stay & Arrival</h2>
          
          <Card className="stay-card">
            <div className="stay-header">
              <h3 className="heading-2">MAIRA Retreats</h3>
              <p className="body-large">Your accommodation for the wedding</p>
            </div>
            <div className="stay-details">
              <div className="stay-info-item">
                <MapPin size={16} />
                <span className="body-regular">Sector 21, Faridabad</span>
              </div>
              <div className="stay-info-item">
                <Clock size={16} />
                <span className="body-regular">Check-in before Day 1 events</span>
              </div>
            </div>
            <div className="stay-notes">
              <h4 className="heading-3">Travel Tips</h4>
              <ul className="body-regular">
                <li>Day 1 Haldi: First check in at MAIRA Retreats, then head to Maheshwari Bhavan (~10 min drive)</li>
                <li>Day 1 Engagement: Klyde Banquet Hall is ~15 min from MAIRA Retreats</li>
                <li>Day 2 Brunch: Return to Maheshwari Bhavan (~10 min)</li>
                <li>Day 2 Wedding: Dr. Karamveer Garden is ~12 min from your stay</li>
                <li>Transport: We will provide 2 self-drive cars for the entire group</li>
                <li>Further assistance will be taken care of</li>
                <li>Parking available at all venues</li>
              </ul>
            </div>
            <button 
              onClick={() => window.open('https://maps.app.goo.gl/A5ATSJSa4Ysex44J9', '_blank')}
              className="btn-primary"
            >
              <Navigation size={16} /> Navigate to MAIRA Retreats
            </button>
          </Card>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="section-padding bg-secondary">
        <div className="container">
          <h2 className="heading-1 section-title">See you soon!</h2>
          <p className="body-large section-subtitle">A few moments before the celebration</p>
          
          <div className="photo-gallery">
            <div className="photo-item photo-large">
              <img 
                src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/zq73tvvr_DSC09588.JPG" 
                alt="Priya and Aditya at proposal"
                loading="lazy"
              />
            </div>
            <div className="photo-item">
              <img 
                src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/2826n6z9_DSC09591.JPG" 
                alt="Celebrating together"
                loading="lazy"
              />
            </div>
            <div className="photo-item">
              <img 
                src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/3njcrdkb_DSC09620.JPG" 
                alt="Happy moment"
                loading="lazy"
              />
            </div>
            <div className="photo-item">
              <img 
                src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/6cbos2u7_DSC09716.JPG" 
                alt="Indoor celebration"
                loading="lazy"
              />
            </div>
            <div className="photo-item">
              <img 
                src="https://customer-assets.emergentagent.com/job_4ff74454-91dc-4c33-8631-95386537956d/artifacts/ljgp7auu_DSC09687.JPG" 
                alt="Beautiful outdoor moment"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding">
        <div className="container">
          <h2 className="heading-1 section-title">Questions & Contact</h2>
          
          <Accordion type="single" collapsible className="faq-accordion">
            <AccordionItem value="item-1">
              <AccordionTrigger className="heading-3">What should I wear?</AccordionTrigger>
              <AccordionContent className="body-regular">
                <strong>Day 1 Haldi:</strong> Comfortable, bright colored clothes (yellow/orange recommended). Clothes that you don't mind getting turmeric stains on!<br/><br/>
                <strong>Day 1 Engagement:</strong> Semi-formal to formal Indian or Western wear.<br/><br/>
                <strong>Day 2 Ghurchadi & Wedding:</strong> Traditional Indian attire recommended (suits, sherwanis, sarees, lehengas).
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="heading-3">What should I carry?</AccordionTrigger>
              <AccordionContent className="body-regular">
                • Change of clothes for Day 1 (Haldi to Engagement)<br/>
                • Comfortable footwear<br/>
                • This website link for quick directions<br/>
                • Power bank for your phone<br/>
                • Any medications you might need<br/>
                • Good vibes and dancing shoes!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="heading-3">How do I get around between venues?</AccordionTrigger>
              <AccordionContent className="body-regular">
                All venues are within 10-15 minutes drive from MAIRA Retreats.<br/><br/>
                <strong>Transportation Provided:</strong><br/>
                • We will provide 2 self-drive cars for the entire group<br/>
                • Further assistance will be taken care of by the coordinators<br/>
                • Use the "Get Directions" buttons on this site for easy navigation<br/>
                • Parking available at all venues
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="heading-3">What about food?</AccordionTrigger>
              <AccordionContent className="body-regular">
                Delicious vegetarian meals will be provided at all major events:<br/>
                • Day 1: Snacks at Haldi, dinner at Engagement<br/>
                • Day 2: Brunch at Maheshwari Bhavan, full dinner at the wedding<br/>
                All food options are 100% vegetarian.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="heading-3">Can I bring a plus-one?</AccordionTrigger>
              <AccordionContent className="body-regular">
                Please check with us first! We'd love to accommodate everyone, but we need to confirm with the venues for capacity. Reach out to the contact below.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Card className="contact-card">
            <h3 className="heading-3">Still have questions?</h3>
            <p className="body-regular">Reach out to our wedding coordinator</p>
            <div className="contact-details">
              <div className="contact-item">
                <Phone size={16} />
                <span className="body-regular">Coordinator: +91 8586992007</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span className="body-regular">sharmajighyasu98@gamil.com</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Download & Save */}
      <section className="section-padding-small bg-secondary">
        <div className="container">
          <h2 className="heading-2 section-title">Save & Share</h2>
          
          <div className="download-grid">
            <Card className="download-card">
              <Download size={24} />
              <h4 className="heading-3">Download Itinerary</h4>
              <p className="body-small">Get a PDF with complete schedule & directions</p>
              <button className="btn-primary btn-small">Download PDF</button>
            </Card>
            
            <Card className="download-card">
              <div className="qr-placeholder">
                <div className="qr-code-box">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <rect width="120" height="120" fill="#333333"/>
                    <rect x="10" y="10" width="100" height="100" fill="#fffef2"/>
                    <text x="60" y="65" textAnchor="middle" fill="#333333" fontSize="12" fontFamily="Suisse Regular, sans-serif">QR Code</text>
                  </svg>
                </div>
              </div>
              <h4 className="heading-3">Share with Guests</h4>
              <button 
                onClick={() => copyToClipboard(window.location.href, 'site')}
                className="btn-secondary btn-small"
              >
                <Copy size={14} /> {copiedSection === 'site' ? 'Copied!' : 'Copy Link'}
              </button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="body-small">Made with love for Tripti & Jighyasu's wedding</p>
          <p className="body-small">November 28-29, 2025 • Faridabad</p>
        </div>
      </footer>
    </div>
  );
};

export default WeddingHome;