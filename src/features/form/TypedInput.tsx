
type InputProps<T extends string | number> = {
  id?: string;
  label?: string;
  value: T;
  placeholder?: string;
  onChange: (value: T) => void;
  type?: "text" | "email" | "number" | "password";
};

export function TypedInput<T extends string | number>({
  id,
  label,
  value,
  placeholder,
  onChange,
  type = "text",
}: InputProps<T>) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label htmlFor={id} style={{ display: "block", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <input
        id={id}
        value={value as any}
        placeholder={placeholder}
        type={type}
        onChange={(e) => {
          // cast to T - safe because T is string|number
          const val = (type === "number" ? Number(e.target.value) : e.target.value) as T;
          onChange(val);
        }}
        style={{
          padding: "8px 10px",
          width: "100%",
          boxSizing: "border-box",
          borderRadius: 6,
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}
