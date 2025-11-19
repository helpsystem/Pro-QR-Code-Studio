
import React, { useState, useEffect } from 'react';
import { 
  LinkIcon, TextIcon, MailIcon, PhoneIcon, SmsIcon, 
  WhatsAppIcon, WifiIcon, VCardIcon, EventIcon 
} from './icons/TypeIcons';

interface ContentInputProps {
  onChange: (data: string) => void;
}

type ContentType = 'url' | 'text' | 'email' | 'phone' | 'sms' | 'whatsapp' | 'wifi' | 'vcard' | 'event';

export const ContentInput: React.FC<ContentInputProps> = ({ onChange }) => {
  const [type, setType] = useState<ContentType>('url');
  
  // Form State
  const [values, setValues] = useState({
    url: 'https://',
    text: '',
    email: '',
    subject: '',
    body: '',
    phone: '',
    message: '',
    ssid: '',
    password: '',
    encryption: 'WPA',
    hidden: false,
    firstName: '',
    lastName: '',
    mobile: '',
    company: '',
    job: '',
    street: '',
    city: '',
    website: '',
    eventTitle: '',
    eventLocation: '',
    eventDescription: '',
    eventStart: '',
    eventEnd: '',
  });

  // Update values helper
  const updateValue = (key: string, value: string | boolean) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  // Generate QR Data Effect
  useEffect(() => {
    let qrData = '';

    switch (type) {
      case 'url':
        qrData = values.url;
        break;
      case 'text':
        qrData = values.text;
        break;
      case 'email':
        qrData = `mailto:${values.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.body)}`;
        break;
      case 'phone':
        qrData = `tel:${values.phone}`;
        break;
      case 'sms':
        qrData = `smsto:${values.phone}:${values.message}`;
        break;
      case 'whatsapp':
        qrData = `https://wa.me/${values.phone.replace(/\+/g, '')}?text=${encodeURIComponent(values.message)}`;
        break;
      case 'wifi':
        qrData = `WIFI:T:${values.encryption};S:${values.ssid};P:${values.password};H:${values.hidden};`;
        break;
      case 'vcard':
        qrData = `BEGIN:VCARD\nVERSION:3.0\nN:${values.lastName};${values.firstName}\nFN:${values.firstName} ${values.lastName}\nORG:${values.company}\nTITLE:${values.job}\nTEL:${values.mobile}\nEMAIL:${values.email}\nURL:${values.website}\nADR:;;${values.street};${values.city};;;\nEND:VCARD`;
        break;
      case 'event':
        const formatTime = (dateStr: string) => dateStr.replace(/[-:]/g, '') + '00';
        qrData = `BEGIN:VEVENT\nSUMMARY:${values.eventTitle}\nLOCATION:${values.eventLocation}\nDESCRIPTION:${values.eventDescription}\nDTSTART:${formatTime(values.eventStart)}\nDTEND:${formatTime(values.eventEnd)}\nEND:VEVENT`;
        break;
    }

    onChange(qrData);
  }, [type, values, onChange]);

  const renderTypeButton = (id: ContentType, label: string, Icon: React.ElementType) => (
    <button
      onClick={() => setType(id)}
      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 ${
        type === id 
          ? 'bg-primary/10 border-primary text-primary shadow-sm' 
          : 'bg-brand-bg border-transparent hover:bg-primary/5 hover:border-primary/30 text-on-surface-secondary'
      }`}
    >
      <Icon className="w-6 h-6 mb-2" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {renderTypeButton('url', 'Link', LinkIcon)}
        {renderTypeButton('text', 'Text', TextIcon)}
        {renderTypeButton('email', 'Email', MailIcon)}
        {renderTypeButton('phone', 'Call', PhoneIcon)}
        {renderTypeButton('sms', 'SMS', SmsIcon)}
        {renderTypeButton('whatsapp', 'WhatsApp', WhatsAppIcon)}
        {renderTypeButton('wifi', 'Wi-Fi', WifiIcon)}
        {renderTypeButton('vcard', 'V-Card', VCardIcon)}
        {renderTypeButton('event', 'Event', EventIcon)}
      </div>

      <div className="bg-brand-bg/50 rounded-xl border border-border-color p-4 space-y-4">
        {type === 'url' && (
          <div>
            <label className="block text-sm font-medium text-on-surface-secondary mb-1">Website URL</label>
            <input
              type="url"
              value={values.url}
              onChange={(e) => updateValue('url', e.target.value)}
              placeholder="https://example.com"
              className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
             <p className="text-xs text-on-surface-secondary mt-2">
                Use this for Websites, Social Media profiles, PDF links, or Image links.
            </p>
          </div>
        )}

        {type === 'text' && (
          <div>
            <label className="block text-sm font-medium text-on-surface-secondary mb-1">Content</label>
            <textarea
              value={values.text}
              onChange={(e) => updateValue('text', e.target.value)}
              placeholder="Enter your text here..."
              rows={4}
              className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
          </div>
        )}

        {type === 'email' && (
          <>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Email</label>
              <input
                type="email"
                value={values.email}
                onChange={(e) => updateValue('email', e.target.value)}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Subject</label>
              <input
                type="text"
                value={values.subject}
                onChange={(e) => updateValue('subject', e.target.value)}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Message</label>
              <textarea
                value={values.body}
                onChange={(e) => updateValue('body', e.target.value)}
                rows={3}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>
          </>
        )}

        {(type === 'phone' || type === 'sms' || type === 'whatsapp') && (
          <div>
            <label className="block text-sm font-medium text-on-surface-secondary mb-1">Phone Number</label>
            <input
              type="tel"
              value={values.phone}
              onChange={(e) => updateValue('phone', e.target.value)}
              placeholder="+1 234 567 890"
              className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
          </div>
        )}

        {(type === 'sms' || type === 'whatsapp') && (
          <div>
            <label className="block text-sm font-medium text-on-surface-secondary mb-1">Message</label>
            <textarea
              value={values.message}
              onChange={(e) => updateValue('message', e.target.value)}
              rows={3}
              className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
          </div>
        )}

        {type === 'wifi' && (
          <>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Network Name (SSID)</label>
              <input
                type="text"
                value={values.ssid}
                onChange={(e) => updateValue('ssid', e.target.value)}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Password</label>
              <input
                type="text"
                value={values.password}
                onChange={(e) => updateValue('password', e.target.value)}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-on-surface-secondary mb-1">Encryption</label>
              <select
                value={values.encryption}
                onChange={(e) => updateValue('encryption', e.target.value)}
                className="w-full p-3 bg-surface border border-border-color rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None</option>
              </select>
            </div>
             <div className="flex items-center">
                <input
                    type="checkbox"
                    id="wifi-hidden"
                    checked={values.hidden}
                    onChange={(e) => updateValue('hidden', e.target.checked)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <label htmlFor="wifi-hidden" className="ml-2 block text-sm text-on-surface">
                    Hidden Network
                </label>
            </div>
          </>
        )}

        {type === 'vcard' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <input placeholder="First Name" value={values.firstName} onChange={e => updateValue('firstName', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
                <input placeholder="Last Name" value={values.lastName} onChange={e => updateValue('lastName', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            </div>
            <input placeholder="Mobile" type="tel" value={values.mobile} onChange={e => updateValue('mobile', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Email" type="email" value={values.email} onChange={e => updateValue('email', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Website" type="url" value={values.website} onChange={e => updateValue('website', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Company" value={values.company} onChange={e => updateValue('company', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Job Title" value={values.job} onChange={e => updateValue('job', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Street" value={values.street} onChange={e => updateValue('street', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="City" value={values.city} onChange={e => updateValue('city', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
          </div>
        )}

        {type === 'event' && (
          <div className="space-y-3">
            <input placeholder="Event Title" value={values.eventTitle} onChange={e => updateValue('eventTitle', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <input placeholder="Location" value={values.eventLocation} onChange={e => updateValue('eventLocation', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs text-on-surface-secondary block mb-1">Start</label>
                    <input type="datetime-local" value={values.eventStart} onChange={e => updateValue('eventStart', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
                </div>
                <div>
                    <label className="text-xs text-on-surface-secondary block mb-1">End</label>
                    <input type="datetime-local" value={values.eventEnd} onChange={e => updateValue('eventEnd', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
                </div>
            </div>
            <textarea placeholder="Description" value={values.eventDescription} onChange={e => updateValue('eventDescription', e.target.value)} rows={3} className="p-3 bg-surface border border-border-color rounded-lg w-full" />
          </div>
        )}
      </div>
    </div>
  );
};
