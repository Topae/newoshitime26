export default function Members() {
    const members = [
        {
            name: 'Freya Jayawardana',
            role: 'Team KIII',
            description: 'Center & Captain Team KIII',
            image: 'freya'
        },
        {
            name: 'Marsha Lenathea',
            role: 'Team J',
            description: 'Popular Member Team J',
            image: 'marsha'
        },
        {
            name: 'Feni Fitriyanti',
            role: 'Team KIII',
            description: 'Member Team KIII',
            image: 'feni'
        },
        {
            name: 'Gracia Indri',
            role: 'Team J',
            description: 'Member Team J',
            image: 'gracia'
        }
    ];

    return (
        <section id="members" className="members-section">
            <div className="section-header">
                <h2 className="section-title">Member JKT48</h2>
                <p className="section-subtitle">
                    Kenali lebih dekat member-member JKT48 favorit kamu
                </p>
            </div>
            <div className="members-grid">
                {members.map((member, index) => (
                    <div key={index} className="member-card">
                        <img
                            src={`https://placehold.co/400x400/DC143C/FFFFFF?text=${member.image}`}
                            alt={member.name}
                            className="member-image"
                        />
                        <div className="member-info">
                            <h3 className="member-name">{member.name}</h3>
                            <p className="member-role">{member.role}</p>
                            <p className="member-description">{member.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
