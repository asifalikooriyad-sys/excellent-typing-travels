
import React, { useState } from 'react';
import Icon from './Icon';
import { CompanyDetails, AppSettings } from '../types';
import { DEFAULT_APP_SETTINGS, SERVICES, THEME_COLORS } from '../constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  companyDetails: CompanyDetails;
  onUpdateCompanyDetails: (details: CompanyDetails) => void;
}

const BG_STYLES = [
  { id: 'default', name: 'Cyber', icon: 'Layout' },
  { id: 'nebula', name: 'Nebula', icon: 'Sparkles' },
  { id: 'flow', name: 'Flow', icon: 'Activity' },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, 
  onClose, 
  settings, 
  onUpdateSettings,
  companyDetails,
  onUpdateCompanyDetails
}) => {
  const [newTickerMsg, setNewTickerMsg] = useState('');

  if (!isOpen) return null;

  const toggleSetting = (key: keyof AppSettings) => {
    // @ts-ignore
    onUpdateSettings({ ...settings, [key]: !settings[key] });
  };

  const handleSpeedChange = (multiplier: number) => {
    onUpdateSettings({ ...settings, speedMultiplier: multiplier });
  };

  const handleCompanyChange = (key: keyof CompanyDetails, value: string) => {
    onUpdateCompanyDetails({ ...companyDetails, [key]: value });
  };

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      onUpdateSettings(DEFAULT_APP_SETTINGS);
    }
  }

  // Ticker Message Handlers
  const handleAddTickerMsg = () => {
    if (newTickerMsg.trim()) {
      onUpdateSettings({ 
        ...settings, 
        tickerMessages: [...(settings.tickerMessages || []), newTickerMsg.trim()] 
      });
      setNewTickerMsg('');
    }
  };

  const handleRemoveTickerMsg = (index: number) => {
    const newMessages = [...(settings.tickerMessages || [])];
    newMessages.splice(index, 1);
    onUpdateSettings({ ...settings, tickerMessages: newMessages });
  };

  const handleImageUpload = (key: keyof CompanyDetails, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          handleCompanyChange(key, reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Toggle individual service visibility
  const toggleService = (serviceId: string) => {
    const currentEnabled = settings.enabledServices || [];
    let newEnabled;
    if (currentEnabled.includes(serviceId)) {
      newEnabled = currentEnabled.filter(id => id !== serviceId);
    } else {
      newEnabled = [...currentEnabled, serviceId];
    }
    onUpdateSettings({ ...settings, enabledServices: newEnabled });
  };

  const selectAllServices = () => {
    onUpdateSettings({ ...settings, enabledServices: SERVICES.map(s => s.id) });
  };

  const deselectAllServices = () => {
    onUpdateSettings({ ...settings, enabledServices: [] });
  };

  const renderInput = (label: string, key: keyof CompanyDetails) => (
    <div className="space-y-1">
      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{label}</label>
      <input 
        type="text"
        value={companyDetails[key] || ''}
        onChange={(e) => handleCompanyChange(key, e.target.value)}
        className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]/50 transition-all placeholder-white/20"
      />
    </div>
  );

  const renderUploadControl = (label: string, key: keyof CompanyDetails) => (
    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
          {companyDetails[key] ? (
            <img src={companyDetails[key]} alt="Preview" className="w-full h-full object-contain p-2" />
          ) : (
            <Icon name="Image" className="text-white/20" />
          )}
        </div>
        <div className="flex-1">
          <label className="cursor-pointer bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-2 mb-1 border border-white/10">
            <Icon name="Upload" size={14} />
            <span>Upload {label}</span>
            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(key, e)} className="hidden" />
          </label>
          <p className="text-[10px] text-white/30">PNG, JPG (Max 2MB)</p>
        </div>
        {companyDetails[key] && (
           <button 
            onClick={() => handleCompanyChange(key, '')} 
            className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
            title="Remove"
           >
             <Icon name="Trash" size={16} />
           </button>
        )}
     </div>
  );

  const renderSelect = (label: string, value: string, options: { label: string, value: string }[], onChange: (val: any) => void) => (
    <div className="space-y-1">
      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{label}</label>
      <div className="flex bg-black/20 rounded-lg p-1 border border-white/10">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex-1 text-xs py-1.5 rounded-md transition-all ${
              value === opt.value
                ? 'bg-[var(--primary)] text-black font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-lg glass-card rounded-3xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-300 border border-white/10 bg-[#0a0a0a]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/5 rounded-lg text-[var(--primary)] border border-white/10">
               <Icon name="Settings" size={20} />
            </div>
            <h2 className="font-bold text-xl text-white">System Config</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition-colors">
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
          
          {/* Manage Services */}
          <section>
            <div className="flex justify-between items-center mb-4">
               <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest">Manage Services</h3>
               <div className="flex gap-2">
                 <button onClick={selectAllServices} className="text-xs font-bold bg-[var(--primary)]/20 text-[var(--primary)] px-3 py-1.5 rounded-lg border border-[var(--primary)]/30 hover:bg-[var(--primary)]/30 transition-colors">Select All</button>
                 <button onClick={deselectAllServices} className="text-xs font-bold bg-white/5 text-slate-400 px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">Deselect All</button>
               </div>
            </div>
            
            <div className="grid grid-cols-1 gap-2 bg-white/5 p-4 rounded-2xl border border-white/5 max-h-80 overflow-y-auto custom-scrollbar">
              {SERVICES.map(service => (
                 <button
                   key={service.id}
                   onClick={() => toggleService(service.id)}
                   className={`flex items-center justify-between p-3 rounded-xl border transition-all text-left ${
                      (settings.enabledServices || []).includes(service.id)
                      ? 'bg-[var(--primary)]/10 border-[var(--primary)]/50 text-white shadow-[0_0_10px_rgba(var(--primary),0.1)]'
                      : 'bg-black/20 border-white/5 text-slate-500 hover:bg-white/5'
                   }`}
                 >
                   <div className="flex items-center gap-3">
                      <Icon name={service.icon} size={18} className={(settings.enabledServices || []).includes(service.id) ? 'text-[var(--primary)]' : 'text-slate-600'} />
                      <span className="text-sm font-medium">{service.titleEn}</span>
                   </div>
                   <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      (settings.enabledServices || []).includes(service.id) ? 'bg-[var(--primary)] border-[var(--primary)]' : 'border-slate-600'
                   }`}>
                      {(settings.enabledServices || []).includes(service.id) && <Icon name="CheckCircle" size={12} className="text-black" />}
                   </div>
                 </button>
              ))}
            </div>
          </section>

          {/* Slide Visibility Controls */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Slide Visibility</h3>
            <div className="grid grid-cols-2 gap-3">
               {[
                 { k: 'showSurpriseSlide', l: 'Golden Visa Slide' },
                 { k: 'showReviewsSlide', l: 'Reviews Slide' },
                 { k: 'showPartnersSlide', l: 'Partners Slide' },
                 { k: 'showInfoSlide', l: 'Info Slide' },
               ].map((item) => (
                 <button
                   key={item.k}
                   onClick={() => toggleSetting(item.k as keyof AppSettings)}
                   className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                     // @ts-ignore
                     settings[item.k] 
                     ? 'bg-[var(--primary)]/10 border-[var(--primary)]/50 text-white' 
                     : 'bg-white/5 border-white/5 text-white/40'
                   }`}
                 >
                   <span className="text-sm font-medium">{item.l}</span>
                   <div className={`w-3 h-3 rounded-full ${
                     // @ts-ignore
                     settings[item.k] ? 'bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]' : 'bg-white/10'}`} />
                 </button>
               ))}
            </div>
          </section>

          {/* Theme Color Selection */}
          <section>
             <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Appearance</h3>
             
             {/* Colors */}
             <div className="grid grid-cols-4 gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 mb-4">
                {THEME_COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => onUpdateSettings({ ...settings, themeColor: color.value })}
                    className={`aspect-square rounded-xl border-2 transition-all flex items-center justify-center relative group`}
                    style={{ 
                      borderColor: settings.themeColor === color.value ? 'white' : 'transparent',
                      backgroundColor: color.value 
                    }}
                    title={color.name}
                  >
                     {settings.themeColor === color.value && <Icon name="CheckCircle" className="text-white drop-shadow-md" size={20} />}
                  </button>
                ))}
             </div>

             {/* Auto Cycle Theme */}
             <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 mb-4">
               <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-200">Auto-Cycle Colors</span>
                  <button 
                    onClick={() => toggleSetting('autoThemeChange')}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                      settings.autoThemeChange ? 'bg-green-500 text-black' : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {settings.autoThemeChange ? 'ON' : 'OFF'}
                  </button>
               </div>
               
               {settings.autoThemeChange && (
                 <div className="space-y-1 mt-2">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Change Every</label>
                    <div className="grid grid-cols-3 gap-2">
                       {[
                         { l: '10s', v: 10 },
                         { l: '30s', v: 30 },
                         { l: '1m', v: 60 },
                         { l: '5m', v: 300 },
                         { l: '30m', v: 1800 },
                         { l: '1h', v: 3600 }
                       ].map(opt => (
                         <button
                           key={opt.v}
                           onClick={() => onUpdateSettings({...settings, themeChangeInterval: opt.v})}
                           className={`text-xs py-1.5 rounded-md border transition-all ${
                             settings.themeChangeInterval === opt.v
                             ? 'bg-[var(--primary)] text-black border-[var(--primary)] font-bold'
                             : 'bg-black/20 text-slate-400 border-white/10 hover:bg-white/10'
                           }`}
                         >
                           {opt.l}
                         </button>
                       ))}
                    </div>
                 </div>
               )}
             </div>

             {/* Background Style */}
             <div className="grid grid-cols-3 gap-3">
                {BG_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => onUpdateSettings({ ...settings, backgroundStyle: style.id as any })}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      settings.backgroundStyle === style.id 
                      ? 'bg-[var(--primary)]/10 border-[var(--primary)] text-white' 
                      : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
                    }`}
                  >
                    <Icon name={style.icon} size={20} className={settings.backgroundStyle === style.id ? 'text-[var(--primary)]' : ''} />
                    <span className="text-xs font-medium">{style.name}</span>
                  </button>
                ))}
             </div>
          </section>

          {/* Advanced Display Options */}
           <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Display & Localization</h3>
            <div className="grid gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
              {renderSelect('Font Family', settings.fontFamily || 'outfit', [
                { label: 'Outfit (Modern)', value: 'outfit' },
                { label: 'Inter (Clean)', value: 'inter' },
                { label: 'Cairo (Arabic)', value: 'cairo' }
              ], (val) => onUpdateSettings({...settings, fontFamily: val}))}

              {renderSelect('Transition Style', settings.transitionType || 'fade', [
                 { label: 'Fade', value: 'fade' },
                 { label: 'Slide', value: 'slide' },
                 { label: 'Zoom', value: 'zoom' }
              ], (val) => onUpdateSettings({...settings, transitionType: val}))}

              <div className="grid grid-cols-2 gap-4">
                {renderSelect('Language', settings.languageMode || 'bilingual', [
                  { label: 'Bilingual', value: 'bilingual' },
                  { label: 'English', value: 'english' },
                  { label: 'Arabic', value: 'arabic' }
                ], (val) => onUpdateSettings({...settings, languageMode: val}))}

                {renderSelect('Time Format', settings.timeFormat || '12h', [
                  { label: '12 Hour', value: '12h' },
                  { label: '24 Hour', value: '24h' }
                ], (val) => onUpdateSettings({...settings, timeFormat: val}))}
              </div>

              {renderSelect('Clock Language', settings.clockLocale || 'en-US', [
                  { label: 'English', value: 'en-US' },
                  { label: 'Arabic', value: 'ar-AE' }
                ], (val) => onUpdateSettings({...settings, clockLocale: val}))}

              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-medium text-slate-200">Auto-Toggle Clock</span>
                <button 
                  onClick={() => toggleSetting('autoToggleClock')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                    settings.autoToggleClock ? 'bg-green-500 text-black' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {settings.autoToggleClock ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </section>

          {/* NEWS TICKER MANAGEMENT */}
          <section>
             <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">News Ticker Messages</h3>
             <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
                <div className="flex gap-2">
                   <input 
                     type="text" 
                     value={newTickerMsg}
                     onChange={(e) => setNewTickerMsg(e.target.value)}
                     placeholder="Type new update message..."
                     className="flex-1 bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-[var(--primary)] focus:outline-none"
                   />
                   <button 
                     onClick={handleAddTickerMsg}
                     disabled={!newTickerMsg.trim()}
                     className="bg-[var(--primary)] text-black font-bold px-4 rounded-lg disabled:opacity-50"
                   >
                     Add
                   </button>
                </div>
                
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                   {settings.tickerMessages?.map((msg, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-black/20 p-2 rounded-lg border border-white/5">
                         <span className="text-xs text-slate-300 truncate mr-2">{msg}</span>
                         <button 
                           onClick={() => handleRemoveTickerMsg(idx)}
                           className="text-red-400 hover:text-red-300 p-1 hover:bg-white/5 rounded"
                         >
                           <Icon name="X" size={14} />
                         </button>
                      </div>
                   ))}
                   {(!settings.tickerMessages || settings.tickerMessages.length === 0) && (
                      <p className="text-xs text-center text-white/30 italic py-2">No messages added</p>
                   )}
                </div>
             </div>
          </section>

          {/* Branding Section */}
          <section className="space-y-4">
             <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest">Branding & Images</h3>
             {renderUploadControl('Logo', 'logo')}
             {renderUploadControl('WhatsApp QR', 'whatsappQr')}
             {renderUploadControl('Location QR', 'locationQr')}
          </section>

          {/* Company Details */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Shop Information</h3>
            <div className="grid gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
              {renderInput("Brand Name (EN)", "nameEn")}
              {renderInput("Brand Name (AR)", "nameAr")}
              <div className="grid grid-cols-2 gap-4">
                {renderInput("Mobile", "mobile")}
                {renderInput("Landline", "phone")}
              </div>
              {renderInput("Location Text", "location")}
            </div>
          </section>

          {/* Visibility Controls */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Interface</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: 'showTicker', l: 'News Ticker' },
                { k: 'showAssistantButton', l: 'AI Button' },
                { k: 'showAmbience', l: 'Glow Effects' }
              ].map((item) => (
                <button
                  key={item.k}
                  onClick={() => toggleSetting(item.k as keyof AppSettings)}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                    // @ts-ignore
                    settings[item.k] 
                    ? 'bg-[var(--primary)]/10 border-[var(--primary)]/50 text-white' 
                    : 'bg-white/5 border-white/5 text-white/40'
                  }`}
                >
                  <span className="text-sm font-medium">{item.l}</span>
                  <div className={`w-3 h-3 rounded-full ${
                    // @ts-ignore
                    settings[item.k] ? 'bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]' : 'bg-white/10'}`} />
                </button>
              ))}
            </div>
          </section>

          {/* Playback Controls */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Playback</h3>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-200">Auto-Rotation</span>
                <button 
                  onClick={() => toggleSetting('isAutoPlay')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                    settings.isAutoPlay ? 'bg-green-500 text-black' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {settings.isAutoPlay ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-200">Video Autoplay</span>
                <button 
                  onClick={() => toggleSetting('videoAutoPlay')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                    settings.videoAutoPlay ? 'bg-green-500 text-black' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {settings.videoAutoPlay ? 'ON' : 'OFF'}
                </button>
              </div>
              
              <div className="space-y-2">
                <span className="text-xs text-white/40">Slide Duration</span>
                <div className="flex gap-2">
                  {[0.5, 1, 2].map(speed => (
                    <button
                      key={speed}
                      onClick={() => handleSpeedChange(speed)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                        settings.speedMultiplier === speed
                          ? 'bg-white text-black border-white'
                          : 'bg-transparent text-white/40 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {speed === 0.5 ? 'FAST' : speed === 1 ? 'NORMAL' : 'SLOW'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

           {/* DANGER ZONE */}
           <section className="pt-4 border-t border-white/5">
              <button 
                onClick={handleResetSettings}
                className="w-full py-3 rounded-xl bg-red-500/10 text-red-500 border border-red-500/30 font-bold hover:bg-red-500/20 transition-all text-sm"
              >
                Reset All Settings
              </button>
           </section>

        </div>
      </div>
    </div>
  );
};

export default SettingsModal;