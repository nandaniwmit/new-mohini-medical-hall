import { Medicine, Category, Service, Testimonial, FAQItem, HealthTip, TimelineEvent, GalleryImage } from './types';

export const BUSINESS_INFO = {
  name: "New Mohini Medical Hall",
  category: "Pharmacy | Medical Store",
  tagline: "Your Trusted Medical Store for Genuine Medicines & Healthcare Needs",
  address: "Tekari Rd, near Punjab National Bank, Gol Bagicha, Gaya, Bihar 823001",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.1123456789!2d84.996!3d24.796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32bc427dcf95b%3A0xe5a3c054e0ad8864!2sTekari%20Rd%2C%20Gol%20Bagicha%2C%20Gaya%2C%20Bihar%20823001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  phone: "07004917049",
  phoneFormatted: "+91 70049 17049",
  whatsapp: "917004917049",
  email: "newmohinimedical@gmail.com",
  workingHours: [
    { days: "Monday - Saturday", hours: "08:30 AM - 10:00 PM" },
    { days: "Sunday", hours: "09:00 AM - 08:00 PM" }
  ],
  owner: {
    name: "Mr. Shashi Kumar",
    designation: "Chief Pharmacist & Owner",
    message: "Welcome to New Mohini Medical Hall. For over two decades, our mission has been to serve the people of Gaya with the highest standard of genuine pharmaceutical care. We believe that health is your greatest wealth, and we work tirelessly to ensure that you have immediate access to certified, affordable medicines and compassionate guidance when you need it most. Thank you for placing your trust in us."
  }
};

export const MEDICINES_DATABASE: Medicine[] = [
  {
    id: "med-1",
    name: "Paracetamol 650mg",
    category: "Fever & Pain Relief",
    type: "Tablet",
    price: "₹30.00 / strip",
    description: "Effective fever reducer and analgesic for mild to moderate pain relief.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-2",
    name: "Amoxycillin Capsules 500mg",
    category: "Antibiotics",
    type: "Capsule",
    price: "₹120.00 / strip",
    description: "Broad-spectrum antibiotic used to treat bacterial infections. Prescription required.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-3",
    name: "Cough & Cold Syrup (Tus-Q)",
    category: "Cough & Cold",
    type: "Syrup",
    price: "₹85.00 / bottle",
    description: "Formulated relief for dry, irritating cough, chest congestion, and throat tickles.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-4",
    name: "Accu-Chek Active Test Strips",
    category: "Diabetic Care",
    type: "Equipment",
    price: "₹975.00 / 50 strips",
    description: "Easy-to-use diabetes monitoring blood sugar test strips for daily tracking.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-5",
    name: "Multivitamin Gold capsules",
    category: "Vitamins & Supplements",
    type: "Capsule",
    price: "₹180.00 / strip",
    description: "Rich blend of essential vitamins, antioxidants, and minerals for daily immunity boost.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1616679911721-fe6eec14035a?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-6",
    name: "Himalaya Baby Powder 200g",
    category: "Baby Care",
    type: "Baby Care",
    price: "₹140.00 / unit",
    description: "Gentle baby powder enriched with natural zinc and olive oil to keep baby's skin soft.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-7",
    name: "Cetirizine 10mg Tablets",
    category: "Allergy Relief",
    type: "Tablet",
    price: "₹25.00 / strip",
    description: "Non-drowsy 24-hour antihistamine for relief from sneezing, runny nose, and hives.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-8",
    name: "Omeprazole 20mg (Omez)",
    category: "Acidity & Digestion",
    type: "Capsule",
    price: "₹65.00 / strip",
    description: "Effective proton pump inhibitor (PPI) for treating acid reflux and heartburn.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-9",
    name: "Omron Digital BP Monitor",
    category: "Medical Devices",
    type: "Equipment",
    price: "₹2,450.00 / unit",
    description: "Highly accurate and fully automatic upper-arm blood pressure tracking monitor.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-10",
    name: "Crepe Bandage 10cm",
    category: "Orthopedic & First Aid",
    type: "Orthopedic",
    price: "₹95.00 / unit",
    description: "Woven elastic bandage providing excellent compression and support for sprains.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-11",
    name: "Vitamin D3 60K Capsules",
    category: "Vitamins & Supplements",
    type: "Capsule",
    price: "₹150.00 / strip",
    description: "Weekly high-potency Vitamin D3 supplement for bone health and immunity support.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1616679911721-fe6eec14035a?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "med-12",
    name: "Dettol Antiseptic Liquid 500ml",
    category: "First Aid & Hygiene",
    type: "Hygiene",
    price: "₹210.00 / bottle",
    description: "Trusted germ-protection liquid for wound cleaning, disinfection, and general hygiene.",
    inStock: true,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=300&q=80"
  }
];

