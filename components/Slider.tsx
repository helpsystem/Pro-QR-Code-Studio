import React from 'react';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

export const Slider: React.FC<SliderProps> = ({ label, min, max, step, value, onChange }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-md font-medium text-on-surface-secondary">{label}</label>
        <span className="text-sm font-mono bg-brand-bg px-2 py-1 rounded">{value}px</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-border-color rounded-lg appearance-none cursor-pointer"
        style={{
            background: `linear-gradient(to right, #6200ee 0%, #6200ee ${(value - min) / (max - min) * 100}%, #e0e0e0 ${(value - min) / (max - min) * 100}%, #e0e0e0 100%)`
        }}
      />
    </div>
  );
};