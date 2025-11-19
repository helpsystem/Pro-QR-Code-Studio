
import React from 'react';
import type { Options as QRCodeStylingOptions, DotType, CornerSquareType, CornerDotType } from 'qr-code-styling';
import { ColorPicker } from './ColorPicker';
import { GradientPicker, Gradient } from './GradientPicker';
import { Slider } from './Slider';
import { Select } from './Select';
import { ImageIcon } from './icons/ImageIcon';
import { TrashIcon } from './icons/TrashIcon';
import { ContentInput } from './ContentInput';

interface ControlPanelProps {
  data: string;
  options: QRCodeStylingOptions;
  imageUrl: string;
  onDataChange: (data: string) => void;
  onOptionChange: <K extends keyof QRCodeStylingOptions>(key: K, value: QRCodeStylingOptions[K]) => void;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  data,
  options,
  imageUrl,
  onDataChange,
  onOptionChange,
  onImageUpload,
  onImageRemove,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Background Transparency Logic
  const isTransparent = options.backgroundOptions?.color === 'transparent' && !options.backgroundOptions?.gradient;
  
  // Store previous background settings to restore when untoggling transparent
  const [storedBackground, setStoredBackground] = React.useState<{color?: string; gradient?: Gradient}>({
      color: options.backgroundOptions?.color === 'transparent' ? '#ffffff' : (options.backgroundOptions?.color ?? '#ffffff'),
      gradient: options.backgroundOptions?.gradient
  });

  const handleTransparentToggle = () => {
    if (isTransparent) {
        // Restore
        onOptionChange('backgroundOptions', { 
            ...options.backgroundOptions, 
            color: storedBackground.color,
            gradient: storedBackground.gradient 
        });
    } else {
        // Save current and set transparent
        // We update stored state only if it's not currently transparent to avoid overwriting with transparency
        if (options.backgroundOptions) {
             setStoredBackground({
                 color: options.backgroundOptions.color,
                 gradient: options.backgroundOptions.gradient
             });
        }
        onOptionChange('backgroundOptions', { 
            ...options.backgroundOptions, 
            color: 'transparent', 
            gradient: undefined 
        });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const dotTypes: DotType[] = ['dots', 'rounded', 'classy', 'classy-rounded', 'square', 'extra-rounded'];
  const cornerSquareTypes: CornerSquareType[] = ['dot', 'square', 'extra-rounded'];
  const cornerDotTypes: CornerDotType[] = ['dot', 'square'];

  return (
    <div className="space-y-8">
      
      {/* Content Type Section */}
      <div>
        <label className="block text-lg font-semibold mb-4 text-on-surface">QR Content</label>
        <ContentInput onChange={onDataChange} />
      </div>

      <div className="border-t border-border-color pt-8">
        <h3 className="text-lg font-semibold mb-6 text-on-surface">Design Customization</h3>
        
        <div className="space-y-6 mb-6">
             <GradientPicker
                label="Dots Color"
                color={options.dotsOptions?.color}
                gradient={options.dotsOptions?.gradient}
                onChange={(color, gradient) => onOptionChange('dotsOptions', { ...options.dotsOptions, color, gradient })}
            />

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                     <label className="text-md font-medium text-on-surface-secondary">Background</label>
                     <div className="flex items-center">
                        <label htmlFor="transparent-switch" className="text-sm text-on-surface-secondary mr-2">Transparent</label>
                        <button
                            type="button"
                            id="transparent-switch"
                            className={`${
                                isTransparent ? 'bg-primary' : 'bg-gray-200'
                            } relative inline-flex flex-shrink-0 h-5 w-9 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none`}
                            role="switch"
                            aria-checked={isTransparent}
                            onClick={handleTransparentToggle}
                        >
                            <span
                                aria-hidden="true"
                                className={`${
                                    isTransparent ? 'translate-x-4' : 'translate-x-0'
                                } pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                            />
                        </button>
                    </div>
                </div>
                
                <GradientPicker
                    label=""
                    color={isTransparent ? storedBackground.color : (options.backgroundOptions?.color ?? '#ffffff')}
                    gradient={isTransparent ? storedBackground.gradient : options.backgroundOptions?.gradient}
                    onChange={(color, gradient) => {
                        setStoredBackground({ color, gradient });
                        if (!isTransparent) {
                            onOptionChange('backgroundOptions', { ...options.backgroundOptions, color, gradient });
                        }
                    }}
                    disabled={isTransparent}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ColorPicker
                    label="Corner Squares"
                    color={options.cornersSquareOptions?.color ?? '#000000'}
                    onChange={color => onOptionChange('cornersSquareOptions', { ...options.cornersSquareOptions, color })}
                />
                <ColorPicker
                    label="Corner Dots"
                    color={options.cornersDotOptions?.color ?? '#000000'}
                    onChange={color => onOptionChange('cornersDotOptions', { ...options.cornersDotOptions, color })}
                />
            </div>
        </div>

        <div className="space-y-6 mb-6">
          <Select<DotType>
            label="Dot Style"
            value={options.dotsOptions?.type ?? 'square'}
            options={dotTypes}
            onChange={type => onOptionChange('dotsOptions', { ...options.dotsOptions, type })}
          />
          <Select<CornerSquareType>
            label="Corner Square Style"
            value={options.cornersSquareOptions?.type ?? 'square'}
            options={cornerSquareTypes}
            onChange={type => onOptionChange('cornersSquareOptions', { ...options.cornersSquareOptions, type })}
          />
          <Select<CornerDotType>
            label="Corner Dot Style"
            value={options.cornersDotOptions?.type ?? 'square'}
            options={cornerDotTypes}
            onChange={type => onOptionChange('cornersDotOptions', { ...options.cornersDotOptions, type })}
          />
        </div>
        
        <div className="space-y-6 mb-6">
          <Slider 
              label="Size"
              min={100}
              max={1000}
              step={10}
              value={options.width ?? 300}
              onChange={val => {
                  onOptionChange('width', val);
                  onOptionChange('height', val);
              }}
          />
          <Slider 
              label="Margin"
              min={0}
              max={50}
              step={1}
              value={options.margin ?? 0}
              onChange={val => onOptionChange('margin', val)}
          />
        </div>

        <div>
          <label className="block text-lg font-semibold mb-2 text-on-surface">Logo Image</label>
          <input
              type="file"
              accept="image/png, image/jpeg, image/svg+xml"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
          />
          <div className="flex items-center space-x-4">
              <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-grow flex items-center justify-center space-x-2 bg-brand-bg border border-border-color hover:border-primary text-on-surface-secondary hover:text-on-surface font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                  <ImageIcon className="w-5 h-5" />
                  <span>{imageUrl ? 'Change Logo' : 'Upload Logo'}</span>
              </button>
              {imageUrl && (
                  <button
                      onClick={onImageRemove}
                      className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500/40 hover:text-red-300 rounded-lg transition-colors"
                      aria-label="Remove logo"
                  >
                      <TrashIcon className="w-5 h-5" />
                  </button>
              )}
          </div>
          {imageUrl && (
              <div className="mt-4 p-2 bg-brand-bg border border-border-color rounded-lg inline-flex items-center">
                  <img src={imageUrl} alt="Logo Preview" className="w-12 h-12 rounded-md object-contain" />
              </div>
          )}
        </div>
      </div>
    </div>
  );
};
