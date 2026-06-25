import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Play, School, UsersRound, UserRoundCheck, Warehouse } from 'lucide-react';
import { useState } from 'react';
import ActionButton from '../../Components/ActionButton';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatCard from '../../Components/StatCard';
import StatusAlert from '../../Components/StatusAlert';

export default function Result({ result = {}, title = 'Résultat importation' }) {
    const { csrfToken, urls } = usePage().props;
    const [processing, setProcessing] = useState(false);
    const errors = result.errors || [];
    const hasErrors = errors.length > 0;

    const generateAffectations = () => {
        setProcessing(true);
        router.post(urls.affectationsGenerate, { _token: csrfToken }, {
            preserveScroll: true,
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <>
            <Head title={title} />

            <PageHeader eyebrow="Étape 1 terminée" title={title}>
                <p>Contrôle des données importées.</p>
            </PageHeader>

            <div className="grid grid-4">
                <StatCard label="Étudiants" value={result.students_imported || 0} icon={UsersRound} />
                <StatCard label="PFEs" value={result.pfes_imported || 0} icon={School} tone="blue" />
                <StatCard label="Professeurs" value={result.professeurs_imported || 0} icon={UserRoundCheck} tone="amber" />
                <StatCard label="Salles" value={result.salles_imported || 0} icon={Warehouse} tone="rose" />
            </div>

            <SectionPanel>
                {hasErrors ? (
                    <>
                        <StatusAlert tone="danger" title="Erreurs détectées" items={errors} />
                        <Link href={urls.imports} className="link-button link-button-secondary">
                            <ArrowLeft size={17} />
                            <span>Retour à l'importation</span>
                        </Link>
                    </>
                ) : (
                    <>
                        <StatusAlert tone="success" title="Importation terminée sans erreurs." />
                        <div className="section-heading">
                            <div>
                                <span className="eyebrow">Étape 2 / 5</span>
                                <h2>Affectation des encadrants</h2>
                            </div>
                        </div>
                        <ActionButton icon={Play} onClick={generateAffectations} disabled={processing}>
                            {processing ? 'Traitement en cours' : "Lancer l'affectation"}
                        </ActionButton>
                    </>
                )}
            </SectionPanel>
        </>
    );
}
