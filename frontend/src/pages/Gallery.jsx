
import { useEffect, useState } from 'react';
import { X, Images, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import './Gallery.css';

function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);

    const [galleryImages, setGalleryImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activeCategory, setActiveCategory] = useState('All');

    // Fetch gallery images from Django.
    useEffect(() => {
        const fetchGalleryImages = async () => {
            try {
                const response = await fetch(
                    'http://127.0.0.1:8000/api/gallery/'
                );

                if (!response.ok) {
                    throw new Error('Failed to load gallery images.');
                }

                const data = await response.json();

                setGalleryImages(data);
                setError('');

            } catch (error) {
                console.error('Gallery error:', error);
                setError(
                    'Unable to load gallery images. Please try again later.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchGalleryImages();
    }, []);

    const categories = [
        'All',
        'Empowerment',
        'Meetings',
        'Outreach',
        'Fellowship'
    ];

    const filteredImages =
        activeCategory === 'All'
            ? galleryImages
            : galleryImages.filter(
                (item) => item.category === activeCategory
            );

    return (
        <main className="gallery-page">

            {/* HERO SECTION */}
            <section className="gallery-hero">
                <div className="gallery-hero-content">
                    <span className="eyebrow">
                        OUR MOMENTS • OUR STORIES
                    </span>

                    <h1>Our Gallery</h1>

                    <p>
                        Every picture tells a story of hope,
                        courage, connection and transformation.
                        Explore moments from our journey of
                        empowering women and strengthening communities.
                    </p>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="gallery-intro section-container">
                <Images size={38} />

                <span className="eyebrow">
                    A JOURNEY WORTH SHARING
                </span>

                <h2>Moments That Inspire Change</h2>

                <p>
                    From community outreach and empowerment activities
                    to fellowship and mentorship, these moments reflect
                    our commitment to creating hope and making a difference
                    in the lives of women and communities.
                </p>
            </section>

            {/* GALLERY */}
            <section className="gallery-section">
                <div className="section-container">

                    <div className="section-heading">
                        <span className="eyebrow">
                            EXPLORE OUR ACTIVITIES
                        </span>

                        <h2>Stories Through Pictures</h2>

                        <p>
                            Browse through some of the moments
                            that form part of our journey.
                        </p>
                    </div>

                    {/* CATEGORY FILTERS */}
                    <div className="gallery-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={
                                    activeCategory === category
                                        ? 'gallery-filter active'
                                        : 'gallery-filter'
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* IMAGE GRID */}
                    <div className="gallery-grid">

                        {loading && (
                            <p>Loading gallery images...</p>
                        )}

                        {!loading && error && (
                            <p>{error}</p>
                        )}

                        {!loading && !error && filteredImages.length === 0 && (
                            <p>
                                No gallery images available in this category yet.
                                Please check back soon.
                            </p>
                        )}

                        {!loading && !error && filteredImages.map((item) => (
                            <article
                                className="gallery-card"
                                key={item.id}
                                onClick={() => setSelectedImage(item)}
                            >
                                <div className="gallery-image-wrapper">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                    />

                                    <div className="gallery-image-overlay">
                                        <span>View Image</span>
                                    </div>
                                </div>

                                <div className="gallery-card-content">
                                    <span className="gallery-category">
                                        {item.category}
                                    </span>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>
                                </div>
                            </article>
                        ))}

                    </div>

                </div>
            </section>

            {/* IMAGE LIGHTBOX */}
            {selectedImage && (
                <div
                    className="gallery-lightbox"
                    onClick={() => setSelectedImage(null)}
                    role="presentation"
                >
                    <button
                        type="button"
                        className="gallery-lightbox-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image"
                    >
                        <X size={25} />
                    </button>

                    <div
                        className="gallery-lightbox-content"
                        onClick={(event) => event.stopPropagation()}
                        role="presentation"
                    >
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                        />

                        <div className="gallery-lightbox-caption">
                            <span>{selectedImage.category}</span>
                            <h3>{selectedImage.title}</h3>
                            <p>{selectedImage.description}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* CALL TO ACTION */}
            <section className="gallery-cta">
                <div className="section-container">
                    <span className="eyebrow">
                        BE PART OF OUR STORY
                    </span>

                    <h2>Help Us Create More Moments of Hope</h2>

                    <p>
                        Join our community, participate in our activities
                        and become part of a journey that encourages,
                        empowers and transforms lives.
                    </p>

                    <div className="gallery-cta-buttons">
                        <Link to="/join" className="button-gold">
                            Join Our Community
                        </Link>

                        <Link to="/contact" className="button-outline">
                            Contact Us
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Gallery;
