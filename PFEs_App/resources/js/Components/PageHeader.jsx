export default function PageHeader({ eyebrow, title, children, actions }) {
    return (
        <header className="page-header">
            <div>
                {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                <h1>{title}</h1>
                {children && <div className="page-lede">{children}</div>}
            </div>
            {actions && <div className="page-actions">{actions}</div>}
        </header>
    );
}
