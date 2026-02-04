import './live-page.css';
import Navbar from '../components/Navbar';

export default function LivePage() {
    const liveMembers = [
        { id: '1', name: 'Freya', platform: 'Showroom', viewers: '5.2k', title: 'Malam mingguan bareng!', image: 'freya' },
        { id: '2', name: 'Marsha', platform: 'IDN Live', viewers: '3.1k', title: 'Random talk', image: 'marsha' },
    ];

    return (
        <div className="live-page">
            <Navbar />
            <div className="live-container">
                <header className="page-header">
                    <h1 className="page-title">Live Members</h1>
                    <p className="page-subtitle">Tonton live member JKT48 yang sedang berlangsung</p>
                </header>

                <div className="live-grid">
                    {liveMembers.length > 0 ? (
                        liveMembers.map(member => (
                            <div key={member.id} className="live-card">
                                <div className="live-thumbnail">
                                    <img src={`https://placehold.co/600x400/000000/FFFFFF?text=${member.name}+Live`} alt={member.name} />
                                    <div className="live-badge">
                                        <span className="pulse-dot"></span> LIVE
                                    </div>
                                    <div className="viewer-count">👁 {member.viewers}</div>
                                </div>
                                <div className="live-info">
                                    <div className="member-avatar">
                                        <img src={`https://placehold.co/100x100/E50914/FFFFFF?text=${member.name.charAt(0)}`} alt="" />
                                    </div>
                                    <div className="live-details">
                                        <h3 className="live-title">{member.title}</h3>
                                        <p className="member-name-small">{member.name} • {member.platform}</p>
                                    </div>
                                </div>
                                <button className="btn-watch">Tonton Sekarang</button>
                            </div>
                        ))
                    ) : (
                        <div className="no-live">Tidak ada member yang sedang live saat ini.</div>
                    )}
                </div>
            </div>
        </div>
    );
}
