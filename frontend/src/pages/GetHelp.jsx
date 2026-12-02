
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './GetHelp.css';

function GetHelp() {
    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        supportType: '',
        preferredContact: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setSubmitted(true);
    };

    return (
        <main className="get-help-page">

            {/* HERO SECTION */}
            <section className="help-hero">
                <div className="help-hero-content">
                    <span className="eyebrow">YOU ARE NOT ALONE</span>

                    <h1>
                        You Deserve
                        <span> Support, Dignity and Hope.</span>
                    </h1>

                    <p>
                        Whatever you may be going through, reaching out
                        for support is a courageous step. Queen of Hope
                        is committed to creating supportive spaces where
                        women can find encouragement, guidance and hope.
                    </p>

                    <a href="#support-options" className="button-gold">
                        Explore Support Options
                    </a>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="help-intro section-container">
                <div className="help-intro-content">
                    <span className="eyebrow">A SAFE SPACE TO BEGIN</span>

                    <h2>It Is Okay to Ask for Help.</h2>

                    <p>
                        Sometimes life presents challenges that feel
                        overwhelming. You may be experiencing abuse,
                        discrimination, emotional struggles, financial
                        difficulties or uncertainty about your future.
                    </p>

                    <p>
                        You do not have to pretend that everything is
                        okay. Asking for support is not a sign of
                        weakness. It is a step towards finding strength,
                        healing and new possibilities.
                    </p>

                    <p>
                        Our goal is to listen, offer appropriate guidance
                        and help connect you with relevant support
                        opportunities and services.
                    </p>
                </div>

                <div className="help-intro-quote">
                    <div className="help-quote-icon">💜</div>

                    <h3>You Matter. Your Voice Matters. Your Story Matters.</h3>

                    <p>
                        Your circumstances do not define your worth.
                        There is hope beyond the challenges you face.
                    </p>
                </div>
            </section>

            {/* SUPPORT OPTIONS */}
            <section
                className="help-support-section"
                id="support-options"
            >
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">HOW WE CAN SUPPORT YOU</span>
                        <h2>Find the Support You Need</h2>
                        <p>
                            Explore some of the areas where you may
                            request guidance and support.
                        </p>
                    </div>

                    <div className="help-support-grid">

                        <div className="help-support-card">
                            <div className="help-support-icon">🛡️</div>
                            <h3>GBV and Abuse Support</h3>
                            <p>
                                Guidance and referrals for women
                                experiencing gender-based violence,
                                abuse, harassment or discrimination.
                            </p>
                        </div>

                        <div className="help-support-card">
                            <div className="help-support-icon">💗</div>
                            <h3>Emotional Support</h3>
                            <p>
                                A supportive environment where you can
                                express your concerns and seek
                                encouragement during difficult times.
                            </p>
                        </div>

                        <div className="help-support-card">
                            <div className="help-support-icon">🤝</div>
                            <h3>Mentorship and Guidance</h3>
                            <p>
                                Guidance to help you build confidence,
                                discover your potential and make
                                informed life decisions.
                            </p>
                        </div>

                        <div className="help-support-card">
                            <div className="help-support-icon">🌱</div>
                            <h3>Skills and Empowerment</h3>
                            <p>
                                Information about personal development,
                                skills training and economic empowerment
                                opportunities.
                            </p>
                        </div>

                        <div className="help-support-card">
                            <div className="help-support-icon">👭</div>
                            <h3>Community and Fellowship</h3>
                            <p>
                                Opportunities to connect with supportive
                                communities, fellowship groups and
                                empowerment activities.
                            </p>
                        </div>

                        <div className="help-support-card">
                            <div className="help-support-icon">🕊️</div>
                            <h3>Faith and Encouragement</h3>
                            <p>
                                Spiritual encouragement and fellowship
                                for those who would like faith-based
                                support as part of their journey.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="help-process section-container">

                <div className="section-heading">
                    <span className="eyebrow">TAKE THE FIRST STEP</span>
                    <h2>How to Request Support</h2>
                    <p>
                        Starting a conversation can be the beginning
                        of a positive change.
                    </p>
                </div>

                <div className="help-process-grid">

                    <div className="help-process-card">
                        <span className="help-step-number">01</span>
                        <h3>Reach Out</h3>
                        <p>
                            Use our support request form or contact
                            Queen of Hope through the Contact page.
                        </p>
                    </div>

                    <div className="help-process-card">
                        <span className="help-step-number">02</span>
                        <h3>Share Your Concern</h3>
                        <p>
                            Tell us what kind of assistance you are
                            looking for. Only share information you
                            feel safe sharing.
                        </p>
                    </div>

                    <div className="help-process-card">
                        <span className="help-step-number">03</span>
                        <h3>Explore Available Support</h3>
                        <p>
                            We can help identify appropriate guidance,
                            programmes or referral options, depending
                            on your needs.
                        </p>
                    </div>

                </div>
            </section>

            {/* SUPPORT REQUEST FORM */}
            <section className="help-request-section" id="help-request">

                <div className="help-request-container">

                    <div className="help-request-intro">
                        <span className="eyebrow">WE ARE HERE TO LISTEN</span>

                        <h2>Request Support</h2>

                        <p>
                            Complete the form to express your interest
                            in receiving support from Queen of Hope.
                            Share only the details you feel comfortable
                            providing.
                        </p>

                        <div className="help-request-note">
                            <span>🔒</span>

                            <div>
                                <h4>Your Safety Comes First</h4>
                                <p>
                                    If someone monitors your phone,
                                    email or internet activity, consider
                                    using a safer device or account.
                                    Do not submit this form if doing so
                                    could put you at risk.
                                </p>
                            </div>
                        </div>

                        <div className="help-contact-link">
                            <h3>Prefer another way to reach us?</h3>

                            <p>
                                Visit our Contact page to explore
                                available contact options.
                            </p>

                            <Link to="/contact" className="button-outline">
                                Contact Queen of Hope
                            </Link>
                        </div>
                    </div>

                    <div className="help-request-form-card">

                        {submitted ? (
                            <div className="help-success">

                                <div className="help-success-icon">💜</div>

                                <h2>Thank You for Reaching Out.</h2>

                                <p>
                                    Your form has been completed in this
                                    demonstration. It has not been sent
                                    to Queen of Hope yet.
                                </p>

                                <p>
                                    When we connect the form to our
                                    Django backend, support requests
                                    can be securely submitted and
                                    managed.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={() => {
                                        setSubmitted(false);
                                        setFormData({
                                            fullName: '',
                                            email: '',
                                            phone: '',
                                            supportType: '',
                                            preferredContact: '',
                                            message: ''
                                        });
                                    }}
                                >
                                    Submit Another Request
                                </button>

                            </div>
                        ) : (

                            <form onSubmit={handleSubmit}>

                                <h3>Tell Us How We Can Help</h3>

                                <div className="help-form-field">
                                    <label htmlFor="fullName">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        placeholder="Enter your name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="help-form-field">
                                    <label htmlFor="email">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="help-form-field">
                                    <label htmlFor="phone">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="help-form-field">
                                    <label htmlFor="supportType">
                                        What Kind of Support Do You Need?
                                    </label>

                                    <select
                                        id="supportType"
                                        name="supportType"
                                        value={formData.supportType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select support type
                                        </option>

                                        <option value="GBV and Abuse Support">
                                            GBV and Abuse Support
                                        </option>

                                        <option value="Emotional Support">
                                            Emotional Support
                                        </option>

                                        <option value="Mentorship">
                                            Mentorship and Guidance
                                        </option>

                                        <option value="Skills Development">
                                            Skills and Empowerment
                                        </option>

                                        <option value="Community Support">
                                            Community and Fellowship
                                        </option>

                                        <option value="Faith-Based Support">
                                            Faith-Based Support
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>

                                <div className="help-form-field">
                                    <label htmlFor="preferredContact">
                                        Preferred Way to Be Contacted
                                    </label>

                                    <select
                                        id="preferredContact"
                                        name="preferredContact"
                                        value={formData.preferredContact}
                                        onChange={handleChange}
                                    >
                                        <option value="">
                                            Select preference
                                        </option>

                                        <option value="Phone">
                                            Phone Call
                                        </option>

                                        <option value="Email">
                                            Email
                                        </option>

                                        <option value="WhatsApp">
                                            WhatsApp
                                        </option>
                                    </select>
                                </div>

                                <div className="help-form-field">
                                    <label htmlFor="message">
                                        How Can We Support You?
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        placeholder="Share only what you feel comfortable sharing..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <p className="help-form-privacy">
                                    Please avoid including passwords,
                                    identification numbers or other
                                    highly sensitive personal details.
                                </p>

                                <button
                                    type="submit"
                                    className="button-gold help-submit"
                                >
                                    Submit Support Request
                                </button>

                                <p className="help-form-disclaimer">
                                    This demonstration form does not
                                    transmit or store your information.
                                    It is not an emergency response service.
                                </p>

                            </form>
                        )}

                    </div>
                </div>
            </section>

            {/* SAFETY SECTION */}
            <section className="help-safety-section">

                <div className="section-container">

                    <div className="help-safety-content">

                        <span className="eyebrow">IMPORTANT SAFETY INFORMATION</span>

                        <h2>If You Are in Immediate Danger</h2>

                        <p>
                            Your immediate safety is more important
                            than completing this form. If you are in
                            immediate danger, move to a safer place
                            if possible and contact local emergency
                            services or someone you trust.
                        </p>

                        <p>
                            If you are experiencing violence or abuse,
                            consider seeking assistance from a qualified
                            healthcare professional, a recognised GBV
                            support organisation or appropriate
                            protection services.
                        </p>

                        <p>
                            Do not confront an abusive person or make
                            changes to your safety arrangements if
                            doing so could increase your risk.
                        </p>

                        <Link to="/contact" className="button-outline">
                            Explore Contact Options
                        </Link>

                    </div>

                </div>
            </section>

            {/* FINAL CTA */}
            <section className="help-final-cta">

                <div className="section-container">

                    <span className="eyebrow">THERE IS HOPE</span>

                    <h2>Your Story Is Not Over.</h2>

                    <p>
                        You deserve dignity, respect, opportunity
                        and a future filled with hope.
                    </p>

                    <Link to="/join" className="button-gold">
                        Join Our Community
                    </Link>

                </div>
            </section>

        </main>
    );
}

export default GetHelp;
