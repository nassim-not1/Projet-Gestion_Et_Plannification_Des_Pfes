export default function SectionPanel({ title, children, actions }) {
    return (
        <section className="section-panel">
            {(title || actions) && (
                <div className="section-heading">
                    {title && <h2>{title}</h2>}
                    {actions && <div className="section-actions">{actions}</div>}
                </div>
            )}
            {children}
        </section>
    );
}
