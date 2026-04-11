import React from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function FilterBar({ value, onChange }: Props) {
  return (
    <div className="filter-card">
      <div className="filter-card-header">
        <h2 className="filter-card-title">Filtros</h2>
        <p className="filter-card-description">
          Busque episódios pelo nome.
        </p>
      </div>

      <div className="filter-card-body">
        <input
          type="text"
          placeholder="Ex.: Pilot"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="filter-input"
        />
      </div>
    </div>
  );
}