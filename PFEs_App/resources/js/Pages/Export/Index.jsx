import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Download, FileArchive, FileText, ShieldCheck } from 'lucide-react';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatusAlert from '../../Components/StatusAlert';

function DocumentCard({ title, text, href, icon: Icon }) {
    return (
        <article className="document-card">
            <div>
                <div className="document-icon">
                    <Icon size={20} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
            </div>

            <a href={href} className="link-button link-button-primary">
                <Download size={17} />
                <span>Exporter</span>
            </a>
        </article>
    );
}

export default function Index({
    totalSoutenances = 0,
    planningGenerated = false,
    verificationCompleted = false,
}) {
    const { urls } = usePage().props;

    return (
        <>
            <Head title="Exportation" />

            <PageHeader eyebrow="Exportation" title="Exportation des documents">
                <p>Génération des fichiers finaux du planning, des affectations et des PVs.</p>
            </PageHeader>

            <SectionPanel>
                {!planningGenerated ? (
                    <>
                        <StatusAlert
                            tone="danger"
                            title="Aucun planning n'a été généré. Veuillez générer le planning avant d'exporter les documents."
                        />
                        <Link href={urls.imports} className="link-button link-button-secondary">
                            <ArrowLeft size={17} />
                            <span>Retour à l'importation</span>
                        </Link>
                    </>
                ) : !verificationCompleted ? (
                    <>
                        <StatusAlert
                            tone="warning"
                            title={`Le planning existe avec ${totalSoutenances} soutenance(s), mais la vérification complète n'a pas encore été validée.`}
                        />
                        <Link href={urls.verification} className="link-button link-button-primary">
                            <ShieldCheck size={17} />
                            <span>Lancer la verification</span>
                        </Link>
                    </>
                ) : (
                    <>
                        <StatusAlert
                            tone="success"
                            title="Planning généré et vérifié. Les documents sont disponibles."
                        />

                        <div className="grid grid-3">
                            <DocumentCard
                                title="Planning des soutenances"
                                text="Document global du planning."
                                href={urls.documentsPlanning}
                                icon={FileText}
                            />
                            <DocumentCard
                                title="Affectations des encadrants"
                                text="Liste des PFEs avec leurs encadrants."
                                href={urls.documentsAffectations}
                                icon={FileText}
                            />
                            <DocumentCard
                                title="PVs de soutenance"
                                text="Archive des PVs planifies."
                                href={urls.documentsPvs}
                                icon={FileArchive}
                            />
                        </div>
                    </>
                )}
            </SectionPanel>
        </>
    );
}
