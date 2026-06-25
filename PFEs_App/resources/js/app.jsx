import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import AppShell from './Layouts/AppShell';
import '../css/app.css';

createInertiaApp({
    title: (title) => title ? `${title} - Gestion PFEs` : 'Gestion PFEs',
    resolve: (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx');
        const importPage = pages[`./Pages/${name}.jsx`];

        if (!importPage) {
            throw new Error(`Page not found: ${name}`);
        }

        return importPage().then((page) => {
            page.default.layout = page.default.layout || ((pageContent) => (
                <AppShell>{pageContent}</AppShell>
            ));

            return page;
        });
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#0f766e',
    },
});
