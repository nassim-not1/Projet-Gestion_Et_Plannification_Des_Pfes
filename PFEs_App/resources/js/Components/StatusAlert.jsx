import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

const icons = {
    success: CheckCircle2,
    warning: AlertTriangle,
    danger: XCircle,
    info: Info,
};

export default function StatusAlert({ tone = 'info', title, children, items }) {
    const Icon = icons[tone] || Info;
    const safeItems = Array.isArray(items) ? items.filter(Boolean) : [];
    const isUrgent = tone === 'danger' || tone === 'warning';

    return (
        <div
            className={`status-alert status-${tone}`}
            role={isUrgent ? 'alert' : 'status'}
            aria-live={isUrgent ? 'assertive' : 'polite'}
        >
            <Icon size={19} />
            <div>
                {title && <strong>{title}</strong>}
                {children && <div className="status-body">{children}</div>}
                {safeItems.length > 0 && (
                    <ul>
                        {safeItems.map((item, index) => (
                            <li key={`${item}-${index}`}>{item}</li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
