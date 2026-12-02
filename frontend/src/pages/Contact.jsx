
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

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        // This currently validates the form in the browser.
        // We will connect it to Django later.
        setSubmitted(true);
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
                                    <p>Contact email to be confirmed</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <Phone size={22} />
                                </div>

                                <div>
                                    <h3>Phone Number</h3>
                                    <p>Phone number to be confirmed</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <MapPin size={22} />
                                </div>

                                <div>
                                    <h3>Location</h3>
                                    <p>Location details to be confirmed</p>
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
                                    Your form has been completed.
                                    Message submission will be enabled
                                    when we connect this form to Django.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={() => {
                                        setSubmitted(false);
                                        setFormData({
                                            name: '',
                                            email: '',
                                            phone: '',
                                            subject: 'General Enquiry',
                                            message: ''
                                        });
                                    }}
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

                                <button
                                    type="submit"
                                    className="contact-submit"
                                >
                                    Send Message
                                    <Send size={17} />
                                </button>
                            </form>
                        )}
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
