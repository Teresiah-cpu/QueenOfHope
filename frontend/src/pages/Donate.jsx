
import { useState, useEffect } from 'react';
import './Donate.css';

function Donate() {
    const [amount, setAmount] = useState('1000');
    const [frequency, setFrequency] = useState('One-time');
    const [customAmount, setCustomAmount] = useState('');

    // Donor information
    const [donorName, setDonorName] = useState('');
    const [donorEmail, setDonorEmail] = useState('');
    const [donorPhone, setDonorPhone] = useState('');
    const [purpose, setPurpose] = useState('');

    // Donation submission states
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState('');
    const [donationResult, setDonationResult] = useState(null);

    // M-Pesa payment states
    const [paymentResult, setPaymentResult] = useState(null);
    const [paymentError, setPaymentError] = useState('');

    // Verified payment information
    const [verifiedPayment, setVerifiedPayment] = useState(null);
    const [isCheckingPayment, setIsCheckingPayment] = useState(false);
    const [verificationMessage, setVerificationMessage] = useState('');
    const [paymentCheckAttempt, setPaymentCheckAttempt] = useState(0);

    // Available donation amounts
    const donationAmounts = ['500', '1000', '2500', '5000'];

    // Determine selected donation amount
    const selectedAmount = amount === 'Other'
        ? customAmount
        : amount;

    // Convert frontend donation purposes to Django values
    const purposeMapping = {
        'General Support': 'general',
        "Women's Empowerment": 'empowerment',
        'Community Outreach': 'outreach',
        'Mentorship': 'mentorship',
        'GBV Awareness': 'gbv',
    };

    // =====================================================
    // AUTOMATIC M-PESA PAYMENT STATUS CHECKING
    // =====================================================

    useEffect(() => {
        const checkoutId = paymentResult?.checkout_request_id;
        const statusToken = donationResult?.status_token;

        if (!checkoutId) {
            return;
        }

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
                    `http://127.0.0.1:8000/api/donations/payment-status/?${queryParams.toString()}`
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Unable to check payment status.'
                    );
                }

                if (!isActive) return;

                setVerifiedPayment(data);

                // Payment successfully verified
                if (data.payment_status === 'successful') {
                    setIsCheckingPayment(false);

                    setVerificationMessage(
                        'Your M-Pesa payment has been confirmed successfully.'
                    );

                    return;
                }

                // Payment failed
                if (data.payment_status === 'failed') {
                    setIsCheckingPayment(false);

                    setVerificationMessage(
                        'Safaricom has reported that this payment was unsuccessful.'
                    );

                    return;
                }

                // Payment still pending
                if (attempts >= maximumAttempts) {
                    setIsCheckingPayment(false);

                    setVerificationMessage(
                        'Your payment is still awaiting confirmation. You can check again shortly.'
                    );

                    return;
                }

            } catch (error) {
                console.error(
                    'Payment status check error:',
                    error
                );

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
                timeoutId = setTimeout(
                    checkPaymentStatus,
                    3000
                );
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

    // =====================================================
    // SUBMIT DONATION FORM
    // =====================================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setApiError('');
        setPaymentError('');
        setPaymentResult(null);
        setVerifiedPayment(null);
        setVerificationMessage('');

        // Validate donation amount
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

        // Validate donation purpose
        if (!purposeMapping[purpose]) {
            setApiError(
                'Please select a valid donation purpose.'
            );

            return;
        }

        setIsSubmitting(true);

        // Prepare donation information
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

        // STEP 1: SAVE DONATION IN DJANGO
        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/donations/create/',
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

            // Confirm that Django returned the security token.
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
            console.error(
                'Donation submission error:',
                error
            );

            setApiError(
                error.message ||
                'Unable to save your donation. Please try again.'
            );

            setIsSubmitting(false);
            return;
        }

        // STEP 2: INITIATE M-PESA STK PUSH
        try {
            const paymentResponse = await fetch(
                `http://127.0.0.1:8000/api/donations/${createdDonation.donation_id}/stk-push/`,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                    },

                    body: JSON.stringify({}),
                }
            );

            const paymentData = await paymentResponse.json();

            // TEMPORARY DEBUGGING LOGS
            console.log('STK PUSH HTTP STATUS:', paymentResponse.status);
            console.log('STK PUSH RESPONSE:', paymentData);

            if (!paymentResponse.ok || !paymentData.success) {
                throw new Error(
                    paymentData.message ||
                    'Unable to initiate M-Pesa payment.'
                );
            }

            // Safaricom accepted the STK Push request.
            // The useEffect above will now check payment status.
            setPaymentResult(paymentData);

        } catch (error) {
            console.error(
                'M-Pesa payment initiation error:',
                error
            );

            setPaymentError(
                error.message ||
                'Your donation was saved, but the M-Pesa request could not be confirmed.'
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    // =====================================================
    // MANUALLY CHECK PAYMENT AGAIN
    // =====================================================

    const handleCheckPaymentAgain = () => {
        setVerifiedPayment(null);
        setVerificationMessage('');

        // Restart payment status checking.
        setPaymentCheckAttempt(previous => previous + 1);
    };

    // =====================================================
    // START A NEW DONATION
    // =====================================================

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

    // =====================================================
    // PAGE DISPLAY
    // =====================================================

    return (
        <main className="donate-page">

            {/* HERO SECTION */}
            <section className="donate-hero">
                <div className="donate-hero-content">

                    <span className="eyebrow">
                        MAKE A DIFFERENCE
                    </span>

                    <h1>
                        Your Giving Can
                        <span> Change Lives.</span>
                    </h1>

                    <p>
                        Every contribution helps us empower women,
                        support vulnerable communities, raise awareness
                        and create opportunities for a better future.
                    </p>

                    <a href="#donation-form" className="button-gold">
                        Donate Today
                    </a>

                </div>
            </section>

            {/* WHY DONATE SECTION */}
            <section className="donate-impact section-container">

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

                            /* DONATION CONFIRMATION SCREEN */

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

                                {/* SUCCESSFUL PAYMENT AND RECEIPT */}
                                {verifiedPayment?.payment_status === 'successful' && (

                                    <div className="donate-payment-message">

                                        <h3>Payment Confirmed!</h3>

                                        <p>
                                            M-Pesa receipt number:
                                        </p>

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

                                {/* PENDING PAYMENT */}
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
                                            <p>
                                                Checking payment status...
                                            </p>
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

                                {/* FAILED PAYMENT */}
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

                                {/* STK PUSH ERROR */}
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

                            /* DONATION FORM */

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

                                {/* CUSTOM AMOUNT */}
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

                                {/* DONATION FREQUENCY */}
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

                                {/* FULL NAME */}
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

                                {/* EMAIL */}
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

                                {/* PHONE */}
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

                                {/* DONATION PURPOSE */}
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

                                {/* DONATION SUMMARY */}
                                <div className="donation-summary">

                                    <span>Selected Donation</span>

                                    <strong>
                                        KSh {Number(
                                            selectedAmount || 0
                                        ).toLocaleString()}
                                    </strong>

                                    <small>{frequency} donation</small>

                                </div>

                                {/* DJANGO API ERROR */}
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

                                {/* SUBMIT BUTTON */}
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
