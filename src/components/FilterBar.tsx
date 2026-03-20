import React from 'react';
import { FilterType } from '../types';

interface FilterBarProps {
  filter: FilterType;
  onFilter: (f: FilterType) => void;
  counts: { all: number; completed: number; incomplete: number };
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Incomplete', value: 'incomplete' },
  { label: 'Completed', value: 'completed' },
];

const FilterBar: React.FC<FilterBarProps> = ({ filter, onFilter, counts }) => (
  <div className="filter-bar">
    {FILTERS.map((f) => (
      <button
        key={f.value}
        className={`filter-btn ${filter === f.value ? 'active' : ''}`}
        onClick={() => onFilter(f.value)}
      >
        {f.label}
        <span className="filter-count">{counts[f.value]}</span>
      </button>
    ))}
  </div>
);

export default FilterBar;
