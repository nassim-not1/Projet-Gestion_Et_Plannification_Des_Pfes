import { Head, useForm, usePage } from '@inertiajs/react';
import { Upload } from 'lucide-react';
import ActionButton from '../../Components/ActionButton';
import FormField from '../../Components/FormField';
import PageHeader from '../../Components/PageHeader';
import SectionPanel from '../../Components/SectionPanel';
import StatusAlert from '../../Components/StatusAlert';

export default function Index() {
    const { csrfToken, errors = {}, urls } = usePage().props;
    const { data, setData, post, processing, progress } = useForm({
        _token: csrfToken,
        import_file: null,
        date_soutenance: '',
        heure_debut_matin: '08:00',
        heure_fin_matin: '12:00',
        heure_debut_apres_midi: '14:00',
        heure_fin_apres_midi: '18:00',
    });

    const errorItems = Object.values(errors || {}).filter(Boolean);

    const submit = (event) => {
        event.preventDefault();
        post(urls.importsAll, {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Importation" />

            <PageHeader eyebrow="Etape 1 / 5" title="Importation des donnees PFE">
                <p>Chargez le fichier Excel, la date de debut et les horaires de soutenance.</p>
            </PageHeader>

            {errorItems.length > 0 && (
                <StatusAlert
                    tone="danger"
                    title="Veuillez corriger les champs signales."
                    items={errorItems}
                />
            )}

            <SectionPanel title="Parametres d'importation">
                <form className="grid" onSubmit={submit}>
                    <div className="form-grid">
                        <FormField label="Fichier Excel unifie" error={errors.import_file}>
                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                onChange={(event) => setData('import_file', event.target.files?.[0] || null)}
                            />
                        </FormField>

                        <FormField label="Date de debut" error={errors.date_soutenance}>
                            <input
                                type="date"
                                value={data.date_soutenance}
                                onChange={(event) => setData('date_soutenance', event.target.value)}
                            />
                        </FormField>
                    </div>

                    <div className="grid grid-2">
                        <div className="time-band">
                            <div className="time-band-title">Matin</div>
                            <div className="form-grid">
                                <FormField label="Debut" error={errors.heure_debut_matin}>
                                    <input
                                        type="time"
                                        value={data.heure_debut_matin}
                                        onChange={(event) => setData('heure_debut_matin', event.target.value)}
                                    />
                                </FormField>

                                <FormField label="Fin" error={errors.heure_fin_matin}>
                                    <input
                                        type="time"
                                        value={data.heure_fin_matin}
                                        onChange={(event) => setData('heure_fin_matin', event.target.value)}
                                    />
                                </FormField>
                            </div>
                        </div>

                        <div className="time-band">
                            <div className="time-band-title">Apres-midi</div>
                            <div className="form-grid">
                                <FormField label="Debut" error={errors.heure_debut_apres_midi}>
                                    <input
                                        type="time"
                                        value={data.heure_debut_apres_midi}
                                        onChange={(event) => setData('heure_debut_apres_midi', event.target.value)}
                                    />
                                </FormField>

                                <FormField label="Fin" error={errors.heure_fin_apres_midi}>
                                    <input
                                        type="time"
                                        value={data.heure_fin_apres_midi}
                                        onChange={(event) => setData('heure_fin_apres_midi', event.target.value)}
                                    />
                                </FormField>
                            </div>
                        </div>
                    </div>

                    <div className="action-row">
                        <ActionButton type="submit" icon={Upload} disabled={processing}>
                            {processing ? 'Import en cours' : 'Importer les donnees'}
                        </ActionButton>
                        {progress && (
                            <span className="progress-text">{progress.percentage}%</span>
                        )}
                    </div>
                </form>
            </SectionPanel>
        </>
    );
}
