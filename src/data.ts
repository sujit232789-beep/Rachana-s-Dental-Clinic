import { Service, Testimonial, FAQItem, GalleryImage } from './types';

export const CLINIC_INFO = {
  name: "Rachana's Dental Clinic",
  doctorName: "Dr. Rachana D. Verma",
  degree: "B.D.S.",
  regNo: "A-19430",
  tagline: "Creating Healthy & Beautiful Smiles with Advanced Dental Care",
  subheading: "Experience painless, advanced, and personalized dental treatments from an experienced dentist using modern technology in a comfortable environment.",
  contact: {
    phone1: "9920997674",
    phone2: "9975954554",
    email: "drtothache73@gmail.com",
    whatsapp: "9920997674",
    address: "Accord Comercial Complex, 202, Above Vodafone Gallery, Opp Railway Station, Goregaon East, Mumbai, Maharashtra 400063",
    locationDetails: "(Just 1 Min Walking Distance from Goregaon Railway Station)",
    mapIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.8955217430155!2d72.85244587520963!3d19.16701558205466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b700203fcfbd%3A0xe543e0618037b51b!2sRachana&#39;s%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1782967000000!5m2!1sen!2sin"
  },
  timings: {
    weekdays: "Monday to Saturday: 10:00 AM - 2:00 PM & 5:00 PM - 8:30 PM",
    sundays: "Sundays: On Appointment Only"
  }
};

