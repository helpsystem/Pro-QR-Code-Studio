
import React, { useState, useEffect } from 'react';
import { ColorPicker } from './ColorPicker';
import { Slider } from './Slider';

export interface Gradient {
    type: 'linear' | 'radial';
    rotation?: number;
    colorStops: { offset: number; color: string }[];
}

interface GradientPickerProps {
    label: string;
    color?: string;
    gradient?: Gradient;
    onChange: (color?: string, gradient?: Gradient) => void;
    disabled?: boolean;
}

export const GradientPicker: React.FC<GradientPickerProps> = ({
    label,
    color = '#000000',
    gradient,
    onChange,
    disabled = false
}) => {
    const [mode, setMode] = useState<'solid' | 'gradient'>(gradient ? 'gradient' : 'solid');
    
    // Internal state to preserve values when switching modes
    const [internalGradient, setInternalGradient] = useState<Gradient>(gradient || {
        type: 'linear',
        rotation: 0,
        colorStops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#6200ee' }]
    });
    const [internalColor, setInternalColor] = useState(color);

    // Sync from props if they change externally
    useEffect(() => {
        if (gradient) {
            setMode('gradient');
            setInternalGradient(gradient);
        } else if (color && color !== 'transparent') {
             setMode('solid');
             setInternalColor(color);
        }
    }, [gradient, color]);

    const handleModeChange = (newMode: 'solid' | 'gradient') => {
        setMode(newMode);
        if (newMode === 'solid') {
            onChange(internalColor, undefined);
        } else {
            onChange(undefined, internalGradient);
        }
    };

    const handleColorChange = (newColor: string) => {
        setInternalColor(newColor);
        onChange(newColor, undefined);
    };

    const handleGradientChange = (updates: Partial<Gradient>) => {
        const newGradient = { ...internalGradient, ...updates };
        setInternalGradient(newGradient);
        onChange(undefined, newGradient);
    };
    
    const handleStopColorChange = (index: number, color: string) => {
        const newStops = [...internalGradient.colorStops];
        newStops[index] = { ...newStops[index], color };
        handleGradientChange({ colorStops: newStops });
    };

    return (
        <div className={disabled ? 'opacity-50 pointer-events-none' : ''}>
             <div className="flex justify-between items-center mb-2">
                <label className="text-md font-medium text-on-surface-secondary">{label}</label>
                <div className="flex bg-brand-bg rounded-lg p-1 border border-border-color">
                    <button
                        onClick={() => handleModeChange('solid')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${mode === 'solid' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-secondary hover:text-on-surface'}`}
                    >
                        Solid
                    </button>
                    <button
                        onClick={() => handleModeChange('gradient')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${mode === 'gradient' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-secondary hover:text-on-surface'}`}
                    >
                        Gradient
                    </button>
                </div>
            </div>

            {mode === 'solid' ? (
                <ColorPicker 
                    label=""
                    color={internalColor} 
                    onChange={handleColorChange} 
                />
            ) : (
                <div className="space-y-4 p-4 bg-brand-bg/30 rounded-xl border border-border-color">
                    <div>
                         <label className="block text-xs font-medium mb-1 text-on-surface-secondary">Type</label>
                        <select 
                            value={internalGradient.type}
                            onChange={(e) => handleGradientChange({ type: e.target.value as 'linear' | 'radial' })}
                            className="w-full p-2 text-sm bg-surface border border-border-color rounded-md focus:ring-1 focus:ring-primary outline-none"
                        >
                            <option value="linear">Linear</option>
                            <option value="radial">Radial</option>
                        </select>
                    </div>
                    
                    {internalGradient.type === 'linear' && (
                         <Slider
                            label="Rotation (deg)"
                            min={0}
                            max={360}
                            step={15}
                            value={Math.round((internalGradient.rotation || 0) * (180/Math.PI))}
                            onChange={(deg) => handleGradientChange({ rotation: deg * (Math.PI / 180) })}
                         />
                    )}

                    <div className="grid grid-cols-2 gap-3">
                        <ColorPicker
                            label="Start Color"
                            color={internalGradient.colorStops[0]?.color || '#000000'}
                            onChange={(c) => handleStopColorChange(0, c)}
                        />
                        <ColorPicker
                            label="End Color"
                            color={internalGradient.colorStops[1]?.color || '#000000'}
                            onChange={(c) => handleStopColorChange(1, c)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
