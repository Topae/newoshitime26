import { useState, useEffect } from 'react';
import './members-page.css';
import Navbar from '../components/Navbar';

interface Member {
    id: string;
    name: string;
    team: string;
    image: string;
    is_trainee: boolean;
}

export default function MembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetch('/api/members')
            .then(res => res.json())
            .then(data => {
                setMembers(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to fetch members:', err);
                setLoading(false);
                setMembers([
                    { id: '1', name: 'Freya Jayawardana', team: 'Team KIII', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Freya', is_trainee: false },
                    { id: '2', name: 'Marsha Lenathea', team: 'Team J', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Marsha', is_trainee: false },
                    { id: '3', name: 'Feni Fitriyanti', team: 'Team KIII', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Feni', is_trainee: false },
                    { id: '4', name: 'Gracia Indri', team: 'Team J', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Gracia', is_trainee: false },
                    { id: '5', name: 'Christy', team: 'Team J', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Christy', is_trainee: false },
                    { id: '6', name: 'Zee', team: 'Team J', image: 'https://placehold.co/400x500/E50914/FFFFFF?text=Zee', is_trainee: false },
                ]);
            });
    }, []);

    const filteredMembers = members.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.team.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="members-page">
            <Navbar />

            <div className="members-hero">
                <div className="hero-overlay"></div>
                <div className="members-header-content">
                    <h1 className="members-title">JKT48 Members</h1>
                    <p className="members-subtitle">Jelajahi profil lengkap member JKT48 favoritmu</p>

                    <div className="search-container">
                        <div className="search-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Cari nama oshi kamu disini..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="members-search-input"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="members-content">
                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <span>Memuat data oshi...</span>
                    </div>
                ) : (
                    <>
                        <div className="members-count">
                            Menampilkan {filteredMembers.length} member
                        </div>

                        <div className="members-grid-premium">
                            {filteredMembers.map((member) => (
                                <div key={member.id} className="oshi-card">
                                    <div className="oshi-image-box">
                                        <img src={member.image} alt={member.name} className="oshi-img" />
                                        <div className="team-tag">{member.team}</div>
                                        <div className="oshi-overlay">
                                            <button className="btn-detail">Lihat Profil</button>
                                        </div>
                                    </div>
                                    <div className="oshi-details">
                                        <h3 className="oshi-name">{member.name}</h3>
                                        <div className="oshi-status">
                                            <span className="status-dot"></span> Active Member
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