export const SERVICES: Service[] = [
  {
    id: "rct",
    title: "Root Canal Treatment",
    description: "Painless, state-of-the-art single-sitting rotary systems to save your natural teeth.",
    detailedDescription: "Save your infected or severely decayed teeth with our advanced single-sitting Root Canal Treatment. Using high-precision rotary instruments and digital apex locators, we eliminate infection and restore the tooth with virtually zero discomfort.",
    iconName: "ShieldCheck",
    category: "restorative"
  },
  {
    id: "implants",
    title: "Dental Implants",
    description: "Permanent, natural-looking artificial teeth replacement for missing teeth.",
    detailedDescription: "Restore your chewing function and smile confidence with premium bio-compatible titanium dental implants. Placed by expert hands, they act as permanent artificial tooth roots that look and feel completely natural.",
    iconName: "Layers",
    category: "restorative"
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description: "Instant bright white smile using modern safe bleaching and light-activated systems.",
    detailedDescription: "Brighten your smile by up to 8 shades in less than an hour! Our advanced, enamel-safe teeth whitening treatments safely lift deep stains caused by tea, coffee, food, or aging, leaving you with a radiant smile.",
    iconName: "Sparkles",
    category: "cosmetic"
  },
  {
    id: "smile-design",
    title: "Smile Designing",
    description: "Custom aesthetic redesign of your smile, tooth shape, length, and alignment.",
    detailedDescription: "Transform your appearance with custom Smile Designing. We analyze your facial symmetry, lip lines, and tooth proportions to craft a beautiful, harmonious smile using porcelain veneers, laminates, and composite artistry.",
    iconName: "Smile",
    category: "cosmetic"
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    description: "Veneers, composite bonding, and diastema closure for flawless tooth aesthetics.",
    detailedDescription: "Enhance your front teeth with state-of-the-art cosmetic bonding, ultra-thin porcelain veneers, and gap closures. We fix chipped, spaced, or slightly crooked teeth with minimally invasive techniques.",
    iconName: "Heart",
    category: "cosmetic"
  },
  {
    id: "invisible-braces",
    title: "Invisible Braces (Aligners)",
    description: "Straighten your teeth discretely, comfortably, and traceably with clear aligners.",
    detailedDescription: "Align your teeth without anyone noticing! Our premium clear aligners are custom-made, virtually invisible, comfortable, and removable, allowing you to enjoy your favorite foods and maintain excellent oral hygiene.",
    iconName: "EyeOff",
    category: "orthodontics"
  },
  {
    id: "metal-braces",
    title: "Metal & Ceramic Braces",
    description: "Reliable, high-precision traditional alignment systems for complex teeth alignment.",
    detailedDescription: "Achieve ideal jaw alignment and straight teeth using high-grade metal or tooth-colored ceramic braces. Ideal for children, teens, and adults with complex bite corrections.",
    iconName: "Activity",
    category: "orthodontics"
  },
  {
    id: "filling",
    title: "Tooth Filling & Restoration",
    description: "High-strength, composite, tooth-colored materials to treat dental cavities.",
    detailedDescription: "Repair cavities and broken teeth using top-grade, metal-free composite restorations. These materials are shaded to match your natural enamel perfectly, ensuring strong, invisible, and durable protection.",
    iconName: "FileSpreadsheet",
    category: "restorative"
  },
  {
    id: "extraction",
    title: "Gentle Tooth Extraction",
    description: "At-ease, painless extraction of non-savable or damaged teeth.",
    detailedDescription: "If a tooth is too severely damaged or loose to be saved, we perform exceptionally gentle, atraumatic extractions under local numbing, prioritizing preservation of the surrounding bone and fast healing.",
    iconName: "Trash",
    category: "surgical"
  },
  {
    id: "wisdom-tooth",
    title: "Wisdom Tooth Removal",
    description: "Surgical removal of painful, swollen, or impacted wisdom teeth.",
    detailedDescription: "Avoid jaw swelling, pain, and alignment damage. Our expert surgical team removes impacted or sideways-growing wisdom teeth painlessly under localized anesthesia, utilizing advanced sutures and rapid healing protocols.",
    iconName: "Scissors",
    category: "surgical"
  },
  {
    id: "cleaning",
    title: "Teeth Cleaning & Scaling",
    description: "Removal of plaque, tartar, and coffee/tobacco stains for fresh breath.",
    detailedDescription: "Keep your gums healthy and breath fresh! Using ultrasonic scaling technology and gentle polishing, we painlessly remove hardened plaque, yellow tartar, and stubborn stains that standard brushing cannot clear.",
    iconName: "Droplet",
    category: "preventive"
  },
  {
    id: "pediatric",
    title: "Pediatric (Kids) Dentistry",
    description: "Specialized, friendly, and pain-free dental care for children.",
    detailedDescription: "We make kids love the dentist! Our pediatric care includes fluoride applications, dental sealants, cavity fillings, and oral habit counseling, all delivered with extreme patience, storytelling, and an anxiety-free environment.",
    iconName: "Baby",
    category: "preventive"
  },
  {
    id: "crowns",
    title: "Crowns & Bridges",
    description: "Premium, highly durable metal-free Zirconia and Ceramic caps.",
    detailedDescription: "Protect weak teeth or replace missing teeth with our highly durable Zirconia and CAD-CAM milled ceramic crowns. CAD-CAM technology ensures a micron-level perfect fit and life-like shade mapping.",
    iconName: "Award",
    category: "restorative"
  },
  {
    id: "gum-treatment",
    title: "Gum & Periodontal Treatment",
    description: "Advanced deep scaling and root planing to treat bleeding and swelling gums.",
    detailedDescription: "Heal bleeding gums, bone loss, and bad breath (halitosis). We provide deep periodontal cleanings, root planing, and local drug delivery to strengthen the support structure of your natural teeth.",
    iconName: "HeartPulse",
    category: "preventive"
  },
  {
    id: "checkup",
    title: "Comprehensive Dental Checkup",
    description: "Thorough checkups with high-resolution intraoral cameras and diagnostics.",
    detailedDescription: "Prevention is better than cure. Our complete checkup includes a full clinical oral exam, digital low-radiation X-rays if needed, intraoral camera video scanning so you can see your teeth on screen, and a personalized dental wellness plan.",
    iconName: "Stethoscope",
    category: "preventive"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Pain-Free Treatment",
    description: "We utilize advanced localized numbing, modern computerized dental techniques, and a extremely gentle clinical touch to ensure an anxiety-free, comfortable experience.",
    iconName: "Heart"
  },
  {
    title: "Advanced Digital Equipment",
    description: "Equipped with high-resolution intraoral cameras, digital low-radiation RVG X-rays, modern rotary RCT systems, and micromotors for ultimate medical precision.",
    iconName: "Tv"
  },
  {
    title: "Highly Experienced Dentist",
    description: "Led by Dr. Rachana Verma (BDS, Reg No: A-19430), who brings over two decades of highly trusted, compassionate clinical expertise to Goregaon East.",
    iconName: "Award"
  },
  {
    title: "Affordable Treatment",
    description: "Premium, world-class dental materials and care priced transparently. Honest treatment recommendations without hidden charges or unnecessary procedures.",
    iconName: "CreditCard"
  },
  {
    title: "Sterilized Clinic",
    description: "Your safety is our top priority. We implement ultra-strict, multi-tier autoclave steam sterilization and medical-grade chemical disinfection protocols for every single instrument.",
    iconName: "Shield"
  },
  {
    title: "Personalized Care",
    description: "We never rush our patients. Every consultation is highly detailed, explaining options, viewing intraoral scans, and customizing treatment pathways to fit your schedule.",
    iconName: "User"
  },
  {
    title: "Emergency Dental Services",
    description: "Suffering from severe toothache, broken front tooth, or swelling? We prioritize dental emergencies with immediate same-day relief appointments.",
    iconName: "Zap"
  },
  {
    title: "Friendly Staff",
    description: "Our clinic is staffed with highly compassionate, welcoming, and skilled assistant clinicians who guide you smoothly through every step of your appointment.",
    iconName: "Users"
  },
  {
    title: "Easy Appointment Booking",
    description: "Book seamlessly online or via WhatsApp. Receive direct phone reminders, digital prescription logs, and hassle-free post-treatment follow-up check-ins.",
    iconName: "Calendar"
  },
  {
    title: "Prime Goregaon East Location",
    description: "Located at Accord Commercial Complex, Goregaon East. Exactly 1 minute walking distance from Goregaon railway station, making it highly accessible across Mumbai.",
    iconName: "MapPin"
  }
];

