export default function StatCard({ label, value, icon: Icon, tone = 'teal' }) {
    return (
        <div className={`stat-card stat-${tone}`}>
            <div className="stat-icon">
                {Icon && <Icon size={19} />}
            </div>
            <div>
                <span>{label}</span>
                <strong>{value ?? 0}</strong>
            </div>
        </div>
    );
}