export const CATEGORIES: Category[] = [
  { id: "cat-1", name: "Tablets & Capsules", count: 1200, icon: "Pill", description: "Prescription and daily general tablets/capsules" },
  { id: "cat-2", name: "Syrups & Liquids", count: 450, icon: "Droplet", description: "Pediatric, cough, and digestive liquid formulations" },
  { id: "cat-3", name: "Medical Equipment", count: 150, icon: "Activity", description: "Inhalers, BP monitors, nebulizers, and glucometers" },
  { id: "cat-4", name: "Baby Care Products", count: 350, icon: "Baby", description: "Baby formulas, powders, diapers, and gentle skincare" },
  { id: "cat-5", name: "Personal Hygiene & Skincare", count: 600, icon: "Sparkles", description: "Antiseptics, soaps, moisturizers, and sanitizers" },
  { id: "cat-6", name: "Vitamins & Supplements", count: 500, icon: "HeartPulse", description: "Multivitamins, protein powders, and immunity boosters" },
  { id: "cat-7", name: "Orthopedic & Ortho Support", count: 180, icon: "Accessibility", description: "Knee caps, back belts, crepe bandages, and splints" },
  { id: "cat-8", name: "Diabetic Care", count: 240, icon: "Thermometer", description: "Sugar-free essentials, test strips, and insulin needs" }
];