export const STATS = [
  { value: "20+", label: "Years of Trust" },
  { value: "15,000+", label: "Happy Smiles Crafted" },
  { value: "99.8%", label: "Painless Treatment Success" },
  { value: "5.0 ★", label: "Google Ratings" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan Mehra",
    role: "Goregaon East Resident",
    rating: 5,
    text: "I was extremely scared of Root Canal, but Dr. Rachana Verma made the process completely painless! She is so gentle and explains everything step by step. Her clinic is exceptionally clean and right next to the station, which is very convenient.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    date: "2 weeks ago"
  },
  {
    id: "t2",
    name: "Priya Sharma",
    role: "Business Consultant",
    rating: 5,
    text: "Got my smile designing (gummy smile correction) done here. The results are unbelievable! My confidence has skyrocketed. Dr. Rachana is an absolute artist when it comes to teeth aesthetics. The entire staff was very supportive.",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    date: "1 month ago"
  },
  {
    id: "t3",
    name: "Amit Patel",
    role: "Software Engineer",
    rating: 5,
    text: "Truly premium dental hospital experience in Goregaon! Extremely hygienic, uses advanced digital equipment, and charges are very reasonable compared to other high-end clinics. Highly recommend Dr. Rachana for dental implants.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    date: "3 weeks ago"
  },
  {
    id: "t4",
    name: "Dr. Sunita Deshmukh",
    role: "General Physician",
    rating: 5,
    text: "As a fellow medical professional, I am highly impressed by the sterilization standards maintained by Dr. Rachana Verma. She uses top-of-the-line autoclave technologies and single-use kits. A trustworthy dentist for your entire family.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
    date: "2 months ago"
  },
  {
    id: "t5",
    name: "Karan Malhotra",
    role: "Parent",
    rating: 5,
    text: "My 7-year-old daughter had a deep cavity filling. Dr. Rachana Verma was so sweet and patient. She made my daughter feel so comfortable that she didn't cry at all! Wonderful pediatric dentist in Mumbai.",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    date: "1 month ago"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "Is Root Canal Treatment painful at Rachana's Dental Clinic?",
    answer: "No, absolutely not! At our clinic, we use advanced digital rotary systems and high-efficiency local anesthesia. This makes the Root Canal Treatment completely pain-free. Most of our patients describe the feeling as very similar to a routine dental filling.",
    category: "RCT"
  },
  {
    id: "faq2",
    question: "What is the Dental Implant procedure like?",
    answer: "Dental Implants are placed in a simple, gentle surgical procedure under local anesthesia. A medical-grade titanium post is embedded in the jawbone to act as a tooth root. After a healing period (3-4 months) where the bone fuses with the implant, a highly durable, custom-milled zirconia crown is placed on top. It functions and feels 100% like a natural tooth.",
    category: "Implants"
  },
  {
    id: "faq3",
    question: "How long does Braces or Clear Aligner treatment take?",
    answer: "Traditional braces or clear aligners typically take between 6 to 18 months, depending on the severity of overcrowding or gaps. Clear aligners (invisible braces) are highly popular among working professionals and teens because they are completely transparent, removable, and comfortable.",
    category: "Orthodontics"
  },
  {
    id: "faq4",
    question: "At what age should children first visit the dentist?",
    answer: "We recommend that a child's first dental visit should be around their first birthday, or when their first tooth emerges. Dr. Rachana specializes in welcoming pediatric checkups to monitor jaw growth, teach proper brushing, and apply cavity-preventive fluoride treatments in a fun, positive environment.",
    category: "Pediatric"
  },
  {
    id: "faq5",
    question: "How do I care for my teeth after wisdom tooth removal?",
    answer: "After a wisdom tooth extraction, you should bite on a sterile gauze for 45 minutes, eat soft and cold foods (like ice cream or curd) for the first 24 hours, and avoid hot food, spitting, or using a straw. We will prescribe gentle painkillers and antibiotics to ensure a completely smooth and swelling-free recovery.",
    category: "Surgical"
  },
  {
    id: "faq6",
    question: "What should I do in case of a sudden dental emergency?",
    answer: "In a dental emergency (severe toothache, broken front tooth, knocked-out tooth, or severe bleeding), immediately call our clinic hotline at 9920997674 or WhatsApp us. We allocate emergency slots daily to ensure you receive immediate diagnostic relief, painless treatment, and stabilization.",
    category: "Emergency"
  }
];
