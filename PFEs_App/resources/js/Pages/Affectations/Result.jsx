import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, CalendarCog, UserRoundCheck } from 'lucide-react';
import { useState } from 'react';
import ActionButton from '../../Components/ActionButton';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatCard from '../../Components/StatCard';
import StatusAlert from '../../Components/StatusAlert';

export default function Result({ result = {} }) {
    const { csrfToken, urls } = usePage().props;
    const [processing, setProcessing] = useState(false);
    const errors = result.errors || [];
    const warnings = result.warnings || [];
    const hasErrors = errors.length > 0;

    const generatePlanning = () => {
        setProcessing(true);
        router.post(urls.planningGenerate, { _token: csrfToken }, {
            preserveScroll: true,
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <>
            <Head title="Résultat affectation" />

            <PageHeader eyebrow="Étape 2 terminée" title="Résultat de l'affectation">
                <p>Contrôle des encadrants attribués aux PFEs.</p>
            </PageHeader>

            <div className="grid grid-4">
                <StatCard label="PFEs affectés" value={result.affected || 0} icon={UserRoundCheck} />
            </div>

            <SectionPanel>
                {hasErrors ? (
                    <>
                        <StatusAlert tone="danger" title="Erreurs" items={errors} />
                        <Link href={urls.imports} className="link-button link-button-secondary">
                            <ArrowLeft size={17} />
                            <span>Retour à l'importation</span>
                        </Link>
                    </>
                ) : (
                    <StatusAlert tone="success" title="Affectation terminée avec succès." />
                )}

                {warnings.length > 0 && (
                    <StatusAlert tone="warning" title="Alertes" items={warnings} />
                )}

                {!hasErrors && (
                    <div className="grid">
                        <div>
                            <span className="eyebrow">Étape 3 / 5</span>
                            <h2>Génération du planning</h2>
                        </div>

                        <ActionButton icon={CalendarCog} onClick={generatePlanning} disabled={processing}>
                            {processing ? 'Traitement en cours' : 'Générer le planning'}
                        </ActionButton>
                    </div>
                )}
            </SectionPanel>
        </>
    );
}
