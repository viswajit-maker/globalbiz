import React, { useState, useRef, useEffect } from 'react';
import { 
  ShieldCheck, 
  ShoppingBag, 
  Users, 
  User as UserIcon,
  MessageSquare, 
  Settings, 
  BarChart3, 
  Search, 
  Menu, 
  Bell, 
  LogOut, 
  Sparkles, 
  ChevronRight, 
  TrendingUp, 
  Globe, 
  ArrowRight, 
  Lock, 
  MapPin,
  PlusCircle, 
  X, 
  Upload, 
  Send, 
  Paperclip, 
  MoreVertical,
  ChevronLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  FileText,
  Filter,
  Eye,
  EyeOff,
  Trash2,
  Lock as LockIcon,
  Languages,
  ToggleLeft as ToggleOff,
  ToggleRight as ToggleOn,
  Info,
  Smile,
  Mic,
  Camera,
  Award,
  Leaf,
  FileCheck,
  Briefcase,
  Layers,
  BarChart,
  ArrowUpRight,
  Clock,
  Zap,
  Box,
  CreditCard,
  Truck,
  RotateCcw,
  Pause,
  Play,
  Square,
  Loader2,
  BookOpen,
  PlayCircle,
  ExternalLink,
  Info as InfoIcon,
  PlaySquare,
  RefreshCcw,
  Youtube,
  History,
  Bookmark,
  CheckCircle2,
  MoreHorizontal,
  Activity,
  ThumbsUp,
  Scale
} from 'lucide-react';
import { BusinessUser, UserStatus, Listing, BusinessCategory, Message, Dispute, PendingVerification } from './types';
import { VerifiedBadge, GreenBadge, PremiumBadge } from './constants';
import Marketplace from './components/Marketplace';
import VerificationFlow from './components/VerificationFlow';
import { gemini } from './services/geminiService';

const AVAILABLE_LANGUAGES = [
  'English', 'Hindi', 'Spanish', 'French', 'Arabic', 'Bengali', 'Portuguese', 'Russian', 'Japanese', 'German', 
  'Javanese', 'Korean', 'Vietnamese', 'Telugu', 'Marathi', 'Tamil', 'Turkish', 'Urdu', 'Italian', 'Thai', 
  'Gujarati', 'Jin Chinese', 'Min Nan Chinese', 'Persian', 'Polish', 'Pashto', 'Kannada', 'Xiang Chinese', 
  'Malayalam', 'Sundanese', 'Hausa', 'Odia', 'Burmese', 'Hakka Chinese', 'Ukrainian', 'Bhojpuri', 'Tagalog', 
  'Yoruba', 'Maithili', 'Uzbek', 'Sindhi', 'Amharic', 'Fula', 'Romanian', 'Oromo', 'Igbo', 'Azerbaijani', 
  'Awadhi', 'Gan Chinese', 'Cebuano', 'Dutch', 'Kurdish', 'Serbo-Croatian', 'Malagasy', 'Saraiki', 'Nepali', 
  'Sinhalese', 'Chittagonian', 'Zhuang', 'Khmer', 'Turkmen', 'Assamese', 'Madurese', 'Somali', 'Marwari', 
  'Magahi', 'Haryanvi', 'Hungarian', 'Chhattisgarhi', 'Greek', 'Chewa', 'Deccan', 'Akan', 'Kazakh', 'Min Bei Chinese', 
  'Sylheti', 'Zulu', 'Czech', 'Kinyarwanda', 'Dhundhari', 'Haitian Creole', 'Eastern Min Chinese', 'Ilocano', 
  'Quechua', 'Kirundi', 'Swedish', 'Hmong', 'Shona', 'Uyghur', 'Hiligaynon', 'Mossi', 'Xhosa', 'Belarusian', 
  'Balochi', 'Konkani', 'Bulgarian'
].sort();

const COUNTRIES = [
  "India", "United States", "China", "United Kingdom", "Germany", "United Arab Emirates", 
  "Singapore", "Japan", "Australia", "Canada", "France", "Brazil", "Vietnam", "Thailand"
];

interface LearningVideo {
  id: string;
  title: string;
  description: string;
  category: 'Entrepreneurship' | 'Growth' | 'Exports' | 'Packaging' | 'Sustainability';
  thumbnail: string;
  sourceName: string;
  videoUrl: string;
  embedUrl?: string;
  duration: string;
}

