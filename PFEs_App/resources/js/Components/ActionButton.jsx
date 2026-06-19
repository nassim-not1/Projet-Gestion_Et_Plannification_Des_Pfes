export default function ActionButton({
    children,
    icon: Icon,
    type = 'button',
    variant = 'primary',
    disabled = false,
    onClick,
}) {
    return (
        <button
            type={type}
            className={`action-button action-button-${variant}`}
            disabled={disabled}
            onClick={onClick}
        >
            {Icon && <Icon size={17} />}
            <span>{children}</span>
        </button>
    );
}