export const SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Prescription Medicines",
    description: "100% genuine and correctly labeled prescription medicines sourced directly from leading manufacturers.",
    icon: "ClipboardCheck",
    longDescription: "Our primary expertise is executing certified doctor prescriptions with absolute compliance. We house an extensive stock of critical cardiac, diabetic, psychiatric, and neuro medicines, ensuring you never return empty-handed.",
    features: ["Authorized verification of medical formulas", "Accurate dosing counseling", "Substitutions advised under consultation only", "Special ordering for rare therapeutic drugs"]
  },
  {
    id: "srv-2",
    title: "General Medicines & OTC",
    description: "Reliable over-the-counter medication for minor common symptoms, cold, allergies, and daily wellness.",
    icon: "Pill",
    longDescription: "Get immediate symptom relief with our fully stocked OTC aisles. We provide reliable anti-allergics, digestion tables, pain relievers, cold drops, and herbal remedies with safe, guided usage tips from our staff.",
    features: ["Safe self-care medication advice", "First-aid kit essentials", "Immediate digestive & cold treatments", "Reputable healthcare brands only"]
  },
  {
    id: "srv-3",
    title: "Health Supplements",
    description: "Vitamins, immunity builders, minerals, and sports nutrition products to maintain dynamic daily energy.",
    icon: "Dumbbell",
    longDescription: "Address nutritional deficiencies and enhance long-term body defenses. We keep high-quality protein powders, daily multivitamin tablets, fish oil capsules, organic mineral supplements, and premium prenatal nutrition.",
    features: ["Premium certified supplements", "Immunity-boosting complexes", "Nutritional counseling guidance", "Bone & Joint health solutions"]
  },
  {
    id: "srv-4",
    title: "Baby Care",
    description: "Comprehensive gentle baby formulas, baby food, feeding accessories, baby skin creams, and hygiene.",
    icon: "Baby",
    longDescription: "Your baby deserves nothing but the gentlest formulations. Our designated baby aisle includes dermatologist-tested baby lotions, nutritional formulas, baby wipes, diapers, soothing massage oils, and accessories.",
    features: ["Hypoallergenic skincare range", "Top baby food brands in stock", "Pediatrician-trusted brands", "Teething and feeding support tools"]
  },
  {
    id: "srv-5",
    title: "Personal Care & Cosmetics",
    description: "Skin creams, medicated hair oils, antiseptic washes, oral hygiene products, and personal care essentials.",
    icon: "Sparkles",
    longDescription: "Enhance your everyday physical grooming. We stock medicated anti-dandruff shampoos, acne care washes, high-quality natural sunscreens, organic soaps, and premium dental hygiene products.",
    features: ["Dermatologically recommended creams", "High-quality antiseptic products", "Complete dental hygiene range", "Medicated hair care formulations"]
  },
  {
    id: "srv-6",
    title: "Medical Equipment",
    description: "State-of-the-art oxygen monitors, digital BP monitors, thermal sensors, nebulizers, and glucometers.",
    icon: "Activity",
    longDescription: "Equip your home for medical monitoring and emergencies. We carry high-precision electronic equipment from global brands like Omron, Accu-Chek, and Dr. Trust, complete with official manufacturer warranties.",
    features: ["Official warranty certifications", "Live demo of devices by skilled staff", "Ready-to-use blood sugar sensors", "Nebulizers and inhalers for all ages"]
  },
  {
    id: "srv-7",
    title: "Surgical Supplies",
    description: "Sterile gloves, catheters, surgical tapes, IV fluids, dressing rolls, and operation essentials.",
    icon: "ShieldAlert",
    longDescription: "Catering to local nursing homes, hospitals, and private patient home-setups. We stock verified sterile cotton rolls, IV cannulas, surgical micro-pore tapes, medical-grade syringes, and clinical hygiene sheets.",
    features: ["100% sterile sealed products", "Bulk supply discount for clinics", "Immediate availability of surgical tools", "Surgical garments and braces"]
  },
  {
    id: "srv-8",
    title: "First Aid Products",
    description: "Immediate emergency wound care bandages, antiseptics, burning creams, and emergency splints.",
    icon: "HeartPulse",
    longDescription: "Accidents happen, and being prepared saves lives. We assemble custom home and industrial first-aid kits filled with certified disinfectants, burn-healing creams, cotton swabs, and fast-action hot/cold compress packs.",
    features: ["Pre-assembled emergency first-aid boxes", "Immediate burn treatments", "Sterile wound dressings", "Travel-friendly medicine pouches"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Alok Ranjan",
    rating: 5,
    role: "Local Medical Practitioner",
    comment: "I always recommend my patients to purchase their medicines from New Mohini Medical Hall. Their commitment to genuine drugs, accurate dosages, and keeping cold-chain vaccines strictly refrigerated is truly impressive.",
    date: "12 June 2026",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-2",
    name: "Sanjay Prasad",
    rating: 5,
    role: "Regular Customer, Gol Bagicha",
    comment: "I have been buying my monthly diabetes and blood pressure medicines here for 10 years. They always give a genuine discount, the staff remembers my name, and they never have a stockout of my required medicines.",
    date: "02 July 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-3",
    name: "Anjali Kumari",
    rating: 5,
    role: "Working Mother",
    comment: "Excellent service. Last week, I urgently needed baby formula and diapers late in the evening. I sent the order over WhatsApp, and they kept it packed and ready for my husband to pick up within 15 minutes. Very reliable!",
    date: "25 May 2026",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-4",
    name: "Rajeev Sen",
    rating: 5,
    role: "Senior Citizen, Gaya",
    comment: "The staff is incredibly polite and helpful. They take the time to write the dosage instruction in simple Hindi on the medicine boxes so that I don't get confused. Their rates are also very reasonable.",
    date: "18 June 2026",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-5",
    name: "Meera Devi",
    rating: 5,
    role: "Homemaker",
    comment: "The owners are extremely honest. Once, I overpaid them by ₹500 by mistake. The next day when I went to the store, they remembered and returned my money. Highly trustworthy and respectful store in Gaya.",
    date: "04 July 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "test-6",
    name: "Vikram Rathore",
    rating: 5,
    role: "Customer",
    comment: "Whenever there is a rare medicine that is unavailable elsewhere in Gaya, New Mohini Medical Hall arranges it for me within 24 hours. Their WhatsApp inquiry service is extremely responsive.",
    date: "29 June 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you sell 100% genuine medicines? How do you ensure it?",
    answer: "Yes, absolutely. We source all our pharmaceutical drugs, OTC products, and medical equipment directly from authorized distributors and verified manufacturing units of companies (e.g., Cipla, Sun Pharma, Abbott). We hold a valid drug license and strictly avoid unverified third-party brokers.",
    category: "Medicines & Authenticity"
  },
  {
    id: "faq-2",
    question: "How can I order medicines through WhatsApp?",
    answer: "Ordering is incredibly simple. Just open our 'WhatsApp Order Form' on this website, upload a clear photo of your doctor's prescription, fill in your delivery details, and click 'Send via WhatsApp'. The formatted message will open in your WhatsApp app, and our pharmacist will verify it and confirm price and availability instantly.",
    category: "Ordering & Delivery"
  },
  {
    id: "faq-3",
    question: "Is a prescription mandatory for buying medicines?",
    answer: "For general OTC medicines, pain relief balms, vitamins, skin moisturizers, and baby products, you do not need a prescription. However, for Schedule H, H1, and X drugs (like antibiotics, strong painkillers, psychiatric meds, and cardiac drugs), a valid prescription from a registered medical practitioner is strictly required by Indian law.",
    category: "Medicines & Authenticity"
  },
  {
    id: "faq-4",
    question: "Do you offer home delivery of medicines in Gaya?",
    answer: "Yes, we provide home delivery within Gaya city limits, particularly in areas near Gol Bagicha, Tekari Road, and GB Road. For seniors or chronic patients ordering their monthly medicines, we offer special priority delivery. Standard delivery is done within 2 to 4 hours of order verification.",
    category: "Ordering & Delivery"
  },
  {
    id: "faq-5",
    question: "Do you offer discounts on medicines and health products?",
    answer: "Yes, we offer fixed customer-friendly discounts on all prescription drugs and health supplements. Regular chronic patients who buy monthly supplies get higher loyalty benefits. We believe in keeping healthcare accessible and affordable for everyone.",
    category: "Pricing & Loyalty"
  },
  {
    id: "faq-6",
    question: "What are your store timings, and are you open on Sundays?",
    answer: "Our store is open from Monday to Saturday from 08:30 AM to 10:00 PM. On Sundays, we operate from 09:00 AM to 08:00 PM so that our customers never face a gap in their emergency medical requirements.",
    category: "Store Information"
  },
  {
    id: "faq-7",
    question: "How do you store sensitive medicines like Insulin or vaccines?",
    answer: "We strictly adhere to international cold-chain guidelines. We have commercial-grade refrigerators backed by continuous power backup (Inverters and Generators) to maintain the optimal 2°C to 8°C temperatures required for insulins, vaccines, and liquid injections.",
    category: "Medicines & Authenticity"
  },
  {
    id: "faq-8",
    question: "Can I return or exchange purchased medicines?",
    answer: "Medicines can be returned or exchanged within 7 days of purchase, provided they are in their original sealed packing, strips are uncut, and you present the original cash memo. However, refrigerated medicines, vaccines, and custom surgical supplies cannot be returned due to safety and temperature compliance rules.",
    category: "Pricing & Loyalty"
  },
  {
    id: "faq-9",
    question: "What modes of payment do you accept?",
    answer: "We accept all modern payment options, including cash, UPI (PhonePe, Google Pay, Paytm, BHIM), debit and credit cards, and direct bank transfers. For home deliveries, you can pay online via UPI after receiving the items.",
    category: "Store Information"
  },
  {
    id: "faq-10",
    question: "If a specific medicine is out of stock, can you arrange it?",
    answer: "Yes, absolutely! If a specific medication is specialized or temporarily unavailable, you can register a request at our desk or on WhatsApp. We have a robust tie-up with national wholesalers and will arrange it for you within 12 to 24 hours.",
    category: "Ordering & Delivery"
  }
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: "tip-1",
    title: "Understanding Antibiotic Resistance: Why Dosage Completion Matters",
    excerpt: "Stopping your antibiotic course early can cause bacteria to mutate and return stronger. Learn how to consume antibiotics safely.",
    content: "One of the greatest threats to global health is antibiotic resistance. When you are prescribed a 5-day course of antibiotics, you might start feeling perfectly well by day 3 and stop taking the capsules. However, this is dangerous. Stopping early leaves the strongest, most resilient bacteria alive inside your body. These surviving bacteria adapt, mutate, and multiply, making future infections far harder to cure. Always complete your full prescribed course, and never self-medicate with antibiotics without a registered doctor's advice.",
    category: "Medicine Awareness",
    date: "10 July 2026",
    readTime: "3 min read",
    author: "Mr. Shashi Kumar (Pharmacist)",
    image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "tip-2",
    title: "How to Correctly Store Your Insulins and Liquid Medicines at Home",
    excerpt: "Storing your vital medications in incorrect temperatures can destroy their medical efficacy. Read our storage guide.",
    content: "Many biological drugs, especially Insulin, are highly sensitive to temperature fluctuations. Unopened insulin vials must be stored in the refrigerator between 2°C and 8°C. Never store them in the freezer, as freezing temperatures permanently deactivate the insulin protein. Once opened, insulin can be kept at room temperature (under 30°C) but must be used within 28 days. Avoid keeping medicines on window sills, in car dashboards, or in humid bathrooms, as light and humidity accelerate chemical degradation.",
    category: "Home Healthcare",
    date: "28 June 2026",
    readTime: "4 min read",
    author: "New Mohini Pharmacy Team",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "tip-3",
    title: "5 Crucial Health Markers You Should Regularly Monitor at Home",
    excerpt: "Simple home tests can warn you about silent health issues like diabetes or hypertension before they turn critical.",
    content: "Prevention is better than cure. Having simple digital medical devices at home allows you to track key vitals. 1. Blood Pressure: Ideal is 120/80 mmHg; track once a week. 2. Blood Sugar (Glucometer): Fasting should be under 100 mg/dL. 3. Oxygen Saturation (Pulse Oximeter): Normal SpO2 is 95% - 100%. 4. Body Temperature: Normal is 98.6°F. 5. Weight: Keep a track of sudden unexpected changes. Monitoring these keeps you informed and helps your doctor adjust your treatments accurately.",
    category: "Wellness & Devices",
    date: "15 May 2026",
    readTime: "5 min read",
    author: "Dr. Alok Ranjan (Medical Advisory)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=500&q=80"
  }
];

