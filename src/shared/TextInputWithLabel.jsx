function TextInputWithLabel({ elementId, labelText, onChange, ref, value, ...inputProps }) {
    return (
        <>
            <label htmlFor={elementId}>{labelText}</label>
            <input
                type="text"
                id={elementId}
                ref={ref}
                value={value}
                onChange={onChange}
                {...inputProps}
            />
        </>
    );
}

export default TextInputWithLabel;