import { Head, Link, usePage } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, FileArchive, XCircle } from 'lucide-react';
import DataTable from '../../Components/DataTable';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatusAlert from '../../Components/StatusAlert';

function CheckRow({ check }) {
    const status = check.status || 'error';
    const Icon = status === 'ok' ? CheckCircle2 : status === 'warning' ? AlertTriangle : XCircle;
    const className = status === 'ok' ? 'check-ok' : status === 'warning' ? 'check-warning' : 'check-error';

    return (
        <div className={`check-row ${className}`}>
            <Icon size={18} />
            <span>{check.message}</span>
        </div>
    );
}

function CheckList({ checks = [] }) {
    const safeChecks = Array.isArray(checks) ? checks : [];

    if (safeChecks.length === 0) {
        return <StatusAlert tone="info" title="Aucun controle a afficher." />;
    }

    return (
        <div className="check-list">
            {safeChecks.map((check, index) => (
                <CheckRow key={`${check.message}-${index}`} check={check} />
            ))}
        </div>
    );
}

export default function Result({ affectation = {}, planning = {}, isValid = false }) {
    const { urls } = usePage().props;
    const pfeRows = affectation.pfes_anglais_sans_encadrant_anglais || [];

    return (
        <>
            <Head title="Vérification complète" />

            <PageHeader eyebrow="Étape 4 terminée" title="Vérification complète">
                <p>Contrôle de cohérence de l'affectation et du planning.</p>
            </PageHeader>

            {isValid ? (
                <StatusAlert tone="success" title="Vérification terminée avec succès. Les alertes ne bloquent pas l'exportation." />
            ) : (
                <StatusAlert tone="danger" title="Vérification échouée. Corrigez les erreurs bloquantes avant l'exportation." />
            )}

            <SectionPanel title="Affectation">
                <CheckList checks={affectation.checks} />

                {(affectation.errors || []).length > 0 && (
                    <StatusAlert tone="danger" title="Erreurs d'affectation" items={affectation.errors} />
                )}

                {(affectation.warnings || []).length > 0 && (
                    <StatusAlert tone="warning" title="Alertes d'affectation" items={affectation.warnings} />
                )}

                {pfeRows.length > 0 && (
                    <DataTable
                        columns={[
                            { key: 'id_pfe', label: 'ID PFE' },
                            { key: 'sujet', label: 'Sujet' },
                            { key: 'langue', label: 'Langue' },
                            { key: 'filiere', label: 'Filière' },
                            { key: 'encadrant', label: 'Encadrant' },
                            { key: 'specialite_encadrant', label: 'Spécialité encadrant' },
                        ]}
                        rows={pfeRows}
                    />
                )}
            </SectionPanel>

            <SectionPanel title="Planning">
                <CheckList checks={planning.checks} />

                {(planning.errors || []).length > 0 && (
                    <StatusAlert tone="danger" title="Erreurs du planning" items={planning.errors} />
                )}

                {(planning.warnings || []).length > 0 && (
                    <StatusAlert tone="warning" title="Alertes du planning" items={planning.warnings} />
                )}
            </SectionPanel>

            <SectionPanel>
                <div className="grid">
                    <div>
                        <span className="eyebrow">Étape 5 / 5</span>
                        <h2>Exportation des documents</h2>
                    </div>

                    {isValid ? (
                        <Link href={urls.export} className="link-button link-button-primary">
                            <FileArchive size={17} />
                            <span>Continuer vers l'exportation</span>
                        </Link>
                    ) : (
                        <StatusAlert tone="danger" title="L'exportation est bloquée jusqu'à correction des erreurs." />
                    )}
                </div>
            </SectionPanel>
        </>
    );
}
