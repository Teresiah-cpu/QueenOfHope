
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './GetHelp.css';

function GetHelp() {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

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

        if (error) {
            setError('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError('');

        const supportRequest = {
            full_name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            support_type: formData.supportType,
            preferred_contact: formData.preferredContact,
            message: formData.message
        };

        try {
            const response = await fetch(
                'https://queen-of-hope-backend.onrender.com/api/support-request/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(supportRequest)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                const errorMessage =
                    typeof data === 'object'
                        ? Object.entries(data)
                            .map(([field, messages]) => {
                                const readableMessages = Array.isArray(messages)
                                    ? messages.join(', ')
                                    : String(messages);

                                return `${field}: ${readableMessages}`;
                            })
                            .join(' | ')
                        : 'Please check your information and try again.';

                throw new Error(
                    errorMessage || 'Your request could not be submitted.'
                );
            }

            setSubmitted(true);

        } catch (err) {
            setError(
                err.message ||
                'Unable to submit your request. Please check your connection and try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleReset = () => {
        setSubmitted(false);
        setError('');

        setFormData({
            fullName: '',
            email: '',
            phone: '',
            supportType: '',
            preferredContact: '',
            message: ''
        });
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

            {/* KENYAN EMERGENCY CONTACTS */}
            <section className="help-emergency-section">
                <div className="section-container">

                    <div className="help-emergency-warning">
                        <span className="help-emergency-icon">⚠️</span>

                        <div>
                            <h2>Are You in Immediate Danger?</h2>

                            <p>
                                Do not wait for Queen of Hope to respond.
                                Queen of Hope is not an emergency-response
                                service. If you or someone else is in
                                immediate danger, move to a safer place
                                if possible and contact emergency services
                                or a trusted person.
                            </p>
                        </div>
                    </div>

                    <div className="help-emergency-heading">
                        <span className="eyebrow">
                            KENYA EMERGENCY AND SUPPORT CONTACTS
                        </span>

                        <h2>Help Is Available</h2>

                        <p>
                            You can contact the following services
                            directly for emergency assistance and
                            specialist support.
                        </p>
                    </div>

                    <div className="help-emergency-grid">

                        <div className="help-emergency-card">
                            <h3>Police Emergency</h3>

                            <p>
                                For immediate danger or urgent police
                                assistance.
                            </p>

                            <a href="tel:999">999</a>
                            <a href="tel:112">112</a>
                            <a href="tel:911">911</a>
                        </div>

                        <div className="help-emergency-card">
                            <h3>GBV Support Helpline</h3>

                            <p>
                                National helpline for gender-based
                                violence support, counselling and
                                referrals.
                            </p>

                            <a href="tel:1195">1195</a>

                            <span className="help-emergency-detail">
                                Available 24 hours
                            </span>
                        </div>

                        <div className="help-emergency-card">
                            <h3>Child Helpline</h3>

                            <p>
                                Free support for children in need
                                of care and protection.
                            </p>

                            <a href="tel:116">116</a>

                            <span className="help-emergency-detail">
                                Free, available 24 hours
                            </span>

                            <a
                                href="https://wa.me/254722116116"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="help-emergency-whatsapp"
                            >
                                WhatsApp: 0722 116 116
                            </a>
                        </div>

                    </div>

                    <p className="help-emergency-note">
                        These are external support services. Queen of Hope
                        does not operate or control these helplines.
                        If a number does not connect, seek assistance
                        through another official emergency or protection
                        service.
                    </p>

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
                                    Your support request has been
                                    submitted successfully to Queen
                                    of Hope.
                                </p>

                                <p>
                                    Please remember that this form is
                                    not an emergency service and does
                                    not guarantee an immediate response.
                                </p>

                                <button
                                    type="button"
                                    className="button-royal"
                                    onClick={handleReset}
                                >
                                    Submit Another Request
                                </button>

                            </div>
                        ) : (

                            <form onSubmit={handleSubmit}>

                                <h3>Tell Us How We Can Help</h3>

                                {error && (
                                    <div
                                        className="help-form-error"
                                        role="alert"
                                    >
                                        <strong>Submission failed.</strong>
                                        <p>{error}</p>
                                        <p>
                                            Your information has not been
                                            confirmed as saved. Please try
                                            again.
                                        </p>
                                    </div>
                                )}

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
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? 'Submitting...'
                                        : 'Submit Support Request'}
                                </button>

                                <p className="help-form-disclaimer">
                                    This form sends your request to
                                    Queen of Hope. It is not an
                                    emergency-response service and
                                    submission does not guarantee an
                                    immediate response.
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
                            if possible and contact emergency services
                            or someone you trust.
                        </p>

                        <p>
                            In Kenya, you can call Police Emergency
                            on 999, 112 or 911. For gender-based
                            violence support, call 1195. For child
                            protection assistance, call 116.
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
