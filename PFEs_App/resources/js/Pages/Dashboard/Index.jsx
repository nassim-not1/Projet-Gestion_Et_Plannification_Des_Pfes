import { Head } from '@inertiajs/react';
import { CalendarDays, DoorOpen, GraduationCap, UsersRound } from 'lucide-react';
import DataTable from '../../Components/DataTable';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatCard from '../../Components/StatCard';

const professeurColumns = [
    { key: 'professeur', label: 'Professeur' },
    { key: 'specialite', label: 'Specialite' },
    { key: 'total', label: 'Total' },
];

export default function Index({
    totalEtudiants = 0,
    totalProfesseurs = 0,
    totalSalles = 0,
    totalSoutenances = 0,
    etudiantsParProfesseur = [],
    soutenancesParProfesseur = [],
    soutenancesParDate = [],
    soutenancesParFiliere = [],
    soutenancesParFiliereParJour = [],
}) {
    const filieresParJourRows = (Array.isArray(soutenancesParFiliereParJour) ? soutenancesParFiliereParJour : [])
        .flatMap((jour) => (jour.filieres || []).map((filiere) => ({
            date: jour.date,
            filiere: filiere.filiere,
            total: filiere.total,
        })));

    return (
        <>
            <Head title="Dashboard" />

            <PageHeader eyebrow="Dashboard" title="Vue globale">
                <p>Suivi des donnees importees, affectees et planifiees.</p>
            </PageHeader>

            <div className="grid grid-4">
                <StatCard label="Etudiants" value={totalEtudiants} icon={GraduationCap} />
                <StatCard label="Professeurs" value={totalProfesseurs} icon={UsersRound} tone="amber" />
                <StatCard label="Salles" value={totalSalles} icon={DoorOpen} tone="blue" />
                <StatCard label="Soutenances" value={totalSoutenances} icon={CalendarDays} tone="rose" />
            </div>

            <SectionPanel title="Etudiants encadres par professeur">
                <DataTable columns={professeurColumns} rows={etudiantsParProfesseur} />
            </SectionPanel>

            <SectionPanel title="Soutenances par professeur">
                <DataTable columns={professeurColumns} rows={soutenancesParProfesseur} empty="Aucune soutenance generee." />
            </SectionPanel>

            <div className="grid grid-2">
                <SectionPanel title="Soutenances par date">
                    <DataTable
                        columns={[
                            { key: 'date', label: 'Date' },
                            { key: 'total', label: 'Soutenances' },
                        ]}
                        rows={soutenancesParDate}
                        empty="Aucune soutenance generee."
                    />
                </SectionPanel>

                <SectionPanel title="Soutenances par filiere">
                    <DataTable
                        columns={[
                            { key: 'filiere', label: 'Filiere' },
                            { key: 'total', label: 'Soutenances' },
                        ]}
                        rows={soutenancesParFiliere}
                        empty="Aucune soutenance generee."
                    />
                </SectionPanel>
            </div>

            <SectionPanel title="Soutenances par filiere et par jour">
                <DataTable
                    columns={[
                        { key: 'date', label: 'Date' },
                        { key: 'filiere', label: 'Filiere' },
                        { key: 'total', label: 'Soutenances' },
                    ]}
                    rows={filieresParJourRows}
                    empty="Aucune soutenance generee."
                />
            </SectionPanel>
        </>
    );
}
