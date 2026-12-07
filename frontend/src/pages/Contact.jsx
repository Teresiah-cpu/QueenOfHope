
import { useState } from 'react';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle
} from 'lucide-react';

import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Enquiry',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSubmitting(true);
        setError('');

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/contact/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const errorMessage = Object.entries(data)
                    .map(([field, messages]) => {
                        const details = Array.isArray(messages)
                            ? messages.join(', ')
                            : String(messages);

                        return `${field}: ${details}`;
                    })
                    .join(' | ');

                throw new Error(
                    errorMessage || 'Unable to submit your message.'
                );
            }

            setSubmitted(true);

        } catch (err) {
            console.error('Contact form error:', err);

            setError(
                err.message ||
                'Something went wrong. Please try again.'
            );

        } finally {
            setSubmitting(false);
        }
    }

    function resetForm() {
        setSubmitted(false);
        setError('');

        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: 'General Enquiry',
            message: ''
        });
    }

    return (
        <main className="contact-page">

            {/* HERO */}
            <section className="contact-hero">
                <div className="contact-hero-content">
                    <span className="eyebrow">
                        WE WOULD LOVE TO HEAR FROM YOU
                    </span>

                    <h1>Contact Us</h1>

                    <p>
                        Whether you have a question, need support,
                        want to collaborate or would like to join
                        our community, we are here to listen.
                    </p>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="contact-intro section-container">
                <span className="eyebrow">LET'S CONNECT</span>

                <h2>Your Voice Matters</h2>

                <p>
                    At Queen of Hope, we believe meaningful change
                    begins with connection. Reach out to us and
                    let us explore how we can support, encourage
                    and work together.
                </p>
            </section>

            {/* CONTACT CONTENT */}
            <section className="contact-main">
                <div className="section-container contact-layout">

                    {/* CONTACT INFORMATION */}
                    <div className="contact-info">
                        <span className="eyebrow">
                            GET IN TOUCH
                        </span>

                        <h2>We Are Ready to Listen</h2>

                        <p>
                            Contact us for information about our
                            programs, activities, partnerships
                            and support services.
                        </p>

                        <div className="contact-info-list">

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <Mail size={22} />
                                </div>

                                <div>
                                    <h3>Email Address</h3>
                                    <p>
                                        <a href="mailto:terrywambo2018@gmail.com">
                                            terrywambo2018@gmail.com
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <Phone size={22} />
                                </div>

                                <div>
                                    <h3>Phone Number</h3>
                                    <p>
                                        <a href="tel:+254741626119">
                                            0741626119
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <MapPin size={22} />
                                </div>

                                <div>
                                    <h3>Location</h3>
                                    <p>Nairobi, Kenya</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <Clock size={22} />
                                </div>

                                <div>
                                    <h3>Working Hours</h3>
                                    <p>Contact us to confirm availability</p>
                                </div>
                            </div>

                        </div>

                        <div className="contact-encouragement">
                            <MessageCircle size={23} />

                            <p>
                                Every conversation matters.
                                We welcome your questions,
                                ideas and opportunities to collaborate.
                            </p>
                        </div>
                    </div>

                    {/* CONTACT FORM */}
                    <div className="contact-form-card">
                        <div className="contact-form-heading">
                            <h2>Send Us a Message</h2>

                            <p>
                                Fill in the form below and tell us
                                how we can assist you.
                            </p>
                        </div>

                        {submitted ? (
                            <div className="contact-success">
                                <Send size={35} />

                                <h3>Thank You for Reaching Out!</h3>

                                <p>
                                    Your message has been successfully
                                    submitted. Thank you for contacting
                                    Queen of Hope. We appreciate hearing
                                    from you.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={resetForm}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form
                                className="contact-form"
                                onSubmit={handleSubmit}
                            >
                                <div className="contact-form-row">
                                    <div className="contact-field">
                                        <label htmlFor="contact-name">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            id="contact-name"
                                            name="name"
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="contact-field">
                                        <label htmlFor="contact-email">
                                            Email Address *
                                        </label>

                                        <input
                                            type="email"
                                            id="contact-email"
                                            name="email"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="contact-form-row">
                                    <div className="contact-field">
                                        <label htmlFor="contact-phone">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            id="contact-phone"
                                            name="phone"
                                            placeholder="Enter your phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="contact-field">
                                        <label htmlFor="contact-subject">
                                            Enquiry Type *
                                        </label>

                                        <select
                                            id="contact-subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option>General Enquiry</option>
                                            <option>Women Empowerment</option>
                                            <option>Programs and Activities</option>
                                            <option>Meetings and Events</option>
                                            <option>Partnership</option>
                                            <option>Volunteering</option>
                                            <option>Support and Assistance</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-message">
                                        Your Message *
                                    </label>

                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows="6"
                                        placeholder="Write your message here..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {error && (
                                    <p
                                        role="alert"
                                        style={{ color: 'red' }}
                                    >
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="contact-submit"
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? 'Sending...'
                                        : 'Send Message'
                                    }
                                    <Send size={17} />
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </section>

            {/* GOOGLE MAP */}
            <section className="contact-map-section">
                <div className="section-container">

                    <div className="contact-map-heading">
                        <span className="eyebrow">
                            OUR LOCATION
                        </span>

                        <h2>Find Us in Nairobi</h2>

                        <p>
                            Queen of Hope is based in Nairobi, Kenya.
                            Contact us for further location details.
                        </p>
                    </div>

                    <div className="contact-map-container">
                        <iframe
                            title="Map showing Nairobi, Kenya"
                            src="https://maps.google.com/maps?q=Nairobi%2C%20Kenya&t=&z=12&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>

                </div>
            </section>

            {/* CLOSING CTA */}
            <section className="contact-cta">
                <div className="section-container">
                    <span className="eyebrow">
                        TOGETHER WE CAN MAKE A DIFFERENCE
                    </span>

                    <h2>Let's Build a Community of Hope</h2>

                    <p>
                        Connect with Queen of Hope and become part
                        of a journey that promotes dignity,
                        empowerment and positive change.
                    </p>
                </div>
            </section>

        </main>
    );
}

export default Contact;
