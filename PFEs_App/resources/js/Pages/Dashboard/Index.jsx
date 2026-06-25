import { Head } from '@inertiajs/react';
import { CalendarDays, DoorOpen, Filter, GraduationCap, UsersRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import DataTable from '../../Components/DataTable';
import EmptyState from '../../Components/EmptyState';
import FormField from '../../Components/FormField';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatCard from '../../Components/StatCard';

const professeurColumns = [
    { key: 'professeur', label: 'Professeur' },
    { key: 'specialite', label: 'Spécialité' },
    { key: 'total', label: 'Total' },
];

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Intl.DateTimeFormat('fr-FR').format(new Date(value));
}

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
    const [professeurQuery, setProfesseurQuery] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedFiliere, setSelectedFiliere] = useState('');

    const filieresParJourRows = (Array.isArray(soutenancesParFiliereParJour) ? soutenancesParFiliereParJour : [])
        .flatMap((jour) => (jour.filieres || []).map((filiere) => ({
            date: jour.date,
            filiere: filiere.filiere,
            total: filiere.total,
        })));
    const normalizedProfesseurQuery = professeurQuery.trim().toLowerCase();
    const dateOptions = useMemo(() => (
        (Array.isArray(soutenancesParDate) ? soutenancesParDate : []).map((item) => item.date)
    ), [soutenancesParDate]);
    const filiereOptions = useMemo(() => (
        (Array.isArray(soutenancesParFiliere) ? soutenancesParFiliere : []).map((item) => item.filiere)
    ), [soutenancesParFiliere]);
    const filteredEtudiantsParProfesseur = useMemo(() => (
        (Array.isArray(etudiantsParProfesseur) ? etudiantsParProfesseur : []).filter((row) => {
            if (!normalizedProfesseurQuery) {
                return true;
            }

            return `${row.professeur || ''} ${row.specialite || ''}`.toLowerCase().includes(normalizedProfesseurQuery);
        })
    ), [etudiantsParProfesseur, normalizedProfesseurQuery]);
    const filteredSoutenancesParProfesseur = useMemo(() => (
        (Array.isArray(soutenancesParProfesseur) ? soutenancesParProfesseur : []).filter((row) => {
            if (!normalizedProfesseurQuery) {
                return true;
            }

            return `${row.professeur || ''} ${row.specialite || ''}`.toLowerCase().includes(normalizedProfesseurQuery);
        })
    ), [soutenancesParProfesseur, normalizedProfesseurQuery]);
    const filteredSoutenancesParDate = useMemo(() => (
        (Array.isArray(soutenancesParDate) ? soutenancesParDate : []).filter((row) => !selectedDate || row.date === selectedDate)
    ), [soutenancesParDate, selectedDate]);
    const filteredSoutenancesParFiliere = useMemo(() => (
        (Array.isArray(soutenancesParFiliere) ? soutenancesParFiliere : []).filter((row) => !selectedFiliere || row.filiere === selectedFiliere)
    ), [soutenancesParFiliere, selectedFiliere]);
    const filteredFilieresParJourRows = useMemo(() => (
        filieresParJourRows.filter((row) => (
            (!selectedDate || row.date === selectedDate)
            && (!selectedFiliere || row.filiere === selectedFiliere)
        ))
    ), [filieresParJourRows, selectedDate, selectedFiliere]);

    return (
        <>
            <Head title="Dashboard" />

            <PageHeader eyebrow="Dashboard" title="Vue globale">
                <p>Suivi des données importées, affectées et planifiées.</p>
            </PageHeader>

            <SectionPanel title="Filtres" actions={<Filter size={18} aria-hidden="true" />}>
                <div className="filter-grid">
                    <FormField label="Professeur ou spécialité">
                        <input
                            type="search"
                            value={professeurQuery}
                            onChange={(event) => setProfesseurQuery(event.target.value)}
                            placeholder="Rechercher un professeur"
                        />
                    </FormField>

                    <FormField label="Date">
                        <select value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)}>
                            <option value="">Toutes les dates</option>
                            {dateOptions.map((date) => (
                                <option key={date} value={date}>{formatDate(date)}</option>
                            ))}
                        </select>
                    </FormField>

                    <FormField label="Filière">
                        <select value={selectedFiliere} onChange={(event) => setSelectedFiliere(event.target.value)}>
                            <option value="">Toutes les filières</option>
                            {filiereOptions.map((filiere) => (
                                <option key={filiere} value={filiere}>{filiere}</option>
                            ))}
                        </select>
                    </FormField>
                </div>
            </SectionPanel>

            <div className="grid grid-4">
                <StatCard label="Étudiants" value={totalEtudiants} icon={GraduationCap} />
                <StatCard label="Professeurs" value={totalProfesseurs} icon={UsersRound} tone="amber" />
                <StatCard label="Salles" value={totalSalles} icon={DoorOpen} tone="blue" />
                <StatCard label="Soutenances" value={totalSoutenances} icon={CalendarDays} tone="rose" />
            </div>

            <div className="grid grid-2">
                <SectionPanel title="Soutenances par date">
                    {filteredSoutenancesParDate?.length > 0 ? (
                        <div className="chart-box">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={filteredSoutenancesParDate} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                                    <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    />
                                    <Line type="monotone" dataKey="total" name="Soutenances" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, fill: '#0ea5e9', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <EmptyState title="Aucune soutenance générée">Les graphiques seront disponibles après la génération du planning.</EmptyState>
                    )}
                </SectionPanel>

                <SectionPanel title="Soutenances par filière">
                    {filteredSoutenancesParFiliere?.length > 0 ? (
                        <div className="chart-box">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={filteredSoutenancesParFiliere} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                                    <XAxis dataKey="filiere" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    />
                                    <Bar dataKey="total" name="Soutenances" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={50} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <EmptyState title="Aucune soutenance générée">Les graphiques seront disponibles après la génération du planning.</EmptyState>
                    )}
                </SectionPanel>
            </div>

            <SectionPanel title="Étudiants encadrés par professeur">
                <DataTable columns={professeurColumns} rows={filteredEtudiantsParProfesseur} searchPlaceholder="Rechercher dans les professeurs" />
            </SectionPanel>

            <SectionPanel title="Soutenances par professeur">
                <DataTable columns={professeurColumns} rows={filteredSoutenancesParProfesseur} empty="Aucune soutenance générée." searchPlaceholder="Rechercher dans les professeurs" />
            </SectionPanel>

            <SectionPanel title="Soutenances par filière et par jour">
                <DataTable
                    columns={[
                        { key: 'date', label: 'Date', render: (row) => formatDate(row.date), sortValue: (row) => row.date },
                        { key: 'filiere', label: 'Filière' },
                        { key: 'total', label: 'Soutenances' },
                    ]}
                    rows={filteredFilieresParJourRows}
                    empty="Aucune soutenance générée."
                    searchPlaceholder="Rechercher une filière"
                />
            </SectionPanel>
        </>
    );
}
