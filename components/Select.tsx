
import React from 'react';

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: T[];
  onChange: (value: T) => void;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

export const Select = <T extends string>({ label, value, options, onChange }: SelectProps<T>) => {
  return (
    <div>
      <label htmlFor={label} className="block text-md font-medium mb-2 text-on-surface-secondary">{label}</label>
      <select
        id={label}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full p-3 bg-brand-bg border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 text-on-surface"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {capitalize(option)}
          </option>
        ))}
      </select>
    </div>
  );
};
