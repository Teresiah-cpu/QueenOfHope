
import { useState, useEffect } from 'react';
import './Donate.css';

function Donate() {
    const [amount, setAmount] = useState('1000');
    const [frequency, setFrequency] = useState('One-time');
    const [customAmount, setCustomAmount] = useState('');

    const [donorName, setDonorName] = useState('');
    const [donorEmail, setDonorEmail] = useState('');
    const [donorPhone, setDonorPhone] = useState('');
    const [purpose, setPurpose] = useState('');

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState('');
    const [donationResult, setDonationResult] = useState(null);

    const [paymentResult, setPaymentResult] = useState(null);
    const [paymentError, setPaymentError] = useState('');

    const [verifiedPayment, setVerifiedPayment] = useState(null);
    const [isCheckingPayment, setIsCheckingPayment] = useState(false);
    const [verificationMessage, setVerificationMessage] = useState('');
    const [paymentCheckAttempt, setPaymentCheckAttempt] = useState(0);

    const donationAmounts = ['500', '1000', '2500', '5000'];

    const selectedAmount = amount === 'Other'
        ? customAmount
        : amount;

    const purposeMapping = {
        'General Support': 'general',
        "Women's Empowerment": 'empowerment',
        'Community Outreach': 'outreach',
        'Mentorship': 'mentorship',
        'GBV Awareness': 'gbv',
    };

    useEffect(() => {
        const checkoutId = paymentResult?.checkout_request_id;
        const statusToken = donationResult?.status_token;

        if (!checkoutId) return;

        if (!statusToken) {
            setIsCheckingPayment(false);
            setVerificationMessage(
                'Payment verification credentials are missing. Please contact Queen of Hope for assistance.'
            );
            return;
        }

        let isActive = true;
        let timeoutId;
        let attempts = 0;

        const maximumAttempts = 40;

        setIsCheckingPayment(true);
        setVerificationMessage(
            'Waiting for M-Pesa payment confirmation...'
        );

        const checkPaymentStatus = async () => {
            if (!isActive) return;

            attempts += 1;

            try {
                const queryParams = new URLSearchParams({
                    checkout_request_id: checkoutId,
                    status_token: statusToken,
                });

                const response = await fetch(
                    `https://queen-of-hope-backend.onrender.com/api/donations/payment-status/?${queryParams.toString()}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Unable to check payment status.'
                    );
                }

                if (!isActive) return;

                setVerifiedPayment(data);

                if (data.payment_status === 'successful') {
                    setIsCheckingPayment(false);
                    setVerificationMessage(
                        'Your M-Pesa payment has been confirmed successfully.'
                    );
                    return;
                }

                if (data.payment_status === 'failed') {
                    setIsCheckingPayment(false);
                    setVerificationMessage(
                        'Safaricom has reported that this payment was unsuccessful.'
                    );
                    return;
                }

                if (attempts >= maximumAttempts) {
                    setIsCheckingPayment(false);
                    setVerificationMessage(
                        'Your payment is still awaiting confirmation. You can check again shortly.'
                    );
                    return;
                }

            } catch (error) {
                console.error('Payment status check error:', error);

                if (attempts >= maximumAttempts) {
                    if (isActive) {
                        setIsCheckingPayment(false);
                        setVerificationMessage(
                            'We could not confirm your payment yet. Please check again shortly.'
                        );
                    }
                    return;
                }
            }

            if (isActive) {
                timeoutId = setTimeout(checkPaymentStatus, 3000);
            }
        };

        checkPaymentStatus();

        return () => {
            isActive = false;
            clearTimeout(timeoutId);
        };

    }, [
        paymentResult?.checkout_request_id,
        donationResult?.status_token,
        paymentCheckAttempt
    ]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setApiError('');
        setPaymentError('');
        setPaymentResult(null);
        setVerifiedPayment(null);
        setVerificationMessage('');

        const numericAmount = Number(selectedAmount);

        if (
            !selectedAmount ||
            !Number.isInteger(numericAmount) ||
            numericAmount <= 0
        ) {
            setApiError(
                'Please enter a valid whole-number donation amount.'
            );
            return;
        }

        if (!purposeMapping[purpose]) {
            setApiError(
                'Please select a valid donation purpose.'
            );
            return;
        }

        setIsSubmitting(true);

        const donationData = {
            donor_name: donorName.trim(),
            donor_email: donorEmail.trim(),
            donor_phone: donorPhone.trim(),
            amount: numericAmount,
            frequency: frequency === 'One-time'
                ? 'one-time'
                : 'monthly',
            purpose: purposeMapping[purpose],
        };

        let createdDonation;

        try {
            const response = await fetch(
                'https://queen-of-hope-backend.onrender.com/api/donations/create/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(donationData),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                const errorMessages = data.errors
                    ? Object.entries(data.errors)
                        .map(([field, messages]) => {
                            const message = Array.isArray(messages)
                                ? messages.join(', ')
                                : String(messages);

                            return `${field}: ${message}`;
                        })
                        .join(' | ')
                    : data.message || 'Unable to save donation.';

                throw new Error(errorMessages);
            }

            if (!data.status_token) {
                throw new Error(
                    'Donation was saved, but the payment security token was not returned. Please contact Queen of Hope before attempting payment.'
                );
            }

            createdDonation = data;

            setDonationResult({
                ...data,
                amount: numericAmount,
            });

            setSubmitted(true);

        } catch (error) {
            console.error('Donation submission error:', error);

            setApiError(
                error.message ||
                'Unable to save your donation. Please try again.'
            );

            setIsSubmitting(false);
            return;
        }

        try {
            const paymentResponse = await fetch(
                `https://queen-of-hope-backend.onrender.com/api/donations/${createdDonation.donation_id}/stk-push/`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({}),
                }
            );

            const paymentData = await paymentResponse.json();

            console.log('STK PUSH HTTP STATUS:', paymentResponse.status);
            console.log('STK PUSH RESPONSE:', paymentData);

            if (!paymentResponse.ok || !paymentData.success) {
                throw new Error(
                    paymentData.message ||
                    'Unable to initiate M-Pesa payment.'
                );
            }

            setPaymentResult(paymentData);

        } catch (error) {
            console.error('M-Pesa payment initiation error:', error);

            setPaymentError(
                error.message ||
                'Your donation was saved, but the M-Pesa request could not be confirmed.'
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCheckPaymentAgain = () => {
        setVerifiedPayment(null);
        setVerificationMessage('');
        setPaymentCheckAttempt(previous => previous + 1);
    };

    const handleNewDonation = () => {
        setSubmitted(false);
        setIsSubmitting(false);

        setDonationResult(null);
        setPaymentResult(null);
        setVerifiedPayment(null);

        setIsCheckingPayment(false);
        setVerificationMessage('');
        setPaymentCheckAttempt(0);

        setApiError('');
        setPaymentError('');

        setAmount('1000');
        setCustomAmount('');
        setFrequency('One-time');

        setDonorName('');
        setDonorEmail('');
        setDonorPhone('');
        setPurpose('');
    };

    return (
        <main className="donate-page">

            {/* DONATION CAMPAIGN HERO */}
            <section className="donate-hero">

                <div className="donate-hero-content">

                    <div className="donate-hero-copy">

                        <span className="eyebrow">
                            A GIFT OF HOPE · A FUTURE OF POSSIBILITIES
                        </span>

                        <h1>
                            A Little Giving.
                            <span>A Lifetime of Hope.</span>
                        </h1>

                        <p>
                            Behind every woman is a story worth supporting.
                            Your generosity helps create safer spaces,
                            brighter opportunities and a future where
                            women can rise with confidence and dignity.
                        </p>

                        <div className="donate-hero-actions">

                            <a
                                href="#donation-form"
                                className="button-gold"
                            >
                                Give Hope Today
                                <span aria-hidden="true">→</span>
                            </a>

                            <a
                                href="#donate-impact"
                                className="donate-hero-secondary"
                            >
                                Discover Your Impact
                            </a>

                        </div>

                        <div className="donate-hero-signature">
                            <span className="donate-hero-signature-line"></span>
                            <span>Every gift carries a story of hope.</span>
                        </div>

                    </div>

                    <div className="donate-hero-art" aria-label="An artistic illustration celebrating generosity and hope">

                        <div className="donate-art-orbit donate-art-orbit-one"></div>
                        <div className="donate-art-orbit donate-art-orbit-two"></div>

                        <div className="donate-art-sun"></div>

                        <div className="donate-art-heart">
                            <span>♡</span>
                        </div>

                        <div className="donate-art-main-card">

                            <span className="donate-art-overline">
                                THE POWER OF GIVING
                            </span>

                            <div className="donate-art-flower">
                                <span>✳</span>
                            </div>

                            <h2>
                                When we give,
                                <em>hope grows.</em>
                            </h2>

                            <p>
                                Together, we can make a meaningful difference
                                in the lives of women and communities.
                            </p>

                            <span className="donate-art-card-footer">
                                QUEEN OF HOPE
                            </span>

                        </div>

                        <div className="donate-art-floating donate-art-gift">
                            <span className="donate-art-mini-icon">✦</span>
                            <div>
                                <strong>Every gift</strong>
                                <small>makes a difference</small>
                            </div>
                        </div>

                        <div className="donate-art-floating donate-art-hope">
                            <span className="donate-art-hope-icon">♡</span>
                            <div>
                                <strong>Give with love</strong>
                                <small>Inspire a new beginning</small>
                            </div>
                        </div>

                        <span className="donate-art-sparkle donate-sparkle-one">✦</span>
                        <span className="donate-art-sparkle donate-sparkle-two">✧</span>
                        <span className="donate-art-sparkle donate-sparkle-three">✦</span>

                    </div>

                </div>

                <div className="donate-hero-bottom">
                    <span>GIVE</span>
                    <span className="donate-bottom-dot"></span>
                    <span>EMPOWER</span>
                    <span className="donate-bottom-dot"></span>
                    <span>INSPIRE</span>
                    <span className="donate-bottom-dot"></span>
                    <span>RESTORE HOPE</span>
                </div>

            </section>

            {/* WHY DONATE SECTION */}
            <section
                className="donate-impact section-container"
                id="donate-impact"
            >

                <div className="section-heading">

                    <span className="eyebrow">
                        YOUR SUPPORT MATTERS
                    </span>

                    <h2>Why Your Donation Matters</h2>

                    <p>
                        Your generosity helps us continue our mission
                        of restoring hope, dignity and opportunities.
                    </p>

                </div>

                <div className="donate-impact-grid">

                    <div className="donate-impact-card">
                        <div className="donate-icon">💜</div>
                        <h3>Women's Empowerment</h3>
                        <p>
                            Support programmes that equip women with
                            knowledge, confidence, skills and opportunities.
                        </p>
                    </div>

                    <div className="donate-impact-card">
                        <div className="donate-icon">🤝</div>
                        <h3>Community Support</h3>
                        <p>
                            Help us reach vulnerable individuals and
                            communities through outreach initiatives.
                        </p>
                    </div>

                    <div className="donate-impact-card">
                        <div className="donate-icon">🌱</div>
                        <h3>Skills and Mentorship</h3>
                        <p>
                            Contribute towards mentorship, personal
                            development and economic empowerment.
                        </p>
                    </div>

                    <div className="donate-impact-card">
                        <div className="donate-icon">🕊️</div>
                        <h3>Hope and Healing</h3>
                        <p>
                            Help create supportive spaces where women
                            can find encouragement, dignity and hope.
                        </p>
                    </div>

                </div>
            </section>

            {/* DONATION FORM SECTION */}
            <section
                className="donate-form-section"
                id="donation-form"
            >

                <div className="donate-form-container">

                    <div className="donate-form-intro">

                        <span className="eyebrow">
                            BE PART OF THE CHANGE
                        </span>

                        <h2>Make Your Donation</h2>

                        <p>
                            Choose an amount that works for you.
                            Every contribution, big or small, makes a difference.
                        </p>

                        <div className="donate-note">
                            <span>💛</span>
                            <p>
                                Giving is an act of love. Thank you for
                                standing with Queen of Hope.
                            </p>
                        </div>

                    </div>

                    <div className="donate-form-card">

                        {submitted ? (

                            <div className="donate-success">

                                <div className="donate-success-icon">
                                    💜
                                </div>

                                {verifiedPayment?.payment_status === 'successful' ? (
                                    <>
                                        <h2>Payment Successful!</h2>
                                        <p>
                                            Thank you! Queen of Hope has
                                            received confirmation of your
                                            M-Pesa donation.
                                        </p>
                                    </>
                                ) : verifiedPayment?.payment_status === 'failed' ? (
                                    <>
                                        <h2>Payment Unsuccessful</h2>
                                        <p>
                                            Your payment was not completed.
                                            Your donation details remain saved.
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <h2>Thank You!</h2>
                                        <p>
                                            Your donation details have been
                                            received by Queen of Hope.
                                        </p>
                                    </>
                                )}

                                <p>
                                    Donation reference:
                                    <strong>
                                        {' '}#{donationResult?.donation_id}
                                    </strong>
                                </p>

                                <p>
                                    Donation amount:
                                    <strong>
                                        {' '}KSh {Number(
                                            donationResult?.amount || selectedAmount
                                        ).toLocaleString()}
                                    </strong>
                                </p>

                                <p>
                                    Payment status:
                                    <strong>
                                        {' '}
                                        {verifiedPayment?.payment_status ||
                                            donationResult?.payment_status ||
                                            'pending'}
                                    </strong>
                                </p>

                                {verifiedPayment?.payment_status === 'successful' && (
                                    <div className="donate-payment-message">
                                        <h3>Payment Confirmed!</h3>
                                        <p>M-Pesa receipt number:</p>
                                        <p>
                                            <strong>
                                                {verifiedPayment.mpesa_receipt_number}
                                            </strong>
                                        </p>
                                        <p>
                                            Your contribution has been
                                            successfully verified. Thank you
                                            for supporting Queen of Hope.
                                        </p>
                                    </div>
                                )}

                                {(!verifiedPayment ||
                                    verifiedPayment.payment_status === 'pending') && (
                                    <div className="donate-payment-message">
                                        <h3>M-Pesa Payment</h3>

                                        {paymentResult && (
                                            <p>
                                                {paymentResult.customer_message ||
                                                    'An M-Pesa payment request has been sent to your phone.'}
                                            </p>
                                        )}

                                        <p>
                                            {verificationMessage ||
                                                'Please check your phone and complete the M-Pesa payment prompt.'}
                                        </p>

                                        {isCheckingPayment && (
                                            <p>Checking payment status...</p>
                                        )}

                                        {!isCheckingPayment && paymentResult && (
                                            <button
                                                type="button"
                                                className="button-royal"
                                                onClick={handleCheckPaymentAgain}
                                            >
                                                Check Payment Again
                                            </button>
                                        )}
                                    </div>
                                )}

                                {verifiedPayment?.payment_status === 'failed' && (
                                    <div
                                        className="donate-payment-error"
                                        role="alert"
                                    >
                                        <h3>Payment Not Completed</h3>
                                        <p>
                                            {verifiedPayment.result_description ||
                                                'Safaricom reported that the payment was unsuccessful.'}
                                        </p>
                                        <p>
                                            Please contact Queen of Hope if
                                            you need assistance.
                                        </p>
                                    </div>
                                )}

                                {paymentError && (
                                    <div
                                        className="donate-payment-error"
                                        role="alert"
                                        style={{
                                            color: '#b42318',
                                            marginTop: '15px',
                                            lineHeight: '1.6',
                                        }}
                                    >
                                        <h3>Payment Request Not Confirmed</h3>
                                        <p>{paymentError}</p>
                                        <p>
                                            Your donation details have already
                                            been saved. Please contact Queen of
                                            Hope before submitting another
                                            donation.
                                        </p>
                                    </div>
                                )}

                                <button
                                    className="button-royal"
                                    type="button"
                                    onClick={handleNewDonation}
                                    disabled={isCheckingPayment}
                                >
                                    Make Another Donation
                                </button>

                            </div>

                        ) : (

                            <form onSubmit={handleSubmit}>

                                <h3>1. Choose Your Donation</h3>

                                <label className="donate-label">
                                    Donation Amount (KSh)
                                </label>

                                <div className="donation-amounts">

                                    {donationAmounts.map((value) => (
                                        <button
                                            type="button"
                                            key={value}
                                            className={
                                                amount === value
                                                    ? 'amount-option active'
                                                    : 'amount-option'
                                            }
                                            onClick={() => {
                                                setAmount(value);
                                                setCustomAmount('');
                                            }}
                                        >
                                            KSh {Number(value).toLocaleString()}
                                        </button>
                                    ))}

                                    <button
                                        type="button"
                                        className={
                                            amount === 'Other'
                                                ? 'amount-option active'
                                                : 'amount-option'
                                        }
                                        onClick={() => setAmount('Other')}
                                    >
                                        Other Amount
                                    </button>

                                </div>

                                {amount === 'Other' && (
                                    <div className="donate-field">
                                        <label htmlFor="customAmount">
                                            Enter Amount (KSh)
                                        </label>

                                        <input
                                            type="number"
                                            id="customAmount"
                                            min="1"
                                            step="1"
                                            placeholder="Enter your amount"
                                            value={customAmount}
                                            onChange={(e) =>
                                                setCustomAmount(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                )}

                                <label className="donate-label">
                                    Donation Frequency
                                </label>

                                <div className="donation-frequency">

                                    {['One-time', 'Monthly'].map((option) => (
                                        <button
                                            type="button"
                                            key={option}
                                            className={
                                                frequency === option
                                                    ? 'frequency-option active'
                                                    : 'frequency-option'
                                            }
                                            onClick={() => setFrequency(option)}
                                        >
                                            {option}
                                        </button>
                                    ))}

                                </div>

                                <div className="donate-divider"></div>

                                <h3>2. Your Details</h3>

                                <div className="donate-field">
                                    <label htmlFor="donorName">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="donorName"
                                        placeholder="Enter your full name"
                                        value={donorName}
                                        onChange={(e) =>
                                            setDonorName(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="donate-field">
                                    <label htmlFor="donorEmail">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="donorEmail"
                                        placeholder="Enter your email address"
                                        value={donorEmail}
                                        onChange={(e) =>
                                            setDonorEmail(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="donate-field">
                                    <label htmlFor="donorPhone">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="donorPhone"
                                        placeholder="e.g. 07XXXXXXXX"
                                        value={donorPhone}
                                        onChange={(e) =>
                                            setDonorPhone(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="donate-field">
                                    <label htmlFor="donationPurpose">
                                        Where Would You Like to Support?
                                    </label>

                                    <select
                                        id="donationPurpose"
                                        value={purpose}
                                        onChange={(e) =>
                                            setPurpose(e.target.value)
                                        }
                                        required
                                    >
                                        <option value="">
                                            Select an area
                                        </option>
                                        <option value="General Support">
                                            General Support
                                        </option>
                                        <option value="Women's Empowerment">
                                            Women's Empowerment
                                        </option>
                                        <option value="Community Outreach">
                                            Community Outreach
                                        </option>
                                        <option value="Mentorship">
                                            Mentorship and Skills Development
                                        </option>
                                        <option value="GBV Awareness">
                                            GBV Awareness and Prevention
                                        </option>
                                    </select>
                                </div>

                                <div className="donation-summary">
                                    <span>Selected Donation</span>
                                    <strong>
                                        KSh {Number(
                                            selectedAmount || 0
                                        ).toLocaleString()}
                                    </strong>
                                    <small>{frequency} donation</small>
                                </div>

                                {apiError && (
                                    <p
                                        role="alert"
                                        style={{
                                            color: '#b42318',
                                            marginBottom: '15px',
                                            lineHeight: '1.6',
                                        }}
                                    >
                                        {apiError}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="button-gold donate-submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting
                                        ? 'Submitting Donation...'
                                        : 'Continue with Donation'}
                                </button>

                                <p className="donate-disclaimer">
                                    Your donation details will be submitted
                                    to Queen of Hope. An M-Pesa payment prompt
                                    will be requested after your details are
                                    saved. Your donation is only confirmed
                                    after payment verification.
                                </p>

                                <p className="donate-disclaimer">
                                    Monthly donations currently record your
                                    selected frequency. Automatic monthly
                                    payments are not yet enabled.
                                </p>

                            </form>

                        )}

                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="donate-final-cta">

                <div className="section-container">

                    <span className="eyebrow">
                        TOGETHER WE CAN
                    </span>

                    <h2>
                        Be Part of Someone's Story of Hope.
                    </h2>

                    <p>
                        Your kindness can help someone discover their
                        strength, rebuild their confidence and embrace
                        a brighter future.
                    </p>

                    <a href="/join" className="button-outline">
                        Join Our Community
                    </a>

                </div>

            </section>

        </main>
    );
}

export default Donate;
