import { useRef, useState } from 'react';
import './Colaboration.css';

export default function Collaboration() {
  const formRef = useRef();
  const sendingRef = useRef(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({kind: '', message: ''});
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  const submitForm = async (event) => {
    event.preventDefault();

    const form = formRef.current;
    if (sendingRef.current || form.elements.botcheck.checked) return;
    if (!accessKey) {
      setStatus({kind: 'error', message: 'The contact form is temporarily unavailable. Please email me at emmanuelwisdomolamide@gmail.com.'});
      return;
    }
    for (const field of form.querySelectorAll('[required]')) {
      field.value = field.value.trim();
      field.setCustomValidity(field.value ? '' : 'Please fill out this field.');
    }
    if (!form.reportValidity()) return;
    sendingRef.current = true;
    setSending(true);
    setStatus({kind: 'sending', message: 'Sending your message…'});
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const data = new FormData(form);
      data.set('access_key', accessKey);
      data.set('subject', 'Portfolio enquiry — Emmanuel Wisdom');
      data.set('from_name', 'Emmanuel Wisdom Portfolio');
      data.set('replyto', data.get('email'));
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', body: data, headers: {Accept: 'application/json'}, signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setStatus({kind: 'error', message: 'Your message wasn’t accepted. Your details are still here. Try again, or email me directly.'});
        return;
      }
      form.reset();
      setStatus({kind: 'success', message: 'Thank you — your message has been sent. I’ll reply to the email you provided.'});
    } catch {
      setStatus({kind: 'error', message: 'I couldn’t confirm your message was sent. Check your connection, or email emmanuelwisdomolamide@gmail.com. Your details are still here.'});
    } finally {
      clearTimeout(timeout);
      sendingRef.current = false;
      setSending(false);
    }
  };

  return (
    <div className="collab" data-aos="fade-up" data-aos-duration="1000">
      <h2>Let's work together!</h2>

      <section id="contact" data-aos="fade-down-left" data-aos-duration="1000">
        <div className="contact-wrapper">

          {/* LEFT SIDE */}
          <div className="contact-info" data-aos="fade-right" data-aos-duration="1000">
            <h2>Contact Information</h2>
            <span>
              Have a software engineering opportunity or a project to discuss?
              I’d be happy to hear from you.
            </span>

            <div className="info-block">
              <img src="./support.png" alt="Phone Icon" />
              <div>
                <strong>Phone</strong>
                <span>+234 707 659 2988</span>
                <span>Mon–Fri 9AM–6PM WAT</span>
              </div>
            </div>

            <div className="info-block">
              <img src="https://cdn-icons-png.flaticon.com/512/561/561188.png" alt="Email Icon" />
              <div>
                <strong>Email</strong>
                <a className="contact-email-link" href="mailto:emmanuelwisdomolamide@gmail.com">emmanuelwisdomolamide@gmail.com</a>
                <span>We’ll respond within 24 hours</span>
              </div>
            </div>

            <div className="info-block">
              <img src="https://cdn-icons-png.flaticon.com/512/684/684908.png" alt="Office Icon" />
              <div>
                <strong>Office</strong>
                <span>Abuja, Nigeria</span>
                <span>Available for virtual consultations</span>
              </div>
            </div>

           

            <div className="footer-social">
              <p>Connect with us</p>
              <a href="https://github.com/Lam-lamshi" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://x.com/Emmanuel176757" target="_blank" rel="noopener noreferrer" aria-label="X profile">
                <i className="fab fa-x-twitter"></i>
              </a>
              <a href="mailto:emmanuelwisdomolamide@gmail.com" aria-label="Email Emmanuel Wisdom">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="contact-form" data-aos="fade-left" data-aos-duration="1000">
            <h2>Send us a Message</h2>
            <p>
              Tell us about your Website idea and we’ll help make it a reality.
            </p>

            <form id="clickable" ref={formRef} onSubmit={submitForm} aria-busy={sending} onInput={event => {
              if (event.target.matches('input, textarea')) event.target.setCustomValidity('');
            }}>
              <div className="portfolio-honeypot" aria-hidden="true"><label htmlFor="botcheck">Leave this empty</label><input id="botcheck" name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" /></div>
              <div>
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  maxLength={5000}
                  placeholder="Tell us about your Website idea..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="send-btn" disabled={sending}>
                <i className="fas fa-paper-plane" aria-hidden="true"></i> {sending ? 'Sending…' : 'Send Message'}
              </button>
            </form>
            <p className="portfolio-form-status" data-state={status.kind} role="status" aria-live="polite" aria-atomic="true">{status.message}</p>

            <p className="privacy-note">
              Your name, email, and message are processed through <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">Web3Forms</a> so I can reply.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
