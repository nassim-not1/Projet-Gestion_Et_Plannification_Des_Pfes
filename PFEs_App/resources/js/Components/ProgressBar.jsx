export default function ProgressBar({ value = 0, label = 'Progression' }) {
    const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

    return (
        <div className="progress-wrap" aria-label={label}>
            <div className="progress-meta">
                <span>{label}</span>
                <strong>{safeValue}%</strong>
            </div>
            <div className="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={safeValue}>
                <span style={{ width: `${safeValue}%` }} />
            </div>
        </div>
    );
}
