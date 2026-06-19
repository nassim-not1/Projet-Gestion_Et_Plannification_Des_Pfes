import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    CheckCircle2,
    FileArchive,
    FileSpreadsheet,
    Menu,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import StatusAlert from '../Components/StatusAlert';

export default function AppShell({ children }) {
    const { currentRoute, flash, urls } = usePage().props;
    const [open, setOpen] = useState(false);

    const navItems = useMemo(() => [
        {
            label: 'Importation',
            href: urls.imports,
            icon: FileSpreadsheet,
            active: currentRoute?.startsWith('imports.') || currentRoute?.startsWith('affectations.') || currentRoute?.startsWith('planning.') || currentRoute?.startsWith('verification.'),
        },
        {
            label: 'Dashboard',
            href: urls.dashboard,
            icon: BarChart3,
            active: currentRoute?.startsWith('dashboard.'),
        },
        {
            label: 'Exportation',
            href: urls.export,
            icon: FileArchive,
            active: currentRoute?.startsWith('export.') || currentRoute?.startsWith('documents.'),
        },
    ], [currentRoute, urls]);

    return (
        <div className="app-shell">
            <aside className={`sidebar ${open ? 'is-open' : ''}`}>
                <div className="sidebar-header">
                    <Link href={urls.imports} className="brand" onClick={() => setOpen(false)}>
                        <span className="brand-mark">PF</span>
                        <span>
                            <strong>Gestion PFEs</strong>
                            <small>Planification</small>
                        </span>
                    </Link>

                    <button className="icon-button sidebar-close" type="button" onClick={() => setOpen(false)} aria-label="Fermer">
                        <X size={18} />
                    </button>
                </div>

                <nav className="nav-list">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-item ${item.active ? 'is-active' : ''}`}
                                onClick={() => setOpen(false)}
                            >
                                <Icon size={18} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="workflow-card">
                    <div className="workflow-title">
                        <CheckCircle2 size={17} />
                        <span>Flux PFE</span>
                    </div>
                    <ol className="workflow-steps">
                        <li>Import</li>
                        <li>Affectation</li>
                        <li>Planning</li>
                        <li>Verification</li>
                        <li>Export</li>
                    </ol>
                </div>
            </aside>

            <div className="mobile-bar">
                <button className="icon-button" type="button" onClick={() => setOpen(true)} aria-label="Menu">
                    <Menu size={20} />
                </button>
                <span>Gestion PFEs</span>
            </div>

            <main className="main-area">
                <div className="content-frame">
                    {flash?.success && (
                        <StatusAlert tone="success" title={flash.success} />
                    )}

                    {flash?.error && (
                        <StatusAlert tone="danger" title={flash.error} />
                    )}

                    {children}
                </div>
            </main>
        </div>
    );
}
