import { cloneElement, isValidElement, useId } from 'react';

export default function FormField({ label, error, hint, id, children }) {
    const generatedId = useId();
    const fieldId = id || generatedId;
    const hintId = hint ? `${fieldId}-hint` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
    const enhancedChildren = isValidElement(children)
        ? cloneElement(children, {
            id: children.props.id || fieldId,
            'aria-invalid': error ? 'true' : undefined,
            'aria-describedby': describedBy,
        })
        : children;

    return (
        <div className={`form-field ${error ? 'has-error' : ''}`}>
            <label htmlFor={fieldId}>{label}</label>
            {enhancedChildren}
            {hint && <small id={hintId} className="field-hint">{hint}</small>}
            {error && <small id={errorId} className="field-error">{error}</small>}
        </div>
    );
}
