import './theater-page.css';
import Navbar from '../components/Navbar';

export default function TheaterPage() {
    const schedules = [
        { id: '1', date: 'Selasa, 10 Feb 2026', time: '19:00 WIB', setlist: 'Cara Meminum Ramune', team: 'Team KIII', price: 'Rp 200.000' },
        { id: '2', date: 'Kamis, 12 Feb 2026', time: '19:00 WIB', setlist: 'Aturan Anti Cinta', team: 'Team J', price: 'Rp 200.000' },
        { id: '3', date: 'Sabtu, 14 Feb 2026', time: '14:00 WIB', setlist: 'Tunas di Balik Batu', team: 'Academy Class A', price: 'Rp 150.000' },
        { id: '4', date: 'Sabtu, 14 Feb 2026', time: '19:00 WIB', setlist: 'Cara Meminum Ramune', team: 'Team KIII', price: 'Rp 200.000' },
    ];

    return (
        <div className="theater-page">
            <Navbar />
            <div className="theater-container">
                <header className="page-header">
                    <h1 className="page-title">Theater Schedule</h1>
                    <p className="page-subtitle">Jadwal pertunjukan Theater JKT48 mendatang</p>
                </header>

                <div className="schedule-list">
                    {schedules.map(item => (
                        <div key={item.id} className="schedule-item">
                            <div className="schedule-date">
                                <span className="date-number">{item.date.split(',')[1].split(' ')[1]}</span>
                                <span className="date-month">{item.date.split(',')[1].split(' ')[2]}</span>
                            </div>
                            <div className="schedule-info">
                                <div className="schedule-top">
                                    <span className="schedule-team-label">{item.team}</span>
                                    <span className="schedule-time">{item.time}</span>
                                </div>
                                <h3 className="setlist-name">{item.setlist}</h3>
                                <p className="schedule-full-date">{item.date}</p>
                            </div>
                            <div className="schedule-action">
                                <span className="price-tag">{item.price}</span>
                                <button className="btn-ticket">Pesan Tiket</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="theater-info-card">
                    <h3>Informasi Theater</h3>
                    <p>📍 fX Sudirman Lt. 4, Jl. Jend. Sudirman, Jakarta Pusat</p>
                    <p>Pastikan Anda datang 30 menit sebelum pertunjukan dimulai untuk verifikasi tiket.</p>
                </div>
            </div>
        </div>
    );
}