export const TIMELINE: TimelineEvent[] = [
  { year: "2005", title: "The Humble Beginning", description: "Established as a small retail chemist shop in Gol Bagicha, Gaya with a single vision: to sell certified, 100% genuine medicines." },
  { year: "2010", title: "Expanding Stock", description: "Doubled our drug SKU range to include rare oncology, nephrology, and neuro-psychiatric critical care life-saving formulations." },
  { year: "2016", title: "Cold Chain Integration", description: "Installed advanced computerized temperature-controlled coolers with full industrial generator backup to safely stock vaccines, insulins, and serum." },
  { year: "2021", title: "Digitalization & WhatsApp Support", description: "Launched WhatsApp ordering and quick home-delivery routes within Gaya city to serve bed-ridden patients and senior citizens." },
  { year: "2026", title: "Present Day Trust", description: "Now recognized as one of the most reliable and highly trusted multi-specialty pharmacies in Gaya, serving over 50,000+ happy families." }
];

export const GALLERY: GalleryImage[] = [
  { id: "g-1", url: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80", caption: "Our main medicine retail counter, styled for fast and hygienic dispensing.", category: "Store Front" },
  { id: "g-2", url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80", caption: "Well-sorted, clean racks categorized by chemical formula for immediate picking.", category: "Shelves" },
  { id: "g-3", url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80", caption: "Certified over-the-counter wellness products, dermatological creams, and baby foods.", category: "Products" },
  { id: "g-4", url: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80", caption: "High-precision electronic blood pressure monitors, blood sugar oximeters, and nebulizers.", category: "Medical Equipment" },
  { id: "g-5", url: "https://images.unsplash.com/photo-1626367300797-fa0547062cf2?auto=format&fit=crop&w=800&q=80", caption: "Our experienced pharmacists counseling a patient on prescribed dosage guidelines.", category: "Customers" },
  { id: "g-6", url: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80", caption: "A comprehensive range of generic and life-saving formulations under strict cold chain control.", category: "Shelves" }
];
