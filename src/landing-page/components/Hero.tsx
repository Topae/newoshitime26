import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-background"></div>
            <div className="hero-content">
                <div className="hero-logo">OSHITIME</div>
                <h1 className="hero-title">
                    Fanbase JKT48
                    <br />
                    OshiTime
                </h1>
                <p className="hero-subtitle">
                    Tempat berkumpulnya para penggemar JKT48. Dapatkan update terbaru, konten eksklusif,
                    dan terhubung dengan sesama fans di komunitas terbesar JKT48 Indonesia.
                </p>
                <div className="hero-buttons">
                    <Link to="/members" className="btn btn-primary">
                        Jelajahi Sekarang
                    </Link>
                    <Link to="/theater" className="btn btn-secondary">
                        Lihat Jadwal
                    </Link>
                </div>
            </div>
            <div className="hero-scroll">
                <div className="scroll-indicator"></div>
            </div>
        </section>
    );
}
