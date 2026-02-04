export default function Footer() {
    return (
        <footer className="footer-section">
            <div className="footer-content">
                <div className="footer-column">
                    <h3 className="footer-section-title">OshiTime</h3>
                    <p style={{ color: 'rgba(255, 255, 255, 0.7)', lineHeight: '1.6' }}>
                        Platform fanbase terbesar JKT48 Indonesia.
                        Terhubung dengan sesama fans dan dapatkan update terbaru setiap hari.
                    </p>
                </div>

                <div className="footer-column">
                    <h3 className="footer-section-title">Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="#features">Features</a></li>
                        <li><a href="#gallery">Gallery</a></li>
                        <li><a href="#members">Members</a></li>
                        <li><a href="#about">About Us</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3 className="footer-section-title">Community</h3>
                    <ul className="footer-links">
                        <li><a href="#forum">Forum</a></li>
                        <li><a href="#events">Events</a></li>
                        <li><a href="#news">News</a></li>
                        <li><a href="#support">Support</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3 className="footer-section-title">Follow Us</h3>
                    <div className="social-links">
                        <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
                            𝕏
                        </a>
                        <a href="https://instagram.com" className="social-link" target="_blank" rel="noopener noreferrer">
                            📷
                        </a>
                        <a href="https://youtube.com" className="social-link" target="_blank" rel="noopener noreferrer">
                            ▶
                        </a>
                        <a href="https://tiktok.com" className="social-link" target="_blank" rel="noopener noreferrer">
                            🎵
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} OshiTime - JKT48 Fanbase. All rights reserved.</p>
            </div>
        </footer>
    );
}
