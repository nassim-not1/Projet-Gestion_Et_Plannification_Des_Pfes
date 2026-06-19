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
            <Head title="Resultat affectation" />

            <PageHeader eyebrow="Etape 2 terminee" title="Resultat de l'affectation">
                <p>Controle des encadrants attribues aux PFEs.</p>
            </PageHeader>

            <div className="grid grid-4">
                <StatCard label="PFEs affectes" value={result.affected || 0} icon={UserRoundCheck} />
            </div>

            <SectionPanel>
                {hasErrors ? (
                    <>
                        <StatusAlert tone="danger" title="Erreurs" items={errors} />
                        <Link href={urls.imports} className="link-button link-button-secondary">
                            <ArrowLeft size={17} />
                            <span>Retour a l'importation</span>
                        </Link>
                    </>
                ) : (
                    <StatusAlert tone="success" title="Affectation terminee avec succes." />
                )}

                {warnings.length > 0 && (
                    <StatusAlert tone="warning" title="Alertes" items={warnings} />
                )}

                {!hasErrors && (
                    <div className="grid">
                        <div>
                            <span className="eyebrow">Etape 3 / 5</span>
                            <h2>Generation du planning</h2>
                        </div>

                        <ActionButton icon={CalendarCog} onClick={generatePlanning} disabled={processing}>
                            {processing ? 'Traitement en cours' : 'Generer le planning'}
                        </ActionButton>
                    </div>
                )}
            </SectionPanel>
        </>
    );
}
