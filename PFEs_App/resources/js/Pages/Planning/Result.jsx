import { Head, Link, usePage } from '@inertiajs/react';
import { CalendarCheck, ShieldCheck } from 'lucide-react';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatCard from '../../Components/StatCard';
import StatusAlert from '../../Components/StatusAlert';

export default function Result({ result = {} }) {
    const { urls } = usePage().props;
    const errors = result.errors || [];
    const warnings = result.warnings || [];
    const created = result.created || 0;
    const canVerify = errors.length === 0 && created > 0;

    return (
        <>
            <Head title="Resultat planning" />

            <PageHeader eyebrow="Etape 3 terminee" title="Resultat de generation du planning">
                <p>Controle des soutenances planifiees.</p>
            </PageHeader>

            <div className="grid grid-4">
                <StatCard label="Soutenances creees" value={created} icon={CalendarCheck} />
            </div>

            <SectionPanel>
                {errors.length > 0 ? (
                    <StatusAlert tone="danger" title="Erreurs" items={errors} />
                ) : (
                    <StatusAlert tone="success" title="Le planning a ete genere et enregistre avec succes." />
                )}

                {warnings.length > 0 && (
                    <StatusAlert tone="warning" title="Alertes" items={warnings} />
                )}

                <div className="grid">
                    <div>
                        <span className="eyebrow">Etape 4 / 5</span>
                        <h2>Verification complete</h2>
                    </div>

                    {canVerify ? (
                        <Link href={urls.verification} className="link-button link-button-primary">
                            <ShieldCheck size={17} />
                            <span>Verifier l'affectation et le planning</span>
                        </Link>
                    ) : (
                        <StatusAlert
                            tone="danger"
                            title="La verification est bloquee parce que le planning n'a pas ete genere correctement."
                        />
                    )}
                </div>
            </SectionPanel>
        </>
    );
}
