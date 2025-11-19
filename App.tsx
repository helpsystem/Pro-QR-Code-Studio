import React, { useState, useCallback, useRef } from 'react';
import type { Options as QRCodeStylingOptions } from 'qr-code-styling';
import { ControlPanel } from './components/ControlPanel';
import { QRCodeDisplay, QRCodeDisplayRef } from './components/QRCodeDisplay';
import { DownloadButton } from './components/DownloadButton';
import { GithubIcon } from './components/icons/GithubIcon';

type DownloadExtension = 'png' | 'jpeg' | 'webp' | 'svg';

const App: React.FC = () => {
  const [data, setData] = useState<string>('https://google.com');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [downloadExtension, setDownloadExtension] = useState<DownloadExtension>('png');

  const [options, setOptions] = useState<QRCodeStylingOptions>({
    width: 300,
    height: 300,
    data: 'https://google.com',
    margin: 10,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: 'H',
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: 0.4,
      margin: 10,
      crossOrigin: 'anonymous',
    },
    dotsOptions: {
      color: '#000000',
      type: 'rounded',
    },
    backgroundOptions: {
      color: 'transparent',
    },
    cornersSquareOptions: {
      color: '#b39ddb',
      type: 'extra-rounded',
    },
    cornersDotOptions: {
      color: '#8e6acb',
      type: 'dot',
    },
  });

  const qrCodeRef = useRef<QRCodeDisplayRef>(null);

  const handleDataChange = useCallback((newData: string) => {
    setData(newData);
    setOptions(prev => ({ ...prev, data: newData }));
  }, []);

  const handleOptionChange = useCallback(<K extends keyof QRCodeStylingOptions>(key: K, value: QRCodeStylingOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  }, []);
  
  const handleDownload = useCallback((extension: DownloadExtension) => {
    if (qrCodeRef.current) {
        qrCodeRef.current.download({ name: 'qrcode', extension });
        setDownloadExtension(extension);
    }
  }, []);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        const url = reader.result as string;
        setImageUrl(url);
        handleOptionChange('image', url);
    };
    reader.readAsDataURL(file);
  };
  
  const handleImageRemove = () => {
      setImageUrl('');
      handleOptionChange('image', '');
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <header className="w-full max-w-7xl mx-auto flex justify-between items-center mb-6 px-2">
        <div className="flex items-center space-x-3">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
            <path fillRule="evenodd" clipRule="evenodd" d="M4 4H8V8H4V4ZM6 6H10V10H6V6ZM4 10H8V14H4V10ZM10 4H14V8H10V4ZM6 12H10V16H6V12ZM12 6H16V10H12V6ZM10 10H14V14H10V10ZM16 4H20V8H16V4ZM18 6H22V10H18V6ZM16 10H20V14H16V10ZM18 12H22V16H18V12ZM16 16H20V20H16V16ZM10 16H14V20H10V16ZM4 16H8V20H4V16Z" fill="currentColor"/>
          </svg>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">Pro QR Code Studio</h1>
        </div>
        <a href="https://github.com/gemini-pro" target="_blank" rel="noopener noreferrer" className="text-on-surface-secondary hover:text-on-surface transition-colors">
          <GithubIcon className="w-7 h-7" />
        </a>
      </header>

      <main className="w-full max-w-7xl flex-grow flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2 xl:w-2/5 bg-surface rounded-2xl shadow-lg p-6 sm:p-8 overflow-y-auto h-full max-h-[calc(100vh-150px)]">
          <ControlPanel
            data={data}
            options={options}
            imageUrl={imageUrl}
            onDataChange={handleDataChange}
            onOptionChange={handleOptionChange}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
          />
        </div>
        <div className="lg:w-1/2 xl:w-3/5 flex flex-col items-center justify-center bg-surface rounded-2xl shadow-lg p-6 sm:p-8">
          <QRCodeDisplay options={options} ref={qrCodeRef} />
          <div className="mt-8 w-full max-w-xs">
            <DownloadButton
                onDownload={handleDownload}
                selectedExtension={downloadExtension}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;