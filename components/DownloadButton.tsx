
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

type DownloadExtension = 'png' | 'jpeg' | 'webp' | 'svg';

interface DownloadButtonProps {
    onDownload: (extension: DownloadExtension) => void;
    selectedExtension: DownloadExtension;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({ onDownload, selectedExtension }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const extensions: DownloadExtension[] = ['png', 'jpeg', 'webp', 'svg'];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleDownload = (extension: DownloadExtension) => {
        onDownload(extension);
        setIsOpen(false);
    }

    return (
        <div className="relative inline-block w-full" ref={dropdownRef}>
            <div className="flex rounded-lg shadow-md">
                <button
                    onClick={() => handleDownload(selectedExtension)}
                    className="flex-grow bg-primary hover:bg-primary-variant text-on-primary font-bold py-3 px-6 rounded-l-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-primary"
                >
                    Download QR Code
                </button>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-primary hover:bg-primary-variant text-on-primary font-bold p-3 rounded-r-lg border-l border-primary-variant/50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface focus:ring-primary"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                >
                    <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
            </div>
            {isOpen && (
                <div 
                    className="origin-top-right absolute right-0 mt-2 w-full rounded-md shadow-lg bg-surface ring-1 ring-black ring-opacity-5 focus:outline-none z-10" 
                    role="menu" 
                    aria-orientation="vertical" 
                >
                    <div className="py-1" role="none">
                        {extensions.map((ext) => (
                             <button
                                key={ext}
                                onClick={() => handleDownload(ext)}
                                className="text-left w-full block px-4 py-2 text-sm text-on-surface-secondary hover:bg-brand-bg hover:text-on-surface"
                                role="menuitem"
                            >
                                Download as .{ext.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
