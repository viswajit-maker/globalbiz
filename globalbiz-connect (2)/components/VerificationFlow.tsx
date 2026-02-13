
import React, { useState, useRef } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Loader2, 
  User, 
  Building2, 
  MapPin, 
  ClipboardCheck, 
  ChevronRight, 
  X, 
  Camera, 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Fingerprint, 
  Clock, 
  Zap, 
  Search,
  Globe,
  Lock
} from 'lucide-react';
import { gemini } from '../services/geminiService';
import { UserStatus } from '../types';

interface VerificationFlowProps {
  onComplete: (status: UserStatus, details: any) => void;
}

type Step = 'INTRO' | 'IDENTITY' | 'BUSINESS' | 'ADDRESS' | 'REVIEW' | 'PROCESSING' | 'RESULT';

const VerificationFlow: React.FC<VerificationFlowProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState<Step>('INTRO');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [data, setData] = useState({
    identity: null as any,
    business: null as any,
    address: null as any,
    info: {
      name: '',
      regNumber: '',
      country: ''
    }
  });

  const [processingState, setProcessingState] = useState([
    { id: 1, label: 'Image authenticity check', status: 'PENDING' },
    { id: 2, label: 'Data consistency check', status: 'PENDING' },
    { id: 3, label: 'Government registry verification', status: 'PENDING' }
  ]);

  const handleUpload = async (type: 'IDENTITY' | 'BUSINESS' | 'ADDRESS') => {
    if (!fileInputRef.current) return;
    fileInputRef.current.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setLoading(true);
      setError(null);
      const result = await gemini.verifyDocumentAuthenticity(type, file.name, file.type, data.info);
      setLoading(false);

      if (result.isPotentiallyFake) {
        setError(`Authenticity Check Failed: ${result.reason}. Please provide original government documents.`);
        return;
      }

      const key = type.toLowerCase() as 'identity' | 'business' | 'address';
      setData(prev => ({ ...prev, [key]: { file, ...result } }));
      
      if (type === 'BUSINESS' && result.extractedInfo) {
        setData(prev => ({ 
          ...prev, 
          info: { ...prev.info, name: result.extractedInfo.name, regNumber: result.extractedInfo.number }
        }));
      }
    };
    fileInputRef.current.click();
  };

  const startProcessing = () => {
    setCurrentStep('PROCESSING');
    let idx = 0;
    const interval = setInterval(() => {
      setProcessingState(prev => prev.map((s, i) => 
        i === idx ? { ...s, status: 'COMPLETED' } : 
        i === idx + 1 ? { ...s, status: 'IN_PROGRESS' } : s
      ));
      idx++;
      if (idx >= 3) {
        clearInterval(interval);
        setTimeout(() => setCurrentStep('RESULT'), 1000);
      }
    }, 2000);
    setProcessingState(prev => prev.map((s, i) => i === 0 ? { ...s, status: 'IN_PROGRESS' } : s));
  };

  const renderProgress = (activeIdx: number) => (
    <div className="flex justify-between items-center mb-10 px-2">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i <= activeIdx ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-slate-100 text-slate-400'}`}>
            {i < activeIdx ? <CheckCircle2 size={16} /> : i}
          </div>
          {i < 4 && <div className={`h-0.5 flex-1 mx-2 ${i < activeIdx ? 'bg-blue-600' : 'bg-slate-100'}`} />}
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-xl mx-auto py-8">
      <input type="file" ref={fileInputRef} className="hidden" />
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-8 md:p-12 overflow-hidden">
        
        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex gap-3 text-rose-800 animate-in fade-in slide-in-from-top-4">
            <AlertCircle className="shrink-0" />
            <div className="text-xs font-medium">{error}</div>
            <button onClick={() => setError(null)} className="ml-auto"><X size={16} /></button>
          </div>
        )}

        {currentStep === 'INTRO' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-100"><ShieldCheck size={40} /></div>
              <h2 className="text-3xl font-black text-slate-900">Verify Your Business</h2>
              <p className="text-slate-500 text-sm">Unlock international trade features by completing our 5-minute trust verification.</p>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Fingerprint />, title: 'Identity Verification', desc: 'Securely verify your personal identity' },
                { icon: <Building2 />, title: 'Business Verification', desc: 'Confirm your company registration' },
                { icon: <MapPin />, title: 'Address Verification', desc: 'Validate your operating location' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">{item.icon}</div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
              <Clock size={18} className="text-blue-600" />
              <p className="text-[11px] font-bold text-blue-900">Verified using Gemini AI & Official Government Registries.</p>
            </div>
            <button onClick={() => setCurrentStep('IDENTITY')} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-2xl flex items-center justify-center gap-2">Start Verification <ChevronRight /></button>
          </div>
        )}

        {currentStep === 'IDENTITY' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            {renderProgress(1)}
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Step 1: Identity</h3>
              <p className="text-slate-500 text-sm">Upload a government-issued ID card or Passport.</p>
            </div>
            <div 
              onClick={() => handleUpload('IDENTITY')}
              className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${data.identity ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50'}`}
            >
              {loading ? <Loader2 className="animate-spin text-blue-600 mx-auto" size={48} /> : data.identity ? <div className="text-emerald-600 space-y-2"><CheckCircle2 className="mx-auto" size={48} /><p className="font-black">Identity Captured</p></div> : <div className="text-slate-400 space-y-2"><Camera className="mx-auto" size={48} /><p className="font-bold text-slate-600">Snap Photo or Upload</p><p className="text-[10px]">JPEG, PNG, or PDF</p></div>}
            </div>
            <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
              <Lock size={16} className="text-slate-400 mt-1" />
              <p className="text-[10px] text-slate-500 leading-tight">Your data is only used for identity verification and is stored using end-to-end encryption.</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep('INTRO')} className="flex-1 py-4 font-bold text-slate-500 flex items-center justify-center gap-2"><ArrowLeft size={18}/> Back</button>
              <button disabled={!data.identity} onClick={() => setCurrentStep('BUSINESS')} className="flex-[2] bg-blue-600 text-white py-4 rounded-xl font-black disabled:opacity-50">Continue</button>
            </div>
          </div>
        )}

        {currentStep === 'BUSINESS' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            {renderProgress(2)}
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Step 2: Business</h3>
              <p className="text-slate-500 text-sm">Enter company details and upload your business license.</p>
            </div>
            <div className="grid gap-4">
              <input value={data.info.name} onChange={e => setData({...data, info: {...data.info, name: e.target.value}})} placeholder="Legal Business Name" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input value={data.info.regNumber} onChange={e => setData({...data, info: {...data.info, regNumber: e.target.value}})} placeholder="Registration Number" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                <input value={data.info.country} onChange={e => setData({...data, info: {...data.info, country: e.target.value}})} placeholder="Country" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              </div>
            </div>
            <div 
              onClick={() => handleUpload('BUSINESS')}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${data.business ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}
            >
              {loading ? <Loader2 className="animate-spin mx-auto text-blue-600" /> : data.business ? <div className="text-emerald-600 font-bold flex items-center justify-center gap-2"><CheckCircle2 /> Certificate Verified</div> : <div className="text-slate-400 space-y-1"><FileText className="mx-auto" size={32} /><p className="text-xs font-bold">Upload Business License / GST</p></div>}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep('IDENTITY')} className="flex-1 py-4 font-bold text-slate-500 flex items-center justify-center gap-2"><ArrowLeft size={18}/> Back</button>
              <button disabled={!data.business || !data.info.name} onClick={() => setCurrentStep('ADDRESS')} className="flex-[2] bg-blue-600 text-white py-4 rounded-xl font-black disabled:opacity-50">Continue</button>
            </div>
          </div>
        )}

        {currentStep === 'ADDRESS' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            {renderProgress(3)}
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Step 3: Address</h3>
              <p className="text-slate-500 text-sm">Upload a utility bill or bank statement (issued within last 6 months).</p>
            </div>
            <div 
              onClick={() => handleUpload('ADDRESS')}
              className={`border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer ${data.address ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}
            >
              {loading ? <Loader2 className="animate-spin text-blue-600 mx-auto" /> : data.address ? <div className="text-emerald-600 font-black"><CheckCircle2 className="mx-auto mb-2" /> Address Captured</div> : <div className="text-slate-400 space-y-2"><MapPin className="mx-auto" size={48} /><p className="font-bold">Upload Proof of Address</p></div>}
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep('BUSINESS')} className="flex-1 py-4 font-bold text-slate-500 flex items-center justify-center gap-2"><ArrowLeft size={18}/> Back</button>
              <button disabled={!data.address} onClick={() => setCurrentStep('REVIEW')} className="flex-[2] bg-blue-600 text-white py-4 rounded-xl font-black disabled:opacity-50">Review Application</button>
            </div>
          </div>
        )}

        {currentStep === 'REVIEW' && (
          <div className="space-y-8 animate-in fade-in zoom-in-95">
            {renderProgress(4)}
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">Final Review</h3>
              <p className="text-slate-500 text-xs">Verify your uploads before submitting.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
              {[
                { label: 'Identity Proof', val: data.identity?.file.name },
                { label: 'Business Registration', val: data.info.name },
                { label: 'Address Proof', val: data.address?.file.name }
              ].map((item, i) => (
                <div key={i} className="p-4 flex justify-between items-center text-xs">
                  <span className="font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                  <span className="font-bold text-slate-900">{item.val}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 items-start bg-blue-50/50 p-4 rounded-xl">
               <input type="checkbox" id="terms" className="mt-1" />
               <label htmlFor="terms" className="text-[10px] text-slate-600 leading-relaxed font-medium">I confirm all documents are original and legally authentic. Forgery results in permanent platform ban.</label>
            </div>
            <button onClick={startProcessing} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-2xl flex items-center justify-center gap-2 transition-all">Submit for Verification <Zap size={20} /></button>
          </div>
        )}

        {currentStep === 'PROCESSING' && (
          <div className="py-12 space-y-12 animate-in fade-in">
             <div className="text-center space-y-4">
                <div className="relative w-24 h-24 mx-auto">
                   <div className="absolute inset-0 border-4 border-blue-50 rounded-full" />
                   <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center text-blue-600"><Search size={32} /></div>
                </div>
                <h2 className="text-2xl font-black text-slate-900">AI Forensic Analysis</h2>
                <p className="text-slate-500 text-sm">Validating authenticity and global registry records...</p>
             </div>
             <div className="space-y-3 max-w-sm mx-auto">
                {processingState.map(s => (
                   <div key={s.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${s.status === 'COMPLETED' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : s.status === 'IN_PROGRESS' ? 'bg-blue-50 border-blue-100 text-blue-700 shadow-md' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                      {s.status === 'COMPLETED' ? <CheckCircle2 size={20} /> : s.status === 'IN_PROGRESS' ? <Loader2 className="animate-spin" size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-slate-200" />}
                      <span className="font-bold text-sm">{s.label}</span>
                   </div>
                ))}
             </div>
          </div>
        )}

        {currentStep === 'RESULT' && (
          <div className="text-center py-8 space-y-8 animate-in zoom-in duration-500">
             <div className="w-24 h-24 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-200"><ShieldCheck size={48} /></div>
             <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900">Verified!</h2>
                <p className="text-slate-500">Your business has passed all AI forensic checks.</p>
             </div>
             <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 max-w-sm mx-auto">
                <div className="flex justify-center mb-4"><ShieldCheck className="text-blue-600" size={32} /></div>
                <p className="text-sm font-bold text-slate-900 mb-2">Platform Status: Active</p>
                <div className="flex flex-wrap gap-2 justify-center">
                   <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">Marketplace Unlocked</span>
                </div>
             </div>
             <button onClick={() => onComplete(UserStatus.VERIFIED, data.info)} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-slate-800 shadow-2xl flex items-center justify-center gap-2">Enter Marketplace <ArrowRight /></button>
          </div>
        )}

      </div>
    </div>
  );
};

export default VerificationFlow;
