import { FileSpreadsheet, UploadCloud, X } from 'lucide-react';
import { useId, useRef, useState } from 'react';

export default function FileUpload({
    label,
    file,
    onChange,
    error,
    accept = '.xlsx,.xls',
    hint = 'Formats acceptés: .xlsx, .xls',
}) {
    const id = useId();
    const inputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const selectFile = (nextFile) => {
        onChange(nextFile || null);
    };

    const clearFile = () => {
        selectFile(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    const onDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);
        selectFile(event.dataTransfer.files?.[0] || null);
    };

    return (
        <div className={`form-field file-upload-field ${error ? 'has-error' : ''}`}>
            <label htmlFor={id}>{label}</label>
            <div
                className={`file-upload ${isDragging ? 'is-dragging' : ''}`}
                onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
            >
                <input
                    ref={inputRef}
                    id={id}
                    type="file"
                    accept={accept}
                    onChange={(event) => selectFile(event.target.files?.[0] || null)}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`}
                />

                <UploadCloud size={26} />
                <div>
                    <strong>Déposez le fichier Excel ou cliquez pour parcourir</strong>
                    <span id={`${id}-hint`}>{hint}</span>
                </div>
            </div>

            {file && (
                <div className="selected-file">
                    <FileSpreadsheet size={18} />
                    <span>{file.name}</span>
                    <button type="button" className="icon-button" onClick={clearFile} aria-label="Retirer le fichier">
                        <X size={16} />
                    </button>
                </div>
            )}

            {error && <small id={`${id}-error`} className="field-error">{error}</small>}
        </div>
    );
}
