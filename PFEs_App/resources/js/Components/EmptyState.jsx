import { FileSearch } from 'lucide-react';

export default function EmptyState({ title = 'Aucun résultat', children, icon: Icon = FileSearch }) {
    return (
        <div className="empty-state">
            <div className="empty-icon">
                <Icon size={21} />
            </div>
            <div>
                <strong>{title}</strong>
                {children && <p>{children}</p>}
            </div>
        </div>
    );
}
