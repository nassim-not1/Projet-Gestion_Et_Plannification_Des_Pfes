import { Head, useForm, usePage } from '@inertiajs/react';
import { FileSpreadsheet, Upload } from 'lucide-react';
import ActionButton from '../../Components/ActionButton';
import FileUpload from '../../Components/FileUpload';
import FormField from '../../Components/FormField';
import PageHeader from '../../Components/PageHeader';
import ProgressBar from '../../Components/ProgressBar';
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
    const canSubmit = Boolean(data.import_file && data.date_soutenance && !processing);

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

            <PageHeader eyebrow="Étape 1 / 5" title="Importation des données PFE">
                <p>Chargez le fichier Excel, la date de début et les horaires de soutenance.</p>
            </PageHeader>

            {errorItems.length > 0 && (
                <StatusAlert
                    tone="danger"
                    title="Veuillez corriger les champs signales."
                    items={errorItems}
                />
            )}

            <SectionPanel title="Paramètres d'importation">
                <form className="grid" onSubmit={submit}>
                    <div className="form-grid">
                        <FileUpload
                            label="Fichier Excel unifié"
                            file={data.import_file}
                            error={errors.import_file}
                            onChange={(file) => setData('import_file', file)}
                        />

                        <FormField label="Date de début" error={errors.date_soutenance} hint="Le planning démarrera à partir de cette date.">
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
                                <FormField label="Début" error={errors.heure_debut_matin}>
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
                            <div className="time-band-title">Après-midi</div>
                            <div className="form-grid">
                                <FormField label="Début" error={errors.heure_debut_apres_midi}>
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

                    <div className="import-guide">
                        <div className="import-guide-icon">
                            <FileSpreadsheet size={20} />
                        </div>
                        <div>
                            <strong>Structure attendue du fichier</strong>
                            <p>Le classeur doit contenir les feuilles <b>professeurs</b>, <b>etudiants</b> et <b>salles</b>.</p>
                        </div>
                    </div>

                    <div className="action-row">
                        <ActionButton type="submit" icon={Upload} disabled={!canSubmit}>
                            {processing ? 'Import en cours' : 'Importer les données'}
                        </ActionButton>
                        {progress && (
                            <ProgressBar value={progress.percentage} label="Import du fichier" />
                        )}
                    </div>
                </form>
            </SectionPanel>
        </>
    );
}
