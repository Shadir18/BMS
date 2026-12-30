const Button = ({
    children,
    type = "button",
    variant = "primary",
    disabled = false
}) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;