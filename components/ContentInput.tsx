
import React, { useState, useEffect } from 'react';
import { 
  LinkIcon, TextIcon, MailIcon, PhoneIcon, SmsIcon, 
  WhatsAppIcon, WifiIcon, VCardIcon, EventIcon, SocialIcon,
  InstagramIcon, TelegramIcon, MapIcon, WazeIcon, AppleIcon
} from './icons/TypeIcons';

interface ContentInputProps {
  onChange: (data: string) => void;
}

type ContentType = 'vcard' | 'location' | 'intro' | 'social' | 'url' | 'whatsapp' | 'wifi' | 'email' | 'text' | 'event';

export const ContentInput: React.FC<ContentInputProps> = ({ onChange }) => {
  const [type, setType] = useState<ContentType>('vcard');
  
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
    // V-Card Advanced Fields
    firstName: '',
    lastName: '',
    mobile: '',
    phoneWork: '',
    emailWork: '',
    company: '',
    department: '',
    job: '',
    street: '',
    city: '',
    zip: '',
    country: '',
    website: '',
    photoUrl: '',
    note: '',
    // Advanced Location
    mapType: 'google' as 'google' | 'apple' | 'waze',
    lat: '',
    lng: '',
    address: '',
    // Direct Intro
    introName: '',
    introReason: '',
    introPlatform: 'whatsapp' as 'whatsapp' | 'sms',
    // Event
    eventTitle: '',
    eventLocation: '',
    eventDescription: '',
    eventStart: '',
    eventEnd: '',
    // Social
    insta: '',
    telegram: '',
    linkedin: '',
  });

  const updateValue = (key: string, value: string | boolean) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    let qrData = '';

    switch (type) {
      case 'vcard':
        // Professional V-Card 3.0 Format for Mobile Compatibility
        const vcardParts = [
          'BEGIN:VCARD',
          'VERSION:3.0',
          `N:${values.lastName};${values.firstName};;;`,
          `FN:${values.firstName} ${values.lastName}`,
          values.company ? `ORG:${values.company}${values.department ? ';' + values.department : ''}` : '',
          values.job ? `TITLE:${values.job}` : '',
          values.mobile ? `TEL;TYPE=CELL,VOICE:${values.mobile}` : '',
          values.phoneWork ? `TEL;TYPE=WORK,VOICE:${values.phoneWork}` : '',
          values.emailWork ? `EMAIL;TYPE=INTERNET,WORK:${values.emailWork}` : '',
          values.email && values.email !== values.emailWork ? `EMAIL;TYPE=INTERNET,HOME:${values.email}` : '',
          values.website ? `URL:${values.website}` : '',
          (values.street || values.city || values.zip || values.country) 
            ? `ADR;TYPE=WORK,PREF:;;${values.street};${values.city};;${values.zip};${values.country}` 
            : '',
          values.photoUrl ? `PHOTO;VALUE=URI:${values.photoUrl}` : '',
          values.note ? `NOTE:${values.note}` : '',
          'END:VCARD'
        ].filter(part => part !== '');
        qrData = vcardParts.join('\n');
        break;

      case 'location':
        if (values.mapType === 'google') {
          qrData = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(values.address || `${values.lat},${values.lng}`)}`;
        } else if (values.mapType === 'apple') {
          qrData = `http://maps.apple.com/?q=${encodeURIComponent(values.address || `${values.lat},${values.lng}`)}`;
        } else {
          qrData = `https://waze.com/ul?q=${encodeURIComponent(values.address)}&ll=${values.lat},${values.lng}&navigate=yes`;
        }
        break;

      case 'intro':
        const introText = `Hi, I'm ${values.introName}. I'm reaching out regarding ${values.introReason}.`;
        if (values.introPlatform === 'whatsapp') {
          qrData = `https://wa.me/${values.phone.replace(/\+/g, '')}?text=${encodeURIComponent(introText)}`;
        } else {
          qrData = `sms:${values.phone}?body=${encodeURIComponent(introText)}`;
        }
        break;

      case 'social':
        const links = [];
        if (values.insta) links.push(`Instagram: @${values.insta.replace('@', '')}`);
        if (values.telegram) links.push(`Telegram: t.me/${values.telegram.replace('@', '')}`);
        if (values.linkedin) links.push(`LinkedIn: linkedin.com/in/${values.linkedin}`);
        qrData = links.length > 0 ? `Digital Profiles:\n${links.join('\n')}` : 'Contact links';
        break;

      case 'url': qrData = values.url; break;
      case 'whatsapp': qrData = `https://wa.me/${values.phone.replace(/\+/g, '')}?text=${encodeURIComponent(values.message)}`; break;
      case 'wifi': qrData = `WIFI:T:${values.encryption};S:${values.ssid};P:${values.password};H:${values.hidden};`; break;
      case 'email': qrData = `mailto:${values.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.body)}`; break;
      case 'text': qrData = values.text; break;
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
      <Icon className="w-5 h-5 mb-1.5" />
      <span className="text-[10px] font-bold uppercase tracking-tight">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-2">
        {renderTypeButton('vcard', 'Business', VCardIcon)}
        {renderTypeButton('location', 'Maps', MapIcon)}
        {renderTypeButton('intro', 'Intro', TextIcon)}
        {renderTypeButton('social', 'Social', SocialIcon)}
        {renderTypeButton('url', 'Link', LinkIcon)}
        {renderTypeButton('whatsapp', 'WA', WhatsAppIcon)}
        {renderTypeButton('wifi', 'Wi-Fi', WifiIcon)}
        {renderTypeButton('email', 'Email', MailIcon)}
      </div>

      <div className="bg-brand-bg/50 rounded-2xl border border-border-color p-5 space-y-4">
        {type === 'vcard' && (
          <div className="space-y-4">
             <div className="flex items-center justify-between text-primary border-b border-primary/10 pb-2">
                <div className="flex items-center space-x-2">
                    <VCardIcon className="w-5 h-5" />
                    <h4 className="text-sm font-bold uppercase">Business Card (V-Card)</h4>
                </div>
                <span className="text-[10px] bg-primary/10 px-2 py-0.5 rounded-full font-bold">MOBILE READY</span>
            </div>

            {/* Personal Section */}
            <div className="space-y-2">
                <p className="text-[10px] font-bold text-on-surface-secondary uppercase">Personal Info</p>
                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="First Name" value={values.firstName} onChange={e => updateValue('firstName', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="Last Name" value={values.lastName} onChange={e => updateValue('lastName', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Mobile Phone" type="tel" value={values.mobile} onChange={e => updateValue('mobile', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="Personal Email" type="email" value={values.email} onChange={e => updateValue('email', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                </div>
            </div>

            {/* Work Section */}
            <div className="space-y-2">
                <p className="text-[10px] font-bold text-on-surface-secondary uppercase">Professional Info</p>
                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Company" value={values.company} onChange={e => updateValue('company', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="Department" value={values.department} onChange={e => updateValue('department', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Job Title" value={values.job} onChange={e => updateValue('job', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="Work Phone" type="tel" value={values.phoneWork} onChange={e => updateValue('phoneWork', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                </div>
                <input placeholder="Work Email" type="email" value={values.emailWork} onChange={e => updateValue('emailWork', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                <input placeholder="Website / Portfolio" type="url" value={values.website} onChange={e => updateValue('website', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            </div>

            {/* Address Section */}
            <div className="space-y-2">
                <p className="text-[10px] font-bold text-on-surface-secondary uppercase">Address & Extras</p>
                <input placeholder="Street / Building" value={values.street} onChange={e => updateValue('street', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                <div className="grid grid-cols-3 gap-2">
                    <input placeholder="City" value={values.city} onChange={e => updateValue('city', e.target.value)} className="col-span-1 p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="ZIP" value={values.zip} onChange={e => updateValue('zip', e.target.value)} className="col-span-1 p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                    <input placeholder="Country" value={values.country} onChange={e => updateValue('country', e.target.value)} className="col-span-1 p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                </div>
                <input placeholder="Photo URL (e.g. your logo or avatar)" value={values.photoUrl} onChange={e => updateValue('photoUrl', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                <textarea placeholder="Bio / Note (e.g. Specialist in Finance)" value={values.note} onChange={e => updateValue('note', e.target.value)} rows={2} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            </div>
          </div>
        )}

        {type === 'location' && (
          <div className="space-y-4">
            <div className="flex bg-surface rounded-xl p-1 border border-border-color">
                <button onClick={() => updateValue('mapType', 'google')} className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition ${values.mapType === 'google' ? 'bg-primary/10 text-primary' : 'text-on-surface-secondary'}`}>
                    <MapIcon className="w-4 h-4" /> <span>Google</span>
                </button>
                <button onClick={() => updateValue('mapType', 'apple')} className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition ${values.mapType === 'apple' ? 'bg-primary/10 text-primary' : 'text-on-surface-secondary'}`}>
                    <AppleIcon className="w-4 h-4" /> <span>Apple</span>
                </button>
                <button onClick={() => updateValue('mapType', 'waze')} className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-bold transition ${values.mapType === 'waze' ? 'bg-primary/10 text-primary' : 'text-on-surface-secondary'}`}>
                    <WazeIcon className="w-4 h-4" /> <span>Waze</span>
                </button>
            </div>
            <input placeholder="Exact Address or Search Query" value={values.address} onChange={e => updateValue('address', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <div className="grid grid-cols-2 gap-3">
                <input placeholder="Latitude" value={values.lat} onChange={e => updateValue('lat', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
                <input placeholder="Longitude" value={values.lng} onChange={e => updateValue('lng', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            </div>
            <p className="text-[10px] text-on-surface-secondary text-center">Scan to open navigation directly in your chosen app.</p>
          </div>
        )}

        {type === 'intro' && (
          <div className="space-y-3">
            <div className="flex bg-surface rounded-xl p-1 border border-border-color mb-2">
                <button onClick={() => updateValue('introPlatform', 'whatsapp')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${values.introPlatform === 'whatsapp' ? 'bg-secondary/20 text-secondary-variant' : 'text-on-surface-secondary'}`}>WhatsApp</button>
                <button onClick={() => updateValue('introPlatform', 'sms')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${values.introPlatform === 'sms' ? 'bg-primary/10 text-primary' : 'text-on-surface-secondary'}`}>SMS</button>
            </div>
            <input placeholder="Target Phone Number" value={values.phone} onChange={e => updateValue('phone', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <input placeholder="Your Name" value={values.introName} onChange={e => updateValue('introName', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <textarea placeholder="Purpose (e.g. Tax Inquiry)" value={values.introReason} onChange={e => updateValue('introReason', e.target.value)} rows={3} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
                <p className="text-[10px] text-primary font-bold uppercase mb-1">Message Preview:</p>
                <p className="text-xs text-on-surface-secondary italic leading-relaxed">"Hi, I'm {values.introName || '[Name]'}. I'm reaching out regarding {values.introReason || '[Reason]'}."</p>
            </div>
          </div>
        )}

        {/* Keeping other essential types in background */}
        {type === 'url' && (
          <input type="url" value={values.url} onChange={(e) => updateValue('url', e.target.value)} placeholder="https://example.com" className="w-full p-3 bg-surface border border-border-color rounded-lg text-sm" />
        )}
        
        {type === 'social' && (
          <div className="space-y-2">
            <input placeholder="Instagram Username" value={values.insta} onChange={e => updateValue('insta', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <input placeholder="Telegram Username" value={values.telegram} onChange={e => updateValue('telegram', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
            <input placeholder="LinkedIn ID" value={values.linkedin} onChange={e => updateValue('linkedin', e.target.value)} className="p-3 bg-surface border border-border-color rounded-lg text-sm w-full" />
          </div>
        )}
      </div>
    </div>
  );
};
