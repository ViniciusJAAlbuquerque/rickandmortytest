type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function FilterBar({ value, onChange }: Props) {
  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Filtrar episódios pelo nome"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          maxWidth: 400,
          padding: 12,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}