
import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import QRCodeStyling, { Options as QRCodeStylingOptions } from 'qr-code-styling';

interface QRCodeDisplayProps {
  options: QRCodeStylingOptions;
}

export interface QRCodeDisplayRef {
  download: (options: { name: string; extension: 'png' | 'jpeg' | 'webp' | 'svg' }) => void;
}

export const QRCodeDisplay = forwardRef<QRCodeDisplayRef, QRCodeDisplayProps>(({ options }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrCodeInstanceRef = useRef<QRCodeStyling | null>(null);
  const prevOptionsRef = useRef<QRCodeStylingOptions | null>(null);

  useEffect(() => {
    if (containerRef.current) {
        if (!qrCodeInstanceRef.current) {
            // @ts-ignore: QRCodeStyling is loaded from a script tag and may not be typed globally
            qrCodeInstanceRef.current = new window.QRCodeStyling({
                ...options,
                // Ensure data is not undefined on initial load
                data: options.data || ' ',
            });
            qrCodeInstanceRef.current.append(containerRef.current);
            
            // Initial fade-in animation on mount
            containerRef.current.animate([
                { opacity: 0, transform: 'scale(0.95)' },
                { opacity: 1, transform: 'scale(1)' }
            ], {
                duration: 600,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)', // Smooth ease-out
                fill: 'forwards'
            });

        } else {
            qrCodeInstanceRef.current.update({
                ...options,
                // Ensure data is not undefined or empty on updates
                data: options.data || ' ',
            });

            // Check for significant changes to trigger animation
            const prev = prevOptionsRef.current;
            if (prev) {
                const dataChanged = prev.data !== options.data;
                const dotsTypeChanged = prev.dotsOptions?.type !== options.dotsOptions?.type;
                const cornersSquareTypeChanged = prev.cornersSquareOptions?.type !== options.cornersSquareOptions?.type;
                const cornersDotTypeChanged = prev.cornersDotOptions?.type !== options.cornersDotOptions?.type;
                const imageChanged = prev.image !== options.image;
                
                // Only animate on structural/content changes. 
                // We avoid animating on color/size tweaks to keep the UI snappy during fine-tuning.
                if (dataChanged || dotsTypeChanged || cornersSquareTypeChanged || cornersDotTypeChanged || imageChanged) {
                     containerRef.current.animate([
                        { opacity: 0.4, transform: 'scale(0.98)' },
                        { opacity: 1, transform: 'scale(1)' }
                    ], {
                        duration: 300,
                        easing: 'ease-out',
                        fill: 'forwards'
                    });
                }
            }
        }
        prevOptionsRef.current = options;
    }
  }, [options]);

  useImperativeHandle(ref, () => ({
    download: (downloadOptions) => {
      if (qrCodeInstanceRef.current) {
        qrCodeInstanceRef.current.download(downloadOptions);
      }
    },
  }));

  return <div ref={containerRef} className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] flex items-center justify-center rounded-xl overflow-hidden bg-white shadow-inner" />;
});
