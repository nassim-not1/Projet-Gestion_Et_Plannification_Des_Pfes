import { Link } from '@inertiajs/react';
import {
    CalendarCog,
    CheckCircle2,
    CircleDot,
    FileArchive,
    Lock,
    ShieldCheck,
    Upload,
    UserRoundCheck,
} from 'lucide-react';

const steps = [
    { key: 'import', label: 'Importation', icon: Upload, routePrefix: 'imports.', hrefKey: 'imports' },
    { key: 'affectation', label: 'Affectation', icon: UserRoundCheck, routePrefix: 'affectations.' },
    { key: 'planning', label: 'Planning', icon: CalendarCog, routePrefix: 'planning.' },
    { key: 'verification', label: 'Vérification', icon: ShieldCheck, routePrefix: 'verification.', hrefKey: 'verification' },
    { key: 'export', label: 'Exportation', icon: FileArchive, routePrefix: 'export.', hrefKey: 'export' },
];

function getCurrentIndex(currentRoute) {
    if (currentRoute?.startsWith('documents.')) {
        return 4;
    }

    const index = steps.findIndex((step) => currentRoute?.startsWith(step.routePrefix));
    return index >= 0 ? index : -1;
}

export default function WorkflowStepper({ currentRoute, workflow = {}, urls = {} }) {
    const currentIndex = getCurrentIndex(currentRoute);
    const completed = {
        import: Boolean(workflow.importCompleted),
        affectation: Boolean(workflow.affectationCompleted),
        planning: Boolean(workflow.planningGenerated),
        verification: Boolean(workflow.verificationCompleted),
        export: currentRoute?.startsWith('documents.'),
    };

    return (
        <ol className="workflow-stepper" aria-label="Progression du flux PFE">
            {steps.map((step, index) => {
                const Icon = step.icon;
                const isCurrent = index === currentIndex;
                const isDone = completed[step.key] || (!completed[step.key] && currentIndex > index);
                const isLocked = index > 0 && !isDone && !isCurrent && currentIndex < index;
                const StateIcon = isDone ? CheckCircle2 : isCurrent ? CircleDot : Lock;
                const href = step.hrefKey ? urls[step.hrefKey] : null;
                const content = (
                    <>
                        <span className="workflow-step-icon" aria-hidden="true">
                            <Icon size={15} />
                        </span>
                        <span className="workflow-step-label">{step.label}</span>
                        <StateIcon className="workflow-step-state" size={15} aria-hidden="true" />
                    </>
                );

                return (
                    <li
                        key={step.key}
                        className={`workflow-step ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''} ${isLocked ? 'is-locked' : ''}`}
                        aria-current={isCurrent ? 'step' : undefined}
                    >
                        {href ? (
                            <Link href={href}>{content}</Link>
                        ) : (
                            <span>{content}</span>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}
