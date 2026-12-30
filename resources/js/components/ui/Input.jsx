const Input = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    placeholder,
    error
}) => {
    return (
        <div>
            <label htmlFor={name}>
                {label}
            </label>

            <input 
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`form-control ${error ? "is-invalid" : ""}`}
            />
        </div>
    );
};

export default Input;