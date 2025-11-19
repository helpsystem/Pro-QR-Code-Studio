
import React from 'react';

interface ColorPickerProps {
  label: string;
  color: string;
  onChange: (color: string) => void;
  disabled?: boolean;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ label, color, onChange, disabled = false }) => {
  return (
    <div className={disabled ? 'opacity-50' : ''}>
      {label && <label className="block text-md font-medium mb-2 text-on-surface-secondary">{label}</label>}
      <div className={`flex items-center space-x-2 bg-brand-bg border border-border-color rounded-lg p-2 ${disabled ? 'cursor-not-allowed' : 'focus-within:ring-2 focus-within:ring-primary'}`}>
        <input
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 p-0 border-none rounded bg-transparent disabled:cursor-not-allowed"
          style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }}
          disabled={disabled}
        />
        <input
          type="text"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-on-surface focus:outline-none disabled:cursor-not-allowed"
          disabled={disabled}
        />
      </div>
    </div>
  );
};
