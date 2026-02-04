export default function Features() {
    const features = [
        {
            icon: '🎭',
            title: 'Konten Eksklusif',
            description: 'Akses konten eksklusif, foto, video, dan behind the scenes dari member JKT48 favorit kamu.'
        },
        {
            icon: '📅',
            title: 'Jadwal Event',
            description: 'Jangan lewatkan setiap momen! Dapatkan update jadwal theater, handshake, dan event JKT48 lainnya.'
        },
        {
            icon: '💬',
            title: 'Komunitas Aktif',
            description: 'Bergabung dengan ribuan fans JKT48 lainnya. Diskusi, share, dan rayakan bersama komunitas.'
        },
        {
            icon: '🎵',
            title: 'Music & Performance',
            description: 'Streaming lagu-lagu JKT48, tonton performance terbaik, dan nikmati konten musik eksklusif.'
        },
        {
            icon: '📸',
            title: 'Gallery & Photos',
            description: 'Koleksi foto dan video terlengkap dari berbagai event, performance, dan moment spesial JKT48.'
        },
        {
            icon: '🏆',
            title: 'Voting & Ranking',
            description: 'Dukung member favorit kamu melalui voting dan lihat ranking terbaru member JKT48.'
        }
    ];

    return (
        <section id="features" className="features-section">
            <div className="section-header">
                <h2 className="section-title">Kenapa OshiTime?</h2>
                <p className="section-subtitle">
                    Platform terlengkap untuk semua kebutuhan fans JKT48
                </p>
            </div>
            <div className="features-grid">
                {features.map((feature, index) => (
                    <div key={index} className="feature-card">
                        <span className="feature-icon">{feature.icon}</span>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-description">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