const MOCK_VIDEOS: LearningVideo[] = [
  { id: 'v1', title: 'Obtaining Import Export Code (IEC)', description: 'Technical guide for Indian MSMEs on mandatory documentation for DGFT portal registration.', category: 'Exports', thumbnail: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800', sourceName: 'YouTube', videoUrl: 'https://www.youtube.com/watch?v=2qYm8N0C69Y', embedUrl: 'https://www.youtube.com/embed/2qYm8N0C69Y', duration: '12:45' },
  { id: 'v2', title: 'Circular Economy Strategies', description: 'Implementing return-logistics and waste reduction for modern B2B manufacturing.', category: 'Sustainability', thumbnail: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800', sourceName: 'YouTube', videoUrl: 'https://www.youtube.com/watch?v=X6Gv6K0kE7I', embedUrl: 'https://www.youtube.com/embed/X6Gv6K0kE7I', duration: '08:20' },
  { id: 'v4', title: 'MSME Export Incentives & Schemes', description: 'Government resources outlining production-linked incentives and credit guarantee schemes.', category: 'Growth', thumbnail: 'https://images.unsplash.com/photo-1454165833762-01d0e5138f32?auto=format&fit=crop&q=80&w=800', sourceName: 'Govt Portal', videoUrl: 'https://msme.gov.in/all-schemes', duration: 'Link Only' },
  { id: 'v3', title: 'Global Shipping Packaging Standards', description: 'Analysis of ISO standards for cargo to minimize damage and customs friction.', category: 'Packaging', thumbnail: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800', sourceName: 'YouTube', videoUrl: 'https://www.youtube.com/watch?v=G3E_1w8m90I', embedUrl: 'https://www.youtube.com/embed/G3E_1w8m90I', duration: '15:10' }
];

const MOCK_LISTINGS: Listing[] = [
  {
    id: 'l1',
    type: 'PRODUCT',
    ownerId: 'u2',
    title: 'Eco-Friendly Jute Bags (Customizable)',
    description: '100% biodegradable premium jute bags for retail and gifting. Global export ready with ISO certification.',
    category: BusinessCategory.TEXTILES,
    priceRange: '$2.50 - $4.00',
    moq: '500 Units',
    leadTime: '15 Days',
    images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'],
    sustainabilityScore: 95,
    location: 'Kolkata, India',
    exportAvailability: true,
  },
  {
    id: 'l2',
    type: 'PRODUCT',
    ownerId: 'u3',
    title: 'Organic Turmeric Finger (Curcumin 5%+)',
    description: 'A-grade organic turmeric fingers sourced directly from farmers in Erode, Tamil Nadu. Pesticide-free.',
    category: BusinessCategory.AGRITECH,
    priceRange: '$1.20 - $1.80/kg',
    moq: '1000 kg',
    leadTime: '7 Days',
    images: ['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800'],
    sustainabilityScore: 88,
    location: 'Erode, India',
    exportAvailability: true,
  }
];

const PIPELINE_STAGES = [
  { id: 'INQUIRY', label: 'Inquiry Received', icon: <MessageSquare size={16} /> },
  { id: 'NEGOTIATION', label: 'Negotiation', icon: <TrendingUp size={16} /> },
  { id: 'CONFIRMED', label: 'Deal Confirmed', icon: <FileCheck size={16} /> },
  { id: 'PAYMENT', label: 'Payment Pending', icon: <CreditCard size={16} /> },
  { id: 'SHIPPED', label: 'Shipped', icon: <Truck size={16} /> },
  { id: 'COMPLETED', label: 'Completed', icon: <CheckCircle size={16} /> },
  { id: 'DISPUTED', label: 'Disputed', icon: <AlertTriangle size={16} /> }
];

interface Deal {
  id: string;
  buyer: { name: string; country: string };
  productName: string;
  value: string;
  stage: string;
  lastUpdated: string;
}

const MOCK_DEALS: Deal[] = [
  { id: 'd1', buyer: { name: 'EcoRetail Ltd', country: 'Germany' }, productName: 'Eco Jute Bags', value: '$12,400', stage: 'NEGOTIATION', lastUpdated: '2h ago' },
  { id: 'd2', buyer: { name: 'Organic Foods Inc', country: 'USA' }, productName: 'Organic Turmeric', value: '$8,500', stage: 'SHIPPED', lastUpdated: '1d ago' },
  { id: 'd3', buyer: { name: 'Global Sourcing', country: 'UAE' }, productName: 'Handmade Silk Scarves', value: '$3,200', stage: 'INQUIRY', lastUpdated: 'Just now' },
  { id: 'd4', buyer: { name: 'FairTrade Co', country: 'UK' }, productName: 'Recycled Paper Packaging', value: '$1,800', stage: 'PAYMENT', lastUpdated: '5h ago' }
];

const MOCK_MATCHES = [
  { id: 'm1', name: 'James Wilson', company: 'Wilson Fabrics USA', reason: 'Searching for sustainable silk suppliers with MOQ < 500', match: 98, country: 'USA' },
  { id: 'm2', name: 'Elena Rossi', company: 'Rossi Import House', reason: 'High demand for A-grade organic spices in European market', match: 92, country: 'Italy' },
  { id: 'm3', name: 'Ahmed Khalid', company: 'Oasis Logistics', reason: 'Looking for India-based jute packaging manufacturers', match: 89, country: 'UAE' }
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showSignin, setShowSignin] = useState(false);
  const [user, setUser] = useState<BusinessUser | null>(null);
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'MARKETPLACE' | 'MESSAGES' | 'ANALYTICS' | 'VERIFICATION' | 'LEARNING'>('DASHBOARD');
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [showAddListing, setShowAddListing] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [fullName, setFullName] = useState('');

  const [newListingImage, setNewListingImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedChatListing, setSelectedChatListing] = useState<Listing | null>(null);
  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>({});
  const [currentMessage, setCurrentMessage] = useState('');
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [translatingIds, setTranslatingIds] = useState<Set<string>>(new Set());
  const [showOriginalMap, setShowOriginalMap] = useState<Record<string, boolean>>({});

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const [learningFilter, setLearningFilter] = useState<string>('All');
  const [selectedVideo, setSelectedVideo] = useState<LearningVideo | null>(null);
  const [videoLoading, setVideoLoading] = useState<boolean>(true);

  // --- LOCAL BUSINESS INSIGHTS STATE ---
  const enableReputationInsights = true;
  const docUploadRef = useRef<HTMLInputElement>(null);
  const [complianceDocs, setComplianceDocs] = useState([
    { name: 'Business License (GST/Tax)', type: 'PDF', status: 'Approved', date: 'Oct 24, 2024', statusColor: 'bg-emerald-100 text-emerald-700' },
    { name: 'Identity (Passport/ID)', type: 'JPG', status: 'Approved', date: 'Oct 24, 2024', statusColor: 'bg-emerald-100 text-emerald-700' },
    { name: 'Utility Bill (Address Proof)', type: 'PDF', status: 'Pending', date: 'Just now', statusColor: 'bg-amber-100 text-amber-700' }
  ]);
  const [businessCategories, setBusinessCategories] = useState(['Textiles', 'Manufacturing', 'Eco-Packaging', 'Agri-Exports']);
  const [industryCertifications, setIndustryCertifications] = useState([
    { title: 'ISO 9001:2015', issuer: 'Global Body', status: 'Verified', color: 'text-blue-600' },
    { title: 'Organic Trade Certificate', issuer: 'Agri-Inspect', status: 'Verified', color: 'text-emerald-600' }
  ]);
  const [showAddCertModal, setShowAddCertModal] = useState(false);
  const [newCert, setNewCert] = useState({ title: '', issuer: '' });

  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newDoc = {
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'DOC',
        status: 'Pending',
        date: 'Just now',
        statusColor: 'bg-amber-100 text-amber-700'
      };
      setComplianceDocs([newDoc, ...complianceDocs]);
    }
  };

  const removeCategory = (catToRemove: string) => {
    setBusinessCategories(businessCategories.filter(cat => cat !== catToRemove));
  };

  const handleAddCategory = () => {
    const newCat = window.prompt("Enter new category name:");
    if (newCat && newCat.trim() && !businessCategories.includes(newCat)) {
      setBusinessCategories([...businessCategories, newCat.trim()]);
    }
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCert.title && newCert.issuer) {
      setIndustryCertifications([
        ...industryCertifications,
        { title: newCert.title, issuer: newCert.issuer, status: 'Verified', color: 'text-sky-600' }
      ]);
      setNewCert({ title: '', issuer: '' });
      setShowAddCertModal(false);
    }
  };

  const handleAuth = (e: React.FormEvent, type: 'login' | 'signup') => {
    e.preventDefault();
    const mockUser: BusinessUser = {
      id: 'u1', 
      name: type === 'signup' ? fullName : 'Rajesh Kumar',
      companyName: type === 'signup' ? 'New Business Ltd' : 'Kumar Handicrafts India',
      status: UserStatus.UNVERIFIED,
      isPremium: true,
      isSustainable: true,
      industry: BusinessCategory.TEXTILES,
      country: selectedCountry || 'India',
      rating: 5.0,
      deliveryPerformance: 100,
      preferredLanguage: 'English'
    };
    setUser(mockUser);
    setIsLoggedIn(true);
    setActiveTab('VERIFICATION');
  };

  const handleGuestLogin = () => {
    const guestUser: BusinessUser = {
      id: 'u1',
      name: 'Guest Explorer',
      companyName: 'Global Ventures (Demo)',
      status: UserStatus.VERIFIED,
      isPremium: true,
      isSustainable: true,
      industry: BusinessCategory.MANUFACTURING,
      country: 'United States',
      rating: 4.8,
      deliveryPerformance: 95,
      preferredLanguage: 'English'
    };
    setUser(guestUser);
    setIsLoggedIn(true);
    setActiveTab('DASHBOARD');
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setUser(null);
    setShowSignup(false);
    setShowSignin(false);
    setActiveTab('DASHBOARD');
    setSelectedChatListing(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewListingImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const newListing: Listing = {
      id: 'l' + Date.now(),
      type: 'PRODUCT',
      ownerId: user.id,
      title: formData.get('title') as string,
      description: formData.get('desc') as string,
      category: BusinessCategory.MANUFACTURING,
      priceRange: formData.get('price') as string,
      moq: (formData.get('moq') as string) || '100 Units',
      leadTime: '10 Days',
      images: [newListingImage || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'],
      sustainabilityScore: 85,
      location: user.country || 'India',
      exportAvailability: true
    };
    setListings([newListing, ...listings]);
    setShowAddListing(false);
    setNewListingImage(null);
  };

  const startInquiry = (listing: Listing) => {
    setSelectedChatListing(listing);
    setActiveTab('MESSAGES');
    if (!chatMessages[listing.id]) {
      setChatMessages({
        ...chatMessages,
        [listing.id]: [{
          id: 'sys-1',
          senderId: 'system',
          receiverId: user?.id || '',
          text: `Encrypted channel opened for ${listing.title}. AI Supplier Agent Active.`,
          timestamp: new Date()
        }]
      });
    }
  };

  const sendMessage = async () => {
    if (!currentMessage.trim() || !selectedChatListing || !user) return;
    const newMessage: Message = {
      id: 'm' + Date.now(),
      senderId: user.id,
      receiverId: selectedChatListing.ownerId,
      text: currentMessage,
      timestamp: new Date()
    };
    setChatMessages(prev => ({
      ...prev,
      [selectedChatListing.id]: [...(prev[selectedChatListing.id] || []), newMessage]
    }));
    setCurrentMessage('');

    setTimeout(async () => {
      const updatedHistory = [...(chatMessages[selectedChatListing.id] || []), newMessage];
      const replyId = 'r' + Date.now();
      const aiResponseText = await gemini.generateSupplierResponse(selectedChatListing, updatedHistory);
      const reply: Message = {
        id: replyId,
        senderId: selectedChatListing.ownerId,
        receiverId: user.id,
        text: aiResponseText,
        timestamp: new Date()
      };
      setChatMessages(prev => ({
        ...prev,
        [selectedChatListing.id]: [...(prev[selectedChatListing.id] || []), reply]
      }));

      if (autoTranslate) {
        setTranslatingIds(prev => new Set(prev).add(replyId));
        const translatedText = await gemini.translateMessage(aiResponseText, user.preferredLanguage || 'English');
        setChatMessages(prev => ({
          ...prev,
          [selectedChatListing.id]: prev[selectedChatListing.id].map(m => m.id === replyId ? { ...m, translatedText } : m)
        }));
        setTranslatingIds(prev => {
          const next = new Set(prev);
          next.delete(replyId);
          return next;
        });
      }
    }, 1500);
  };

  const toggleOriginal = (messageId: string) => {
    setShowOriginalMap(prev => ({ ...prev, [messageId]: !prev[messageId] }));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };
      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setIsTranscribing(true);
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = (reader.result as string).split(',')[1];
          const transcription = await gemini.transcribeAudio(base64Audio, 'audio/webm');
          if (transcription) setCurrentMessage(prev => prev + (prev ? ' ' : '') + transcription);
          setIsTranscribing(false);
        };
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleOpenVideo = (video: LearningVideo) => {
    setVideoLoading(true);
    setSelectedVideo(video);
  };

  const updatePreferredLanguage = (lang: string) => {
    if (user) {
      setUser({ ...user, preferredLanguage: lang });
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-['Inter']">
        <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 text-slate-900">
            <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center text-white"><ShieldCheck size={20} /></div>
            <span className="text-xl font-black tracking-tight">GLOBALBIZ</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => { setShowSignup(false); setShowSignin(true); }} className="text-slate-600 font-semibold hover:text-sky-600 transition-colors">Sign In</button>
            <button onClick={() => { setShowSignup(true); setShowSignin(false); }} className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 transition-all">Get Started</button>
          </div>
        </nav>
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          {showSignup || showSignin ? (
            <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
              <h2 className="text-3xl font-black text-slate-900 mb-2">{showSignup ? "Join GlobalBiz" : "Welcome Back"}</h2>
              <p className="text-slate-500 mb-8 text-sm">Access your secure global workspace.</p>
              <form onSubmit={(e) => handleAuth(e, showSignup ? 'signup' : 'login')} className="space-y-4">
                {showSignup && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 ml-1">Full Name</label>
                    <input required type="text" placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 ml-1">Email address</label>
                  <input required type="email" placeholder="business@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full p-3.5 bg-slate-50 border border-slate-200 focus:ring-blue-500 rounded-xl outline-none focus:ring-2 transition-all`} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 ml-1">Password</label>
                  <div className="relative">
                    <input required type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} minLength={8} onChange={(e) => setPassword(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all pr-12" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 ml-1">Country</label>
                  <select required value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)} className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                    <option value="">Select country</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <button type="submit" className="w-full bg-[#2563EB] text-white py-4 rounded-xl font-bold hover:bg-[#1D4ED8] transition-all shadow-lg mt-2">
                  {showSignup ? "Sign Up" : "Sign In"}
                </button>
                <div className="pt-2 text-center">
                   <button onClick={handleGuestLogin} className="text-sky-600 text-xs font-black uppercase tracking-widest hover:underline">Or Try as Guest</button>
                </div>
              </form>
            </div>
          ) : (
             <div className="text-center max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold mb-8"><Lock size={16} /> Secure Verified Infrastructure</div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-tight">Trade with Trust. <span className="text-sky-600 underline decoration-sky-100">Scale Globally.</span></h1>
                <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">AI-powered forensic document verification and real-time translation for global entrepreneurs.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button onClick={() => setShowSignup(true)} className="bg-sky-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-sky-700 shadow-2xl flex items-center justify-center gap-2 transition-all hover:-translate-y-1">Register Business <ArrowRight size={20} /></button>
                  <button onClick={handleGuestLogin} className="bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all hover:-translate-y-1">Try as Guest</button>
                </div>
             </div>
          )}
        </main>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-['Inter']">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1221] text-slate-400 transition-transform lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 text-white mb-10">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center font-bold"><ShieldCheck size={24} /></div>
            <span className="text-xl font-black tracking-tight">GLOBALBIZ</span>
          </div>
          <nav className="space-y-1 flex-1">
            {[
              { id: 'DASHBOARD', label: 'Dashboard', icon: <BarChart3 size={20} /> },
              { id: 'MARKETPLACE', label: 'Marketplace', icon: <ShoppingBag size={20} /> },
              { id: 'MESSAGES', label: 'Connections', icon: <MessageSquare size={20} /> },
              { id: 'ANALYTICS', label: 'Insights', icon: <TrendingUp size={20} /> },
              { id: 'VERIFICATION', label: 'Trust Center', icon: <ShieldCheck size={20} /> },
              { id: 'LEARNING', label: 'Learning Hub', icon: <BookOpen size={20} /> },
            ].map(item => (
              <button
                key={item.id}
                disabled={user.status === UserStatus.UNVERIFIED && item.id !== 'VERIFICATION'}
                onClick={() => { setActiveTab(item.id as any); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${activeTab === item.id ? 'bg-sky-600 text-white shadow-lg shadow-sky-100' : 'hover:bg-slate-800 hover:text-slate-200'} disabled:opacity-20`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"><LogOut size={20} /> Sign Out</button>
        </div>
      </aside>

      <div className="lg:pl-64 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600"><Menu size={24} /></button>
          <div className="hidden sm:flex flex-1 max-w-md mx-8">
             <div className="relative w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
               <input type="text" placeholder="Search deals, products..." className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm outline-none" />
             </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setShowAddListing(true)} disabled={user.status !== UserStatus.VERIFIED} className="bg-sky-600 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 hover:bg-sky-700 disabled:opacity-50">
              <PlusCircle size={16} /> Add Product
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
               <div className="w-10 h-10 bg-[#0B1221] rounded-full flex items-center justify-center text-white shadow-sm font-bold">{user.name[0]}</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden">
          {activeTab === 'VERIFICATION' || user.status === UserStatus.UNVERIFIED ? (
             <div className="p-6"><VerificationFlow onComplete={(status, details) => { setUser({...user, status}); setActiveTab('DASHBOARD'); }} /></div>
          ) : activeTab === 'MESSAGES' ? (
            <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row bg-[#E5DDD5] relative overflow-hidden animate-in fade-in">
               <div className={`w-full md:w-80 bg-white border-r border-slate-200 flex flex-col ${selectedChatListing ? 'hidden md:flex' : 'flex'}`}>
                 <div className="p-4 bg-[#F0F2F5] border-b border-slate-200 flex justify-between items-center shrink-0">
                    <div className="w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center shadow-inner"><UserIcon size={20} className="text-slate-500" /></div>
                    <div className="flex gap-4 text-slate-500"><MessageSquare size={20} className="cursor-pointer" /><MoreVertical size={20} className="cursor-pointer" /></div>
                 </div>
                 <div className="p-2 bg-white shrink-0 border-b border-slate-50">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <input placeholder="Search connections" className="w-full bg-slate-100 border-none rounded-lg py-2 pl-10 text-xs focus:ring-0" />
                    </div>
                 </div>
                 <div className="flex-1 overflow-y-auto">
                   {Object.keys(chatMessages).length === 0 ? (
                      <div className="p-10 text-center space-y-3">
                         <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300"><MessageSquare size={24} /></div>
                         <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">No Business Inquiries</p>
                      </div>
                   ) : (
                     Object.entries(chatMessages).map(([id, msgs]: [string, Message[]]) => (
                       <div key={id} onClick={() => setSelectedChatListing(listings.find(l => l.id === id) || listings[0])} className={`p-4 border-b border-slate-50 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-all ${selectedChatListing?.id === id ? 'bg-slate-100 border-l-4 border-l-sky-600' : ''}`}>
                         <div className="w-12 h-12 rounded-2xl bg-slate-200 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                            <img src={listings.find(l => l.id === id)?.images[0] || listings[0].images[0]} className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-1 min-w-0">
                           <div className="flex justify-between items-center mb-0.5">
                             <p className="font-black text-slate-900 truncate text-sm">Supplier {id.slice(-2)}</p>
                             <span className="text-[10px] text-slate-400 font-bold">{msgs[msgs.length - 1].timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                           </div>
                           <p className="text-xs text-slate-500 truncate font-medium">{msgs[msgs.length - 1].translatedText || msgs[msgs.length - 1].text}</p>
                         </div>
                       </div>
                     ))
                   )}
                 </div>
               </div>

               <div className={`flex-1 flex flex-col h-full relative ${!selectedChatListing ? 'hidden md:flex' : 'flex'}`}>
                 {selectedChatListing ? (
                   <>
                     <div className="p-3 bg-[#F0F2F5] border-b border-slate-200 flex items-center justify-between shrink-0 z-10 shadow-sm">
                        <div className="flex items-center gap-3">
                           <button onClick={() => setSelectedChatListing(null)} className="md:hidden p-1 text-slate-600"><ChevronLeft size={24} /></button>
                           <div className="w-10 h-10 rounded-xl bg-white overflow-hidden border-2 border-white shadow-sm">
                              <img src={selectedChatListing.images[0]} className="w-full h-full object-cover" />
                           </div>
                           <div>
                             <p className="font-black text-slate-900 text-sm">Supplier {selectedChatListing.id.slice(-2)}</p>
                             <div className="flex items-center gap-1.5">
                               <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                               <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">AI Active Agent</span>
                             </div>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <div className="hidden sm:flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm">
                             <Languages size={14} className="text-sky-500" />
                             <select 
                               value={user.preferredLanguage} 
                               onChange={(e) => updatePreferredLanguage(e.target.value)} 
                               className="text-[10px] font-black uppercase text-slate-600 bg-transparent outline-none cursor-pointer"
                             >
                               {AVAILABLE_LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
                             </select>
                           </div>
                           <div className="flex items-center gap-2 pr-2 border-r border-slate-200 mr-2">
                             <span className="text-[10px] font-black uppercase text-slate-400">Auto-Translate</span>
                             <button onClick={() => setAutoTranslate(!autoTranslate)} className="transition-all active:scale-90">
                               {autoTranslate ? <ToggleOn className="text-sky-600" size={32} /> : <ToggleOff className="text-slate-300" size={32} />}
                             </button>
                           </div>
                           <div className="flex gap-4 text-slate-500">
                             <Search size={20} className="cursor-pointer hover:text-sky-600" />
                             <MoreVertical size={20} className="cursor-pointer hover:text-sky-600" />
                           </div>
                        </div>
                     </div>
                     <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[#efe7dd] relative">
                        {chatMessages[selectedChatListing.id]?.map((msg) => {
                          const isMe = msg.senderId === user.id;
                          const isSys = msg.senderId === 'system';
                          if (isSys) return (
                            <div key={msg.id} className="flex justify-center my-4">
                              <span className="bg-white/90 backdrop-blur-sm text-slate-500 text-[10px] font-black px-4 py-2 rounded-xl uppercase shadow-sm border border-slate-100">{msg.text}</span>
                            </div>
                          );
                          return (
                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                               <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-md relative ${isMe ? 'bg-sky-600 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'}`}>
                                  {!isMe && autoTranslate && msg.translatedText && !showOriginalMap[msg.id] && (
                                     <div className="flex items-center gap-1.5 mb-2 text-[8px] font-black uppercase text-sky-600 bg-sky-50 px-2 py-1 rounded-lg border border-sky-100 self-start w-fit">
                                        <Sparkles size={10} /> AI Translated ({user.preferredLanguage})
                                     </div>
                                  )}
                                  <div className={`text-sm font-medium leading-relaxed ${isMe ? 'text-white' : 'text-slate-800'}`}>
                                    {showOriginalMap[msg.id] ? msg.text : (msg.translatedText || msg.text)}
                                  </div>
                                  <div className="flex items-center justify-end gap-2 mt-2 opacity-60">
                                    {!isMe && msg.translatedText && (
                                      <button onClick={() => toggleOriginal(msg.id)} className={`text-[9px] font-black uppercase hover:underline ${isMe ? 'text-sky-100' : 'text-sky-600'}`}>
                                        {showOriginalMap[msg.id] ? "View Translation" : "View Original"}
                                      </button>
                                    )}
                                    <span className="text-[9px] font-bold">{msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                    {isMe && <CheckCircle size={10} className="text-sky-200" />}
                                  </div>
                               </div>
                            </div>
                          );
                        })}
                        {isTranscribing && (
                          <div className="flex justify-start animate-in fade-in slide-in-from-bottom-1">
                             <div className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl flex items-center gap-3 border border-slate-200 shadow-sm">
                               <Loader2 className="animate-spin text-sky-600" size={16} />
                               <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">AI Transcribing Audio...</span>
                             </div>
                          </div>
                        )}
                     </div>
                     <div className="p-4 bg-[#f0f2f5] border-t border-slate-200">
                        {isRecording && (
                          <div className="flex items-center gap-4 mb-3 p-3 bg-rose-50 border border-rose-100 rounded-2xl animate-pulse">
                             <div className="w-2 h-2 bg-rose-500 rounded-full" />
                             <span className="text-xs font-black text-rose-600 uppercase tracking-widest flex-1">Recording Secure Voice Message...</span>
                             <button onClick={stopRecording} className="p-1.5 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors shadow-sm">
                               <Square size={14} fill="currentColor" />
                             </button>
                          </div>
                        )}
                        <div className="flex items-center gap-3">
                           <Smile className="text-slate-500 cursor-pointer hover:text-sky-600 transition-colors" size={24} />
                           <Paperclip className="text-slate-500 cursor-pointer hover:text-sky-600 transition-colors" size={24} />
                           <div className="flex-1 relative">
                              <input 
                                value={currentMessage} 
                                onChange={e => setCurrentMessage(e.target.value)} 
                                onKeyPress={e => e.key === 'Enter' && sendMessage()} 
                                disabled={isRecording || isTranscribing}
                                placeholder={isRecording ? "Listening..." : isTranscribing ? "Processing voice..." : "Type or use voice message..."}
                                className="w-full bg-white border border-slate-200 rounded-full py-3 px-6 text-sm focus:ring-2 focus:ring-sky-500 shadow-sm outline-none transition-all disabled:opacity-50" 
                              />
                           </div>
                           {currentMessage.trim() ? (
                              <button onClick={sendMessage} className="p-3 bg-sky-600 text-white rounded-full shadow-lg hover:bg-sky-700 active:scale-90 transition-all"><Send size={20} /></button>
                           ) : (
                              <div className="flex gap-2">
                                <button 
                                  onClick={isRecording ? stopRecording : startRecording} 
                                  className={`p-2.5 rounded-full transition-all active:scale-90 ${isRecording ? 'bg-rose-500 text-white animate-pulse shadow-lg' : 'text-slate-500 hover:bg-slate-200'}`}
                                  title={isRecording ? "Stop Recording" : "Start Voice Message"}
                                >
                                  {isRecording ? <Square size={24} fill="currentColor" /> : <Mic size={24} />}
                                </button>
                                <Camera className="text-slate-500 cursor-pointer p-2 hover:bg-slate-200 rounded-full transition-all" size={24} />
                              </div>
                           )}
                        </div>
                     </div>
                   </>
                 ) : (
                   <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-[#f8f9fa] space-y-4">
                      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border border-slate-50">
                        <MessageSquare size={48} className="opacity-10" />
                      </div>
                      <p className="font-black text-xs uppercase tracking-[0.2em] text-slate-300">Select a Secure Conversation</p>
                   </div>
                 )}
               </div>
            </div>
          ) : activeTab === 'MARKETPLACE' ? (
            <div className="p-6 max-w-7xl mx-auto animate-in fade-in">
              <Marketplace listings={listings} currentUser={user} onInquire={startInquiry} />
            </div>
          ) : activeTab === 'ANALYTICS' ? (
            <div className="p-6 pb-20 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-4xl font-black text-slate-900 mb-2">Business Insights</h1>
                  <p className="text-slate-500 font-medium">Manage compliance, certifications, and global performance tracking.</p>
                </div>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-slate-800 transition-all shadow-lg">
                  Export Data <ExternalLink size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { label: 'Market Reach', val: 'Global', icon: <Globe className="text-blue-600" />, trend: '+12%' },
                   { label: 'Trust Rating', val: user.rating.toFixed(1) + '/5.0', icon: <ShieldCheck className="text-emerald-600" />, trend: 'Stable' },
                   { label: 'Profile Views', val: '1,248', icon: <Users className="text-purple-600" />, trend: '+24%' },
                   { label: 'Conversion', val: '8.4%', icon: <BarChart className="text-orange-600" />, trend: '+3%' }
                 ].map((stat, i) => (
                   <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">{stat.icon}</div>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'}`}>
                          {stat.trend}
                        </span>
                      </div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-2xl font-black text-slate-900 mt-1">{stat.val}</p>
                   </div>
                 ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Documents & Compliance Management Section */}
                <section className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl"><FileCheck size={24} /></div>
                      <h3 className="text-xl font-black text-slate-900">Documents & Compliance</h3>
                    </div>
                    <input 
                      type="file" 
                      ref={docUploadRef} 
                      className="hidden" 
                      onChange={handleDocUpload}
                    />
                    <button 
                      onClick={() => docUploadRef.current?.click()}
                      className="text-xs font-black uppercase text-blue-600 hover:underline flex items-center gap-1.5"
                    >
                      <Upload size={14} /> Upload New
                    </button>
                  </div>
                  <div className="space-y-4 flex-1">
                    {complianceDocs.map((doc, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 bg-white rounded-xl text-slate-400 group-hover:text-blue-500 transition-colors shadow-sm"><FileText size={20} /></div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{doc.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{doc.type} • Updated {doc.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${doc.statusColor}`}>
                            {doc.status}
                          </span>
                          <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><RotateCcw size={16}/></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Categories & Certifications Management Section */}
                <section className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><Layers size={24} /></div>
                      <h3 className="text-xl font-black text-slate-900">Categories & Certifications</h3>
                    </div>
                    <button 
                      onClick={() => setShowAddCertModal(true)}
                      className="p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      <PlusCircle size={20} />
                    </button>
                  </div>
                  <div className="space-y-6 flex-1">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned Product Categories</p>
                        <button onClick={handleAddCategory} className="text-sky-600 text-[10px] font-black uppercase tracking-widest hover:underline">+ Add</button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {businessCategories.map(cat => (
                          <span key={cat} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-200 flex items-center gap-2">
                            {cat} <button onClick={() => removeCategory(cat)} className="text-slate-400 hover:text-rose-500"><X size={14} /></button>
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Industry Certifications</p>
                      <div className="grid gap-3">
                        {industryCertifications.map((cert, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-4 border border-slate-200 rounded-2xl bg-slate-50 group hover:bg-white transition-all">
                            <div className={`p-2 bg-white rounded-lg shadow-sm border border-slate-100 ${cert.color}`}><Award size={20} /></div>
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-900">{cert.title}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">{cert.issuer}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">{cert.status}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <section className="lg:col-span-1 bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><Award size={24} /></div>
                    <h3 className="text-xl font-black text-slate-900">Badges & Sustainability</h3>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                      <div className="shrink-0 pt-1"><VerifiedBadge size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-none mb-1">Platform Verified</p>
                        <p className="text-xs text-slate-500 font-medium">Business entity validated via AI Forensic Check.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                      <div className="shrink-0 pt-1"><GreenBadge size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-none mb-1">Eco Trade Champion</p>
                        <p className="text-xs text-slate-500 font-medium">High sustainability score awarded by audit.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                      <div className="shrink-0 pt-1"><PremiumBadge size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-none mb-1">Premium Exporter</p>
                        <p className="text-xs text-slate-500 font-medium">Verified track record of success.</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="lg:col-span-2 bg-slate-900 rounded-[2rem] shadow-xl p-8 text-white relative overflow-hidden flex flex-col">
                  <div className="absolute top-0 right-0 p-8 opacity-10"><TrendingUp size={160} /></div>
                  <div className="relative z-10 flex-1">
                    <div className="flex items-center justify-between mb-10">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/10 backdrop-blur-md text-white rounded-2xl border border-white/10"><BarChart size={24} /></div>
                        <h3 className="text-xl font-black">Performance Analytics</h3>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-12">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Inquiries</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black">214</span>
                          <span className="text-emerald-400 text-xs font-bold">+18%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Samples Sent</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black">42</span>
                          <span className="text-blue-400 text-xs font-bold">+5</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Projected Rev</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-black">$48k</span>
                          <span className="text-emerald-400 text-xs font-bold">31%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* ISOLATED REPUTATION INSIGHTS BLOCK */}
              {enableReputationInsights && (
                <section className="bg-white rounded-[2rem] border border-slate-200 shadow-lg p-8 md:p-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-sky-50 text-sky-600 rounded-xl"><Scale size={20} /></div>
                        <h3 className="text-2xl font-black text-slate-900">Alternative Reputation Score</h3>
                      </div>
                      <p className="text-slate-500 font-medium text-sm">A holistic reliability metric based on platform-exclusive behavioral patterns.</p>
                    </div>
                    <div className="group relative">
                      <div className="flex items-center gap-2 cursor-help bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors">
                        <Info size={16} className="text-slate-400" />
                        <span className="text-xs font-black uppercase text-slate-500 tracking-wider">How is this calculated?</span>
                      </div>
                      <div className="absolute right-0 top-full mt-4 w-72 p-6 bg-[#0B1221] text-white rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 border border-white/10">
                        <p className="text-xs font-bold leading-relaxed mb-3">Uses strictly behavioral reliability, sentiment trends, and consistency metrics.</p>
                        <ul className="text-[10px] space-y-2 text-slate-400">
                          <li className="flex items-start gap-2"><div className="w-1 h-1 bg-sky-500 rounded-full mt-1.5 shrink-0" /> Transaction Success Rate (40%)</li>
                          <li className="flex items-start gap-2"><div className="w-1 h-1 bg-sky-500 rounded-full mt-1.5 shrink-0" /> AI-Analyzed Review Sentiment (35%)</li>
                          <li className="flex items-start gap-2"><div className="w-1 h-1 bg-sky-500 rounded-full mt-1.5 shrink-0" /> Activity Pattern Consistency (25%)</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
                      <div className="relative w-48 h-48 mb-6">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="96" cy="96" r="88" fill="transparent" stroke="#F1F5F9" strokeWidth="12" />
                          <circle 
                            cx="96" cy="96" r="88" 
                            fill="transparent" stroke="#10b981" 
                            strokeWidth="12" strokeDasharray="552.9" 
                            strokeDashoffset={552.9 * (1 - 0.913)} 
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-5xl font-black text-slate-900">91</span>
                          <span className="text-xs font-black text-emerald-600 uppercase tracking-[0.2em]">Excellent</span>
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full border border-emerald-100">
                        <TrendingUp size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">+2.4 vs last cycle</span>
                      </div>
                    </div>

                    <div className="lg:col-span-8 space-y-8">
                      {[
                        { label: 'Transaction Reliability', score: 92, weight: 40, icon: <Truck size={18} />, color: 'bg-sky-500', desc: 'Strong transaction success ratio' },
                        { label: 'Customer Sentiment', score: 88, weight: 35, icon: <ThumbsUp size={18} />, color: 'bg-emerald-500', desc: 'Improving satisfaction trends' },
                        { label: 'Activity Consistency', score: 95, weight: 25, icon: <Activity size={18} />, color: 'bg-indigo-500', desc: 'Stable daily activity pattern' }
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-3">
                          <div className="flex justify-between items-end">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-slate-50 text-slate-400 rounded-lg">{item.icon}</div>
                              <div>
                                <p className="text-sm font-black text-slate-900">{item.label}</p>
                                <p className="text-xs text-slate-400 font-medium">{item.desc}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-black text-slate-900">{item.score}%</span>
                              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{item.weight}% Weight</p>
                            </div>
                          </div>
                          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex gap-1 p-0.5">
                             <div 
                               style={{ width: `${item.score}%` }} 
                               className={`h-full ${item.color} rounded-full transition-all duration-1000 delay-${idx * 200}`}
                             />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Add Certification Modal (Isolated to Insights) */}
              {showAddCertModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
                  <div className="bg-white rounded-[2rem] p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-xl font-black text-slate-900">Add Certification</h4>
                      <button onClick={() => setShowAddCertModal(false)} className="text-slate-400 hover:text-slate-600"><X size={24}/></button>
                    </div>
                    <form onSubmit={handleAddCert} className="space-y-4">
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cert Title</label>
                        <input required value={newCert.title} onChange={e => setNewCert({...newCert, title: e.target.value})} placeholder="e.g., ISO 14001" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 font-bold" />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Issuing Body</label>
                        <input required value={newCert.issuer} onChange={e => setNewCert({...newCert, issuer: e.target.value})} placeholder="e.g., Quality Council" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 font-bold" />
                      </div>
                      <button type="submit" className="w-full py-4 bg-sky-600 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-sky-700 shadow-lg shadow-sky-100">Add to Registry</button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === 'LEARNING' ? (
            <div className="p-6 pb-20 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                 <div>
                    <h1 className="text-4xl font-black text-slate-900 mb-2">Learning Hub</h1>
                    <p className="text-slate-500 font-medium">Empowering your business with curated global trade and entrepreneurship knowledge.</p>
                 </div>
                 <div className="flex flex-wrap gap-2">
                    {['All', 'Entrepreneurship', 'Growth', 'Exports', 'Packaging', 'Sustainability'].map(cat => (
                      <button key={cat} onClick={() => setLearningFilter(cat)} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${learningFilter === cat ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-100' : 'bg-white text-slate-500 border-slate-200 hover:border-sky-300'}`}>{cat}</button>
                    ))}
                 </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {MOCK_VIDEOS.filter(v => learningFilter === 'All' || v.category === learningFilter).map(video => (
                   <div key={video.id} className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col">
                      <div className="aspect-video relative overflow-hidden bg-slate-900">
                         <img src={video.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-500" alt={video.title} />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <button onClick={() => handleOpenVideo(video)} className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border-2 border-white/50 group-hover:scale-110 group-hover:bg-sky-600 transition-all shadow-xl">
                               {video.embedUrl ? <Play fill="currentColor" size={32} /> : <ExternalLink size={32} />}
                            </button>
                         </div>
                         <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-black rounded-lg">{video.duration}</div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                         <h3 className="text-lg font-black text-slate-900 mb-3 leading-tight group-hover:text-sky-600 transition-colors">{video.title}</h3>
                         <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8 flex-1 line-clamp-3">{video.description}</p>
                         <button onClick={() => handleOpenVideo(video)} className="w-full py-4 bg-slate-50 text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-100 hover:bg-slate-900 hover:text-white transition-all">
                            {video.embedUrl ? "Watch Now" : "Watch on Source"}
                         </button>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          ) : activeTab === 'DASHBOARD' ? (
            <div className="p-6 pb-20 max-w-7xl mx-auto space-y-16 animate-in fade-in duration-500">
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">My Products</h2>
                    <p className="text-slate-500 text-sm font-medium">Review active listings and performance metrics.</p>
                  </div>
                  <button onClick={() => setShowAddListing(true)} className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                    <PlusCircle size={18} /> Add New Listing
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {listings.map(prod => (
                    <div key={prod.id} className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                      <div className="aspect-video relative overflow-hidden bg-slate-100">
                        <img src={prod.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={prod.title} />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg border border-emerald-400/30">Active</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-black text-slate-900 truncate mb-4" title={prod.title}>{prod.title}</h3>
                        <div className="grid grid-cols-2 gap-3 mb-6">
                          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100/50">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Views</p>
                            <p className="font-black text-slate-900 text-base">1,248</p>
                          </div>
                          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100/50">
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Inquiries</p>
                            <p className="font-black text-slate-900 text-base">24</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold text-xs hover:bg-slate-200 transition-colors">Edit</button>
                          <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-amber-600 transition-colors"><Pause size={18} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div onClick={() => setShowAddListing(true)} className="bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-slate-400 hover:border-sky-400 hover:text-sky-600 cursor-pointer transition-all group">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                      <PlusCircle size={32} />
                    </div>
                    <p className="font-bold text-sm">Create New Product</p>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-sky-50 text-sky-600 rounded-2xl border border-sky-100 shadow-sm"><Sparkles size={24} /></div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">AI Verified Matches</h2>
                    <p className="text-slate-500 text-sm font-medium">Verified international buyers searching for your product categories.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_MATCHES.map(match => (
                    <div key={match.id} className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Globe size={80} /></div>
                      <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black text-xl border-4 border-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform">{match.name[0]}</div>
                          <div className="text-right">
                             <span className="text-[10px] font-black text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100 shadow-sm">{match.match}% Match</span>
                          </div>
                        </div>
                        <h3 className="font-black text-slate-900 text-lg mb-1 group-hover:text-sky-600 transition-colors">{match.company}</h3>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4 flex items-center gap-1"><MapPin size={10} /> {match.country}</p>
                        <p className="text-sm text-slate-600 font-medium leading-relaxed mb-8 h-10 line-clamp-2">"{match.reason}"</p>
                        <div className="flex gap-3">
                          <button className="flex-1 py-3.5 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 transition-all shadow-lg active:scale-95">Start Chat</button>
                          <button className="px-4 py-3.5 bg-slate-100 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-200 transition-all">Profile</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-6 overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 shadow-sm"><TrendingUp size={24} /></div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900">Deals Pipeline</h2>
                      <p className="text-slate-500 text-sm font-medium">Real-time Kanban tracking of international business negotiations.</p>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto pb-8 -mx-6 px-6">
                  <div className="flex gap-6 min-w-max">
                    {PIPELINE_STAGES.map(stage => (
                      <div key={stage.id} className="w-80 shrink-0">
                        <div className="flex items-center justify-between px-4 mb-6 sticky top-0">
                          <div className="flex items-center gap-2">
                             <span className={`p-1.5 rounded-lg ${stage.id === 'DISPUTED' ? 'bg-rose-50 text-rose-500' : 'bg-slate-100 text-slate-500'}`}>{stage.icon}</span>
                             <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest leading-none">{stage.label}</h4>
                          </div>
                          <span className="text-[10px] font-black text-slate-400 bg-white px-2.5 py-1 rounded-full border border-slate-100 shadow-sm">
                            {MOCK_DEALS.filter(d => d.stage === stage.id).length}
                          </span>
                        </div>
                        <div className="space-y-4 px-1 min-h-[400px] bg-slate-100/30 rounded-[2.5rem] p-4 border border-slate-200/40">
                          {MOCK_DEALS.filter(d => d.stage === stage.id).map(deal => (
                            <div key={deal.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group active:scale-95">
                               <div className="flex justify-between items-start mb-4">
                                  <div>
                                     <p className="text-xs font-black text-slate-900 mb-0.5">{deal.buyer.name}</p>
                                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1"><Globe size={10} /> {deal.buyer.country}</p>
                                  </div>
                                  <button className="p-1.5 text-slate-200 group-hover:text-slate-400 transition-colors"><MoreVertical size={16} /></button>
                               </div>
                               <p className="text-[11px] font-bold text-slate-600 mb-6 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100/50 truncate border-dashed">{deal.productName}</p>
                               <div className="flex justify-between items-end border-t border-slate-50 pt-4 mt-auto">
                                  <div>
                                     <p className="text-[9px] font-black text-slate-400 uppercase mb-0.5 tracking-widest">Value</p>
                                     <p className="text-base font-black text-emerald-600 leading-none">{deal.value}</p>
                                  </div>
                                  <div className="text-right">
                                     <p className="text-[9px] font-bold text-slate-400 flex items-center gap-1 justify-end uppercase"><Clock size={10} /> {deal.lastUpdated}</p>
                                  </div>
                               </div>
                            </div>
                          ))}
                          {MOCK_DEALS.filter(d => d.stage === stage.id).length === 0 && (
                            <div className="h-32 border-2 border-dashed border-slate-200/50 rounded-[2rem] flex flex-col items-center justify-center opacity-40">
                              <Box className="text-slate-300 mb-2" size={24} />
                              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 text-center">No Active Deals</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          ) : null}
        </main>
      </div>

      {showAddListing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] w-full max-w-xl max-h-[95vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={() => { setShowAddListing(false); setNewListingImage(null); }} className="absolute top-8 right-8 z-20 text-slate-400 hover:text-slate-600 p-1"><X size={24} /></button>
            <div className="p-8 md:p-12">
              <div className="mb-10 text-center md:text-left">
                <h2 className="text-4xl font-black text-slate-900 mb-2 leading-tight">New Product</h2>
                <p className="text-slate-400 font-semibold text-base">Register your items to the global marketplace.</p>
              </div>
              <form onSubmit={handleAddListing} className="space-y-8">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Title</label>
                    <input required name="title" placeholder="e.g., Premium Silk Fabric" className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-900" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Specifications</label>
                    <textarea required name="desc" placeholder="Detailed material info, ISO specs..." className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl outline-none h-32 focus:ring-2 focus:ring-blue-500 font-medium resize-none text-slate-900" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Price</label>
                      <input required name="price" placeholder="e.g. $5-10/unit" className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-900" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">MOQ</label>
                      <input required name="moq" placeholder="e.g. 100 units" className="w-full p-5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-900" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Product Media</label>
                  <div onClick={() => fileInputRef.current?.click()} className={`group border-2 border-dashed rounded-[2rem] p-10 text-center cursor-pointer transition-all relative overflow-hidden h-44 flex flex-col items-center justify-center ${newListingImage ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}`}>
                     <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
                     {newListingImage ? (
                       <div className="relative z-10 flex flex-col items-center gap-3">
                         <img src={newListingImage} className="w-20 h-20 object-cover rounded-2xl shadow-2xl border-2 border-white" alt="Thumbnail" />
                         <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-white px-4 py-1.5 rounded-full shadow-lg border border-blue-50">Change Image</span>
                       </div>
                     ) : (
                       <div className="text-slate-400 group-hover:text-blue-500 transition-colors flex flex-col items-center">
                         <Camera className="mb-4" size={40} />
                         <p className="text-sm font-black uppercase tracking-tighter mb-1">Upload Product Photo</p>
                       </div>
                     )}
                  </div>
                </div>
                <div className="pt-2">
                  <button type="submit" className="w-full bg-[#0F172A] text-white py-6 rounded-[1.5rem] font-black text-xl hover:bg-slate-800 shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                    Publish to Global Market <Globe size={20} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {selectedVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
            <div className="p-5 md:px-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-sky-600 text-white rounded-xl shadow-lg"><BookOpen size={18} /></div>
                <div>
                  <p className="text-[10px] font-black text-sky-600 uppercase tracking-widest">{selectedVideo.category} • Resource</p>
                  <h2 className="text-sm font-black text-slate-900 truncate max-w-[200px] md:max-w-md">{selectedVideo.title}</h2>
                </div>
              </div>
              <button onClick={() => setSelectedVideo(null)} className="w-10 h-10 bg-white border border-slate-200 text-slate-400 rounded-full flex items-center justify-center hover:text-slate-900 transition-all shadow-sm">
                <X size={20} />
              </button>
            </div>
            <div className="relative bg-slate-900 aspect-video w-full overflow-hidden border-b border-slate-100">
              {selectedVideo.embedUrl ? (
                <>
                  {videoLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-white z-20">
                      <Loader2 className="animate-spin text-sky-500 mb-4" size={48} />
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400">Verifying Stream...</p>
                    </div>
                  )}
                  <iframe src={`${selectedVideo.embedUrl}?autoplay=1&rel=0`} title={selectedVideo.title} onLoad={() => setVideoLoading(false)} className="absolute inset-0 w-full h-full border-none z-10" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 bg-slate-50">
                  <Globe size={48} className="text-sky-600 mb-8" />
                  <h3 className="text-2xl font-black text-slate-900 mb-3">External Resource Access</h3>
                  <p className="text-slate-600 max-w-md mx-auto mb-10 font-medium leading-relaxed">To maintain security and integrity, this government/portal resource must be accessed directly on their platform.</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href={selectedVideo.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-slate-800 transition-all shadow-2xl hover:-translate-y-1">Visit {selectedVideo.sourceName} <ExternalLink size={18} /></a>
                    <button onClick={() => setSelectedVideo(null)} className="px-8 py-4 bg-white text-slate-500 rounded-2xl font-black text-sm border border-slate-200 hover:bg-slate-50 transition-all">Back to Hub</button>
                  </div>
                </div>
              )}
            </div>
            <div className="p-8 bg-white overflow-y-auto shrink overflow-x-hidden">
               <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                       <div className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100"><Clock size={12} /> {selectedVideo.duration}</div>
                       <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100"><Award size={12} /> Verified Material</div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed font-medium">{selectedVideo.description}</p>
                  </div>
                  <div className="shrink-0 w-full md:w-64 space-y-3">
                    <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95"><Bookmark size={14} /> Save For Later</button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;