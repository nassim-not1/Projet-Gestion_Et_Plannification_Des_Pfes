import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    CheckCircle2,
    FileArchive,
    FileSpreadsheet,
    Menu,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import StatusAlert from '../Components/StatusAlert';
import WorkflowStepper from '../Components/WorkflowStepper';

export default function AppShell({ children }) {
    const { currentRoute, flash, urls, workflow } = usePage().props;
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
                </div>

                <nav className="nav-list" aria-label="Navigation principale">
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

                <div className="workflow-card" aria-label="Flux PFE">
                    <div className="workflow-title">
                        <CheckCircle2 size={17} />
                        <span>Flux PFE</span>
                    </div>
                    <WorkflowStepper currentRoute={currentRoute} workflow={workflow} urls={urls} />
                </div>
            </aside>
            <button
                className={`sidebar-backdrop ${open ? 'is-visible' : ''}`}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
            />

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
