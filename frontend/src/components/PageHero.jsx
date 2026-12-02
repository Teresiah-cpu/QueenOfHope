
function PageHero({ eyebrow, title, text, children }) {
    return (
        <section className="page-hero">

            <div className="page-hero-decoration"></div>

            <div className="page-hero-content">

                <p className="eyebrow">{eyebrow}</p>

                <h1>{title}</h1>

                {text && <p className="page-hero-description">{text}</p>}

                {children}

            </div>

        </section>
    );
}

export default PageHero;
