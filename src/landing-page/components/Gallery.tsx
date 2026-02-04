export default function Gallery() {
    const galleryItems = [
        {
            title: 'Theater Performance',
            image: 'theater-performance'
        },
        {
            title: 'Handshake Event',
            image: 'handshake-event'
        },
        {
            title: 'Music Video',
            image: 'music-video'
        },
        {
            title: 'Behind The Scenes',
            image: 'behind-scenes'
        },
        {
            title: 'Special Event',
            image: 'special-event'
        },
        {
            title: 'Fan Meeting',
            image: 'fan-meeting'
        }
    ];

    return (
        <section id="gallery" className="gallery-section">
            <div className="section-header">
                <h2 className="section-title">Gallery</h2>
                <p className="section-subtitle">
                    Momen-momen terbaik JKT48 dalam satu tempat
                </p>
            </div>
            <div className="gallery-grid">
                {galleryItems.map((item, index) => (
                    <div key={index} className="gallery-item">
                        <img
                            src={`https://placehold.co/400x400/E50914/FFFFFF?text=${item.image}`}
                            alt={item.title}
                            className="gallery-image"
                        />
                        <div className="gallery-overlay">
                            <h3 className="gallery-title">{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
