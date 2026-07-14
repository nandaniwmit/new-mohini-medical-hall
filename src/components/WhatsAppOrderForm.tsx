import React, { useState, useEffect } from 'react';
import { Send, Phone, Upload, Check, Trash2, ShieldCheck, HeartPulse, FileText, HelpCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface WhatsAppOrderFormProps {
  prefilledMedicine?: string;
  onClearPrefill?: () => void;
}

export default function WhatsAppOrderForm({ prefilledMedicine, onClearPrefill }: WhatsAppOrderFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [medicineName, setMedicineName] = useState('');
  const [message, setMessage] = useState('');
  const [preferredDelivery, setPreferredDelivery] = useState('Immediate (2-4 hours)');
  
  // Prescription Upload Simulation
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [prescriptionPreview, setPrescriptionPreview] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    if (prefilledMedicine) {
      setMedicineName(prefilledMedicine);
    }
  }, [prefilledMedicine]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPrescriptionFile(file);
      setUploadStatus('success');

      // Create local preview if image
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          setPrescriptionPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPrescriptionPreview(null);
      }
    }
  };

  const handleRemoveFile = () => {
    setPrescriptionFile(null);
    setPrescriptionPreview(null);
    setUploadStatus('idle');
  };

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !mobileNumber.trim() || !address.trim() || !medicineName.trim()) {
      return;
    }

    const hasPrescription = prescriptionFile ? 'Yes (Attached & Ready)' : 'No';

    // Format WhatsApp message according to example in prompt
    const waMessage = `Hello New Mohini Medical Hall,

*NEW MEDICINE ORDER REQUEST*

*Customer Name:* ${customerName}
*Phone Number:* ${mobileNumber}
*Email:* ${email || 'N/A'}
*Medicine Required:* ${medicineName}
*Delivery Address:* ${address}
*Preferred Time:* ${preferredDelivery}
*Prescription Attached:* ${hasPrescription}
*Additional Message:* ${message || 'None'}`;

    const encoded = encodeURIComponent(waMessage);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encoded}`, '_blank');

    // Trigger clear action on pre-fills if exist
    if (onClearPrefill) {
      onClearPrefill();
    }
  };

  const deliveryOptions = [
    "Immediate (2-4 hours)",
    "Evening Delivery (05:00 PM - 08:00 PM)",
    "Next Day Morning (09:00 AM - 12:00 PM)",
    "Self Pick-up from Store"
  ];

  return (
    <div className="py-12 bg-transparent transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner Section */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-white bg-emerald-600 px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Easy WhatsApp Ordering
          </span>
          <h2 className="text-3xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight" id="order-title">
            Upload Prescription & Order Medicines
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Fill in your medicine needs, upload your prescription image, and checkout via WhatsApp. Our certified pharmacist will verify details and call you immediately to finalize.
          </p>
        </div>

        {/* Info Highlights Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white/45 dark:bg-slate-900/45 backdrop-blur-md rounded-2xl border border-white/50 dark:border-slate-800/50 shadow-sm flex items-start gap-3">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <span className="text-xs font-bold font-mono">01</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-850 dark:text-white">Fill Order Form</h4>
              <p className="text-[10px] text-slate-400 mt-1">Specify medicines & address below.</p>
            </div>
          </div>
          <div className="p-4 bg-white/45 dark:bg-slate-900/45 backdrop-blur-md rounded-2xl border border-white/50 dark:border-slate-800/50 shadow-sm flex items-start gap-3">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <span className="text-xs font-bold font-mono">02</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-850 dark:text-white">Attach Prescription</h4>
              <p className="text-[10px] text-slate-400 mt-1">Drag-and-drop doctor's note photo.</p>
            </div>
          </div>
          <div className="p-4 bg-white/45 dark:bg-slate-900/45 backdrop-blur-md rounded-2xl border border-white/50 dark:border-slate-800/50 shadow-sm flex items-start gap-3">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <span className="text-xs font-bold font-mono">03</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-850 dark:text-white">Pharmacist Verification</h4>
              <p className="text-[10px] text-slate-400 mt-1">We verify and send bill on WhatsApp.</p>
            </div>
          </div>
        </div>

        {/* Main Form Box */}
        <div className="bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/60 dark:border-slate-800/60 overflow-hidden">
          
          <div className="bg-emerald-600 dark:bg-emerald-800 px-6 sm:px-8 py-5 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HeartPulse size={22} className="text-emerald-200 animate-pulse" />
              <div>
                <h3 className="font-bold text-sm sm:text-base">New Mohini WhatsApp Portal</h3>
                <p className="text-[10px] text-emerald-100">Direct integration to pharmacist workspace</p>
              </div>
            </div>
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg border border-white/10 transition-colors flex items-center gap-1.5"
            >
              <Phone size={12} />
              Call Now
            </a>
          </div>

          <form onSubmit={handleSendOrder} className="p-6 sm:p-8 space-y-6">
            
            {/* Row 1: Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nandani Kumari"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                  id="order-form-name"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Mobile Number (WhatsApp Enabled) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 70049 17049"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                  id="order-form-phone"
                />
              </div>
            </div>

            {/* Row 2: Email & Preferred Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. customer@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                  id="order-form-email"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Preferred Delivery Time
                </label>
                <select
                  value={preferredDelivery}
                  onChange={(e) => setPreferredDelivery(e.target.value)}
                  className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white cursor-pointer"
                  id="order-form-time"
                >
                  {deliveryOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-slate-900">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Medicine Required Box */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Medicine Name & Strength / Quantities Required *
                </label>
                {prefilledMedicine && (
                  <button
                    type="button"
                    onClick={() => {
                      setMedicineName('');
                      if (onClearPrefill) onClearPrefill();
                    }}
                    className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    Clear prefilled item
                  </button>
                )}
              </div>
              <textarea
                required
                placeholder="e.g. Paracetamol 650mg (2 strips), Himalaya Baby Powder 200g (1 pack), Insulin Glargine pen (1 unit)..."
                rows={3}
                value={medicineName}
                onChange={(e) => setMedicineName(e.target.value)}
                className={`w-full text-xs p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white ${
                  prefilledMedicine 
                    ? 'border-emerald-500/50 dark:border-emerald-500/40 bg-emerald-50/10 dark:bg-emerald-950/10' 
                    : 'border-slate-200 dark:border-slate-700'
                }`}
                id="order-form-medicines"
              />
            </div>

            {/* Row 4: Delivery Address */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Full Delivery Address (Gaya, Bihar limits only) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. House No. 12, Behind PNB, Gol Bagicha, Gaya, Bihar 823001"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                id="order-form-address"
              />
            </div>

            {/* Row 5: Prescription Upload Box */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Upload Doctor's Prescription (Optional for OTC, Mandatory for schedule H/H1)
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Drag / Click Simulator */}
                <div className="relative border-2 border-dashed border-white/50 dark:border-slate-700 rounded-2xl p-4 flex flex-col items-center justify-center text-center bg-white/10 dark:bg-slate-900/10 hover:bg-white/20 hover:border-emerald-500/60 transition-colors backdrop-blur-sm">
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="prescription-file-input"
                  />
                  <Upload size={24} className="text-slate-400 mb-2" />
                  <span className="text-xs font-bold text-slate-750 dark:text-white mb-0.5">Click or Drag Prescription File</span>
                  <span className="text-[10px] text-slate-400">Supports JPG, PNG, PDF (Max 5MB)</span>
                </div>

                {/* Status / Thumbnail Preview Box */}
                <div className="bg-white/25 dark:bg-slate-950/25 p-4 rounded-2xl border border-white/30 dark:border-slate-900/40 flex items-center justify-center backdrop-blur-sm">
                  {uploadStatus === 'success' && prescriptionFile ? (
                    <div className="w-full flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {prescriptionPreview ? (
                          <img
                            src={prescriptionPreview}
                            alt="prescription preview"
                            className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <FileText size={20} />
                          </div>
                        )}
                        <div className="max-w-[150px] overflow-hidden">
                          <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                            {prescriptionFile.name}
                          </p>
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5 mt-0.5">
                            <Check size={10} />
                            Selected
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                        title="Remove prescription"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <div className="text-center text-slate-400 py-4 flex flex-col items-center">
                      <HelpCircle size={20} className="mb-1" />
                      <p className="text-[11px] leading-relaxed">No prescription attached.<br />(Mandatory for chronic antibiotics & insulins)</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Row 6: Additional Message */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Additional Instructions / Notes
              </label>
              <textarea
                placeholder="e.g. Ring the bell twice. Leave at security desk if away..."
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full text-xs p-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-transparent text-slate-900 dark:text-white"
                id="order-form-notes"
              />
            </div>

            {/* Submission buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-xl shadow-lg shadow-emerald-600/10 transition-all cursor-pointer"
                id="order-form-submit-btn"
              >
                <Send size={16} />
                Send formatted order to WhatsApp
              </button>
              
              <div className="flex items-center gap-2 text-[10px] sm:text-xs text-slate-400">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>Your medical files are protected & strictly processed over secure lines.</span>
              </div>
            </div>

          </form>

        </div>

        {/* Nearby delivery notice banner */}
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl flex items-start gap-3">
          <ShieldCheck size={20} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">Nearby Delivery Information:</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              We offer instant delivery within 2-4 hours to Gol Bagicha, Tekari Road, GB Road, near PNB, bypass cross-roads, and central Gaya locations. Standard delivery rates may apply outside of a 3km radius.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
