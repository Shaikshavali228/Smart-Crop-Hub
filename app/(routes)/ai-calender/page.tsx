// // app/page.tsx
// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import Head from 'next/head';

// // Web Speech API interfaces
// declare global {
//   interface Window {
//     webkitSpeechRecognition: any;
//     SpeechRecognition: any;
//   }
// }

// interface Translation {
//   title: string;
//   langSelectorLabel: string;
//   sidebarCropRec: string;
//   sidebarSoil: string;
//   sidebarIrrigation: string;
//   sidebarWeather: string;
//   tabsSpring: string;
//   tabsSummer: string;
//   tabsAutumn: string;
//   tabsWinter: string;
//   calendarTitle: string;
//   calendarDownload: string;
//   calendarPlanting: string;
//   calendarHarvesting: string;
//   formTitle: string;
//   currentCropLabel: string;
//   seasonLabel: string;
//   soilLabel: string;
//   regionLabel: string;
//   waterLabel: string;
//   additionalInfoLabel: string;
//   low: string;
//   medium: string;
//   high: string;
//   getRecommendations: string;
//   loading: string;
//   recTitle: string;
//   recPlaceholder: string;
//   speak: string;
//   error: string;
//   loadingMessage: string;
//   recommendationsTitle: string;
//   prevMonth: string;
//   nextMonth: string;
// }

// const translationsData: Record<string, Translation> = {
//   'en-US': {
//     title: "Seasonal Crop Planner & Calendar",
//     langSelectorLabel: "Language:",
//     sidebarCropRec: "Crop Recommendations", sidebarSoil: "Soil Analysis", sidebarIrrigation: "Irrigation Schedule", sidebarWeather: "Weather Forecast",
//     tabsSpring: "Spring", tabsSummer: "Summer", tabsAutumn: "Autumn", tabsWinter: "Winter",
//     calendarTitle: "Calendar", calendarDownload: "Download Calendar", calendarPlanting: "Planting", calendarHarvesting: "Harvesting",
//     formTitle: "Input Details", currentCropLabel: "Current Crop", seasonLabel: "Season/Month", soilLabel: "Soil Type", regionLabel: "Region", waterLabel: "Water Availability", additionalInfoLabel: "Additional Details",
//     low: "Low", medium: "Medium", high: "High", getRecommendations: "Get Recommendations", loading: "Generating...",
//     recTitle: "Recommendations", recPlaceholder: "Your personalized crop plan will appear here...", speak: "Speak", error: "Sorry, an error occurred. Please try again.",
//     loadingMessage: "Generating plan...",
//     recommendationsTitle: "Recommendations", prevMonth: "Previous", nextMonth: "Next",
//   },
//   'hi-IN': {
//     title: "मौसमी फसल योजनाकार और कैलेंडर",
//     langSelectorLabel: "भाषा:",
//     sidebarCropRec: "फसल की सिफारिशें", sidebarSoil: "मिट्टी विश्लेषण", sidebarIrrigation: "सिंचाई अनुसूची", sidebarWeather: "मौसम पूर्वानुमान",
//     tabsSpring: "वसंत", tabsSummer: "गर्मी", tabsAutumn: "शरद", tabsWinter: "सर्दी",
//     calendarTitle: "कैलेंडर", calendarDownload: "कैलेंडर डाउनलोड करें", calendarPlanting: "रोपण", calendarHarvesting: "कटाई",
//     formTitle: "विवरण दर्ज करें", currentCropLabel: "वर्तमान फसल", seasonLabel: "मौसम/महीना", soilLabel: "मिट्टी का प्रकार", regionLabel: "क्षेत्र", waterLabel: "पानी की उपलब्धता", additionalInfoLabel: "अतिरिक्त विवरण",
//     low: "कम", medium: "मध्यम", high: "उच्च", getRecommendations: "सिफारिशें प्राप्त करें", loading: "बनाया जा रहा है...",
//     recTitle: "सिफारिशें", recPlaceholder: "आपकी वैयक्तिकृत फसल योजना यहाँ दिखाई देगी...", speak: "बोलें", error: "क्षमा करें, एक त्रुटि हुई। कृपया पुनः प्रयास करें।",
//     loadingMessage: "योजना बना रहा हूँ...",
//     recommendationsTitle: "सिफारिशें", prevMonth: "पिछला", nextMonth: "अगला",
//   },
//   'ta-IN': {
//     title: "பருவகால பயிர் திட்டமிடுபவர் & நாட்காட்டி",
//     langSelectorLabel: "மொழி:",
//     sidebarCropRec: "பயிர் பரிந்துரைகள்", sidebarSoil: "மண் பகுப்பாய்வு", sidebarIrrigation: "நீர்ப்பாசன அட்டவணை", sidebarWeather: "வானிலை முன்னறிவிப்பு",
//     tabsSpring: "வசந்த காலம்", tabsSummer: "கோடை", tabsAutumn: "இலையுதிர் காலம்", tabsWinter: "குளிர்காலம்",
//     calendarTitle: "நாட்காட்டி", calendarDownload: "நாட்காட்டியைப் பதிவிறக்கு", calendarPlanting: "நடுதல்", calendarHarvesting: "அறுவடை",
//     formTitle: "விவரங்களை உள்ளிடவும்", currentCropLabel: "தற்போதைய பயிர்", seasonLabel: "பருவம்/மாதம்", soilLabel: "மண் வகை", regionLabel: "பகுதி", waterLabel: "நீர் கிடைக்கும் தன்மை", additionalInfoLabel: "கூடுதல் விவரங்கள்",
//     low: "குறைவு", medium: "நடுத்தரம்", high: "அதிகம்", getRecommendations: "பரிந்துரைகளைப் பெறுங்கள்", loading: "உருவாக்கப்படுகிறது...",
//     recTitle: "பரிந்துரைகள்", recPlaceholder: "உங்கள் தனிப்பயனாக்கப்பட்ட பயிர் திட்டம் இங்கே தோன்றும்...", speak: "பேசவும்", error: "மன்னிக்கவும், ஒரு பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
//     loadingMessage: "திட்டம் உருவாக்கப்படுகிறது...",
//     recommendationsTitle: "பரிந்துரைகள்",
//     prevMonth: "முந்தைய", nextMonth: "அடுத்தது",
//   },
//   'te-IN': {
//     title: "పంట మార్పిడి ప్లానర్ & క్యాలెండర్",
//     langSelectorLabel: "భాష:",
//     sidebarCropRec: "పంట సిఫార్సులు", sidebarSoil: "నేల విశ్లేషణ", sidebarIrrigation: "నీటిపారుదల షెడ్యూల్", sidebarWeather: "వాతావరణ సూచన",
//     tabsSpring: "వసంతం", tabsSummer: "వేసవి", tabsAutumn: "శరదృతువు", tabsWinter: "శీతాకాలం",
//     calendarTitle: "క్యాలెండర్", calendarDownload: "క్యాలెండర్ డౌన్‌లోడ్ చేయండి", calendarPlanting: "నాట్లు", calendarHarvesting: "కోత",
//     formTitle: "వివరాలను నమోదు చేయండి", currentCropLabel: "ప్రస్తుత పంట", seasonLabel: "సీజన్/నెల", soilLabel: "నేల రకం", regionLabel: "ప్రాంతం", waterLabel: "నీటి లభ్యత", additionalInfoLabel: "అదనపు వివరాలు",
//     low: "తక్కువ", medium: "మధ్యస్థం", high: "ఎక్కువ", getRecommendations: "సిఫార్సులు పొందండి", loading: "రూపొందిస్తుంది...",
//     recTitle: "సిఫార్సులు", recPlaceholder: "మీ వ్యక్తిగతీకరించిన పంట ప్రణాళిక ఇక్కడ కనిపిస్తుంది...", speak: "మాట్లాడండి", error: "క్షమించండి, ఒక లోపం జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి।",
//     loadingMessage: "లోడ్ అవుతోంది...",
//     recommendationsTitle: "సిఫార్సులు", prevMonth: "మునుపటిది", nextMonth: "తదుపరిది",
//   },
// };

// interface AiRecommendation {
//   cropName: string;
//   plantingPeriod: string;
//   harvestingPeriod: string;
//   recommendationText: string;
// }

// const getMonthIndex = (monthName: string): number => {
//   const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
//   return months.findIndex(m => monthName.toLowerCase().includes(m.toLowerCase()));
// };

// export default function SeasonalCropPlanner() {
//   const [translations, setTranslations] = useState<Translation>(translationsData['en-US']);
//   const [langCode, setLangCode] = useState('en-US');
//   const [activeTab, setActiveTab] = useState('Spring');
//   const [activeSidebarItem, setActiveSidebarItem] = useState('cropRec');
//   const [form, setForm] = useState({
//     currentCrop: "", season: "Summer", soil: "Sandy", region: "Coastal", water: "High", additionalInfo: ""
//   });
//   const [recommendationData, setRecommendationData] = useState<AiRecommendation | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());

//   const recognitionRef = useRef<any>(null);
//   const activeInputRef = useRef<keyof typeof form | null>(null);

//   useEffect(() => {
//     const browserLang = navigator.language;
//     const initialLang = translationsData[browserLang] ? browserLang : 'en-US';
//     setLangCode(initialLang);
//     setTranslations(translationsData[initialLang]);
//   }, []);

//   useEffect(() => {
//     setTranslations(translationsData[langCode]);
//   }, [langCode]);

//   useEffect(() => {
//     if (typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
//       recognitionRef.current = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
//       recognitionRef.current.lang = langCode;
//       recognitionRef.current.interimResults = false;
//       recognitionRef.current.onresult = (event: any) => {
//         const spoken = event.results[0][0].transcript;
//         if (activeInputRef.current) {
//           setForm((prev) => ({ ...prev, [activeInputRef.current!]: spoken }));
//         }
//       };
//       recognitionRef.current.onend = () => setListening(false);
//       recognitionRef.current.onerror = () => setListening(false);
//     }
//   }, [langCode]);

//   const startListening = (inputName: keyof typeof form) => {
//     if (recognitionRef.current && !listening) {
//       activeInputRef.current = inputName;
//       setListening(true);
//       recognitionRef.current.start();
//     }
//   };

//   const speakText = (text: string) => {
//     if (!("speechSynthesis" in window) || !text) return;
//     const cleanText = text.replace(/[*#`]/g, "");
//     const utter = new SpeechSynthesisUtterance(cleanText);
//     utter.lang = langCode;
//     window.speechSynthesis.speak(utter);
//   };

//   const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);
//     setRecommendationData(null);
    
//     try {
//       const res = await fetch("/api/ai-calender", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...form, activeTab, lang: langCode.split('-')[0] }),
//       });
//       const data = await res.json();

//       // FIX: Safely extract JSON using a regex
//       const jsonMatch = data.reply.match(/\{[\s\S]*\}/);
//       if (jsonMatch) {
//           const aiResponse = JSON.parse(jsonMatch[0]);
//           setRecommendationData(aiResponse);
//       } else {
//           setRecommendationData({
//               cropName: translations.error,
//               plantingPeriod: "N/A",
//               harvestingPeriod: "N/A",
//               recommendationText: data.reply || translations.error
//           });
//       }
      
//     } catch (err) {
//       console.error(err);
//       setRecommendationData({
//         cropName: translations.error,
//         plantingPeriod: translations.error,
//         harvestingPeriod: translations.error,
//         recommendationText: translations.error
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const tabs = [
//     { id: 'Spring', label: translations.tabsSpring },
//     { id: 'Summer', label: translations.tabsSummer },
//     { id: 'Autumn', label: translations.tabsAutumn },
//     { id: 'Winter', label: translations.tabsWinter },
//   ];

//   const getCalendar = (monthIndex: number, year: number) => {
//     const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
//     const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
//     const calendarDays = [];

//     for (let i = 0; i < firstDayOfMonth; i++) {
//         calendarDays.push(null);
//     }
//     for (let i = 1; i <= daysInMonth; i++) {
//         calendarDays.push(i);
//     }
//     return calendarDays;
//   };
  
//   const currentMonthName = new Date(new Date().getFullYear(), calendarMonth).toLocaleString(langCode, { month: 'long', year: 'numeric' });
//   const calendarDays = getCalendar(calendarMonth, new Date().getFullYear());
  
//   const plantingMonthIndex = recommendationData ? getMonthIndex(recommendationData.plantingPeriod) : -1;
//   const harvestingMonthIndex = recommendationData ? getMonthIndex(recommendationData.harvestingPeriod) : -1;

//   const isPlantingMonth = plantingMonthIndex === calendarMonth;
//   const isHarvestingMonth = harvestingMonthIndex === calendarMonth;

//   return (
//     <div className="flex min-h-screen bg-green-50 font-sans text-gray-800">
//       <Head>
//         <title>{translations.title}</title>
//       </Head>
      
//       <aside className="w-64 bg-green-800 text-white p-6 hidden md:block">
//         <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10V4.004a.999.999 0 00-1-1h-2a1 1 0 00-1 1V10H6.004a.999.999 0 00-1 1v2a1 1 0 001 1H10v6.004a.999.999 0 001 1h2a1 1 0 001-1V14h6.004a.999.999 0 001-1v-2a1 1 0 00-1-1H14z" /></svg>
//           {translations.title}
//         </h2>
//         <nav className="space-y-4">
//           <a onClick={() => setActiveSidebarItem('cropRec')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'cropRec' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
//             {translations.sidebarCropRec}
//           </a>
//           <a onClick={() => setActiveSidebarItem('soilAnalysis')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'soilAnalysis' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3 1.343 3 3v1a3 3 0 01-3 3h-1a3 3 0 01-3-3v-1a3 3 0 013-3z" /></svg>
//             {translations.sidebarSoil}
//           </a>
//           <a onClick={() => setActiveSidebarItem('irrigation')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'irrigation' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
//             {translations.sidebarIrrigation}
//           </a>
//           <a onClick={() => setActiveSidebarItem('weather')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'weather' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.691 2.222L3 15z" /></svg>
//             {translations.sidebarWeather}
//           </a>
//         </nav>
//       </aside>

//       <main className="flex-1 p-8">
//         <div className="flex justify-between items-center pb-8 border-b-2 border-gray-200">
//           <h1 className="text-3xl font-bold">{translations.title}</h1>
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <label htmlFor="lang-select" className="text-sm font-medium text-gray-700">{translations.langSelectorLabel}</label>
//               <select
//                 id="lang-select"
//                 value={langCode}
//                 onChange={(e) => setLangCode(e.target.value as 'en-US' | 'hi-IN' | 'ta-IN' | 'te-IN')}
//                 className="p-2 rounded-lg border-2 border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//               >
//                 <option value="en-US">English</option>
//                 <option value="hi-IN">Hindi</option>
//                 <option value="ta-IN">Tamil</option>
//                 <option value="te-IN">Telugu</option>
//               </select>
//             </div>
//             <button className="p-2 rounded-lg bg-green-500 text-white">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
//             </button>
//           </div>
//         </div>

//         <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
//           <div className="bg-white p-6 rounded-xl shadow-lg">
//             <h2 className="text-xl font-bold mb-4">{translations.calendarTitle}</h2>
//             <div className="flex gap-2 mb-4">
//               {tabs.map(tab => (
//                 <button
//                   key={tab.id}
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`px-4 py-2 rounded-full font-medium transition-colors ${
//                     activeTab === tab.id ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
//                 >
//                   {tab.label}
//                 </button>
//               ))}
//             </div>
//             <div className="bg-gray-100 p-4 rounded-lg text-center">
//               <div className="flex justify-between items-center mb-2">
//                 <button onClick={() => setCalendarMonth(prev => (prev - 1 + 12) % 12)} className="text-gray-600 hover:text-gray-800 transition-colors">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
//                 </button>
//                 <p className="text-lg font-semibold">{new Date(new Date().getFullYear(), calendarMonth).toLocaleString(langCode, { month: 'long', year: 'numeric' })}</p>
//                 <button onClick={() => setCalendarMonth(prev => (prev + 1) % 12)} className="text-gray-600 hover:text-gray-800 transition-colors">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10l-3.293-3.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
//                 </button>
//               </div>
//               <div className="mt-4 flex flex-col items-center">
//                 <div className="grid grid-cols-7 text-center text-sm font-medium w-full">
//                   {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => <div key={i} className="py-2 text-gray-500">{day}</div>)}
//                   {getCalendar(calendarMonth, new Date().getFullYear()).map((day, i) => {
//                     const isPlanting = recommendationData && getMonthIndex(recommendationData.plantingPeriod) === calendarMonth;
//                     const isHarvesting = recommendationData && getMonthIndex(recommendationData.harvestingPeriod) === calendarMonth;

//                     return (
//                         <div key={i} className={`relative py-2 border border-gray-100 ${
//                           day === null ? 'bg-transparent' : ''
//                         } ${
//                           isPlanting ? 'bg-green-200 text-green-800 font-semibold' : ''
//                         } ${
//                           isHarvesting ? 'bg-yellow-200 text-yellow-800 font-semibold' : ''
//                         }`}>
//                           {day}
//                         </div>
//                     );
//                   })}
//                 </div>
//                 {recommendationData && (
//                   <div className="mt-4 text-sm font-medium text-gray-600">
//                     <p className="text-green-800">{translations.calendarPlanting}: {recommendationData.plantingPeriod}</p>
//                     <p className="text-yellow-800">{translations.calendarHarvesting}: {recommendationData.harvestingPeriod}</p>
//                   </div>
//                 )}
//                 <button 
//                   onClick={() => alert('Calendar download initiated!')} 
//                   className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
//                   {translations.calendarDownload}
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-lg">
//             <h2 className="text-xl font-bold mb-4">{translations.formTitle}</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label htmlFor="currentCrop" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.currentCropLabel}</label>
//                 <div className="flex items-center gap-2 mt-1">
//                   <input type="text" name="currentCrop" id="currentCrop" value={form.currentCrop} onChange={handleFormChange} placeholder="e.g., Paddy" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
//                   <button type="button" onClick={() => startListening('currentCrop')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for current crop">🎤</button>
//                 </div>
//               </div>
//               <div>
//                 <label htmlFor="season" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.seasonLabel}</label>
//                 <select name="season" id="season" value={form.season} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
//                   <option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option><option>Kharif</option><option>Rabi</option><option>Zaid</option>
//                 </select>
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label htmlFor="soil" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.soilLabel}</label>
//                   <div className="flex items-center gap-2 mt-1">
//                     <input type="text" name="soil" id="soil" value={form.soil} onChange={handleFormChange} placeholder="e.g., Sandy" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
//                     <button type="button" onClick={() => startListening('soil')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for soil type">🎤</button>
//                   </div>
//                 </div>
//                 <div>
//                   <label htmlFor="region" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.regionLabel}</label>
//                   <div className="flex items-center gap-2 mt-1">
//                     <input type="text" name="region" id="region" value={form.region} onChange={handleFormChange} placeholder="e.g., Coastal" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
//                     <button type="button" onClick={() => startListening('region')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for region">🎤</button>
//                   </div>
//                 </div>
//               </div>
//               <div>
//                 <label htmlFor="water" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.waterLabel}</label>
//                 <div className="flex items-center gap-2 mt-1">
//                   <select name="water" id="water" value={form.water} onChange={handleFormChange} className="flex-grow rounded-md border-gray-300 shadow-sm p-2">
//                     <option value="High">{translations.high}</option><option value="Medium">{translations.medium}</option><option value="Low">{translations.low}</option>
//                   </select>
//                 </div>
//               </div>
//               <button type="submit" disabled={loading} className="w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 transition-colors disabled:bg-gray-400">
//                 {loading ? translations.loading : translations.getRecommendations}
//               </button>
//             </form>
//           </div>
//         </div>

//         <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
//           <div className="flex items-center justify-between">
//             <h2 className="text-xl font-bold">{translations.recommendationsTitle}</h2>
//             <button onClick={() => speakText(recommendationData?.recommendationText || "")} disabled={!recommendationData} className="p-2 text-gray-500 hover:text-green-600 transition-colors disabled:text-gray-400">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" /></svg>
//             </button>
//           </div>
//           <p className="mt-4 text-gray-700 whitespace-pre-wrap">
//             {recommendationData?.recommendationText || translations.recPlaceholder}
//           </p>
//         </div>
//       </main>
//     </div>
//   );
// }

// app/page.tsx
"use client";
import React, { useState, useEffect, useRef } from "react";
import Head from 'next/head';

// Web Speech API interfaces
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

interface Translation {
  title: string;
  langSelectorLabel: string;
  sidebarCropRec: string;
  sidebarSoil: string;
  sidebarIrrigation: string;
  sidebarWeather: string;
  tabsSpring: string;
  tabsSummer: string;
  tabsAutumn: string;
  tabsWinter: string;
  calendarTitle: string;
  calendarDownload: string;
  calendarPlanting: string;
  calendarHarvesting: string;
  formTitle: string;
  currentCropLabel: string;
  seasonLabel: string;
  soilLabel: string;
  regionLabel: string;
  waterLabel: string;
  additionalInfoLabel: string;
  low: string;
  medium: string;
  high: string;
  getRecommendations: string;
  loading: string;
  recTitle: string;
  recPlaceholder: string;
  speak: string;
  error: string;
  loadingMessage: string;
  recommendationsTitle: string;
  prevMonth: string;
  nextMonth: string;
  downloadPdf: string;
  pdfTitle: string;
  pdfSubtitle: string;
}

const translationsData: Record<string, Translation> = {
  'en-US': {
    title: "Seasonal Crop Planner & Calendar",
    langSelectorLabel: "Language:",
    sidebarCropRec: "Crop Recommendations", sidebarSoil: "Soil Analysis", sidebarIrrigation: "Irrigation Schedule", sidebarWeather: "Weather Forecast",
    tabsSpring: "Spring", tabsSummer: "Summer", tabsAutumn: "Autumn", tabsWinter: "Winter",
    calendarTitle: "Calendar", calendarDownload: "Download Calendar", calendarPlanting: "Planting", calendarHarvesting: "Harvesting",
    formTitle: "Input Details", currentCropLabel: "Current Crop", seasonLabel: "Season/Month", soilLabel: "Soil Type", regionLabel: "Region", waterLabel: "Water Availability", additionalInfoLabel: "Additional Details",
    low: "Low", medium: "Medium", high: "High", getRecommendations: "Get Recommendations", loading: "Generating...",
    recTitle: "Recommendations", recPlaceholder: "Your personalized crop plan will appear here...", speak: "Speak", error: "Sorry, an error occurred. Please try again.",
    loadingMessage: "Generating plan...",
    recommendationsTitle: "Recommendations", prevMonth: "Previous", nextMonth: "Next",
    downloadPdf: "Download Plan as PDF", pdfTitle: "Crop Plan Details", pdfSubtitle: "Generated by the Seasonal Crop Planner",
  },
  'hi-IN': {
    title: "मौसमी फसल योजनाकार और कैलेंडर",
    langSelectorLabel: "भाषा:",
    sidebarCropRec: "फसल की सिफारिशें", sidebarSoil: "मिट्टी विश्लेषण", sidebarIrrigation: "सिंचाई अनुसूची", sidebarWeather: "मौसम पूर्वानुमान",
    tabsSpring: "वसंत", tabsSummer: "गर्मी", tabsAutumn: "शरद", tabsWinter: "सर्दी",
    calendarTitle: "कैलेंडर", calendarDownload: "कैलेंडर डाउनलोड करें", calendarPlanting: "रोपण", calendarHarvesting: "कटाई",
    formTitle: "विवरण दर्ज करें", currentCropLabel: "वर्तमान फसल", seasonLabel: "मौसम/महीना", soilLabel: "मिट्टी का प्रकार", regionLabel: "क्षेत्र", waterLabel: "पानी की उपलब्धता", additionalInfoLabel: "अतिरिक्त विवरण",
    low: "कम", medium: "मध्यम", high: "उच्च", getRecommendations: "सिफारिशें प्राप्त करें", loading: "बनाया जा रहा है...",
    recTitle: "सिफारिशें", recPlaceholder: "आपकी वैयक्तिकृत फसल योजना यहाँ दिखाई देगी...", speak: "बोलें", error: "क्षमा करें, एक त्रुटि हुई। कृपया पुनः प्रयास करें।",
    loadingMessage: "योजना बना रहा हूँ...",
    recommendationsTitle: "सिफारिशें", prevMonth: "पिछला", nextMonth: "अगला",
    downloadPdf: "योजना को PDF के रूप में डाउनलोड करें", pdfTitle: "फसल योजना का विवरण", pdfSubtitle: "मौसमी फसल योजनाकार द्वारा उत्पन्न",
  },
  'ta-IN': {
    title: "பருவகால பயிர் திட்டமிடுபவர் & நாட்காட்டி",
    langSelectorLabel: "மொழி:",
    sidebarCropRec: "பயிர் பரிந்துரைகள்", sidebarSoil: "மண் பகுப்பாய்வு", sidebarIrrigation: "நீர்ப்பாசன அட்டவணை", sidebarWeather: "வானிலை முன்னறிவிப்பு",
    tabsSpring: "வசந்த காலம்", tabsSummer: "கோடை", tabsAutumn: "இலையுதிர் காலம்", tabsWinter: "குளிர்காலம்",
    calendarTitle: "நாட்காட்டி", calendarDownload: "நாட்காட்டியைப் பதிவிறக்கு", calendarPlanting: "நடுதல்", calendarHarvesting: "அறுவடை",
    formTitle: "விவரங்களை உள்ளிடவும்", currentCropLabel: "தற்போதைய பயிர்", seasonLabel: "பருவம்/மாதம்", soilLabel: "மண் வகை", regionLabel: "பகுதி", waterLabel: "நீர் கிடைக்கும் தன்மை", additionalInfoLabel: "கூடுதல் விவரங்கள்",
    low: "குறைவு", medium: "நடுத்தரம்", high: "அதிகம்", getRecommendations: "பரிந்துரைகளைப் பெறுங்கள்", loading: "உருவாக்கப்படுகிறது...",
    recTitle: "பரிந்துரைகள்", recPlaceholder: "உங்கள் தனிப்பயனாக்கப்பட்ட பயிர் திட்டம் இங்கே தோன்றும்...", speak: "பேசவும்", error: "மன்னிக்கவும், ஒரு பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
    loadingMessage: "திட்டம் உருவாக்கப்படுகிறது...",
    recommendationsTitle: "பரிந்துரைகள்", prevMonth: "முந்தைய", nextMonth: "அடுத்தது",
    downloadPdf: "திட்டத்தை PDF ஆகப் பதிவிறக்கு", pdfTitle: "பயிர் திட்ட விவரங்கள்", pdfSubtitle: "பருவகால பயிர் திட்டமிடுபவரால் உருவாக்கப்பட்டது",
  },
  'te-IN': {
    title: "పంట మార్పిడి ప్లానర్ & క్యాలెండర్",
    langSelectorLabel: "భాష:",
    sidebarCropRec: "పంట సిఫార్సులు", sidebarSoil: "నేల విశ్లేషణ", sidebarIrrigation: "నీటిపారుదల షెడ్యూల్", sidebarWeather: "వాతావరణ సూచన",
    tabsSpring: "వసంతం", tabsSummer: "వేసవి", tabsAutumn: "శరదృతువు", tabsWinter: "శీతాకాలం",
    calendarTitle: "క్యాలెండర్", calendarDownload: "క్యాలెండర్ డౌన్‌లోడ్ చేయండి", calendarPlanting: "నాట్లు", calendarHarvesting: "కోత",
    formTitle: "వివరాలను నమోదు చేయండి", currentCropLabel: "ప్రస్తుత పంట", seasonLabel: "సీజన్/నెల", soilLabel: "నేల రకం", regionLabel: "ప్రాంతం", waterLabel: "నీటి లభ్యత", additionalInfoLabel: "అదనపు వివరాలు",
    low: "తక్కువ", medium: "మధ్యస్థం", high: "ఎక్కువ", getRecommendations: "సిఫార్సులు పొందండి", loading: "రూపొందిస్తుంది...",
    recTitle: "సిఫార్సులు", recPlaceholder: "మీ వ్యక్తిగతీకరించిన పంట ప్రణాళిక ఇక్కడ కనిపిస్తుంది...", speak: "మాట్లాడండి", error: "క్షమించండి, ఒక లోపం జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి।",
    loadingMessage: "లోడ్ అవుతోంది...",
    recommendationsTitle: "సిఫార్సులు", prevMonth: "మునుపటిది", nextMonth: "తదుపరిది",
    downloadPdf: "ప్లాన్‌ను PDFగా డౌన్‌లోడ్ చేయండి", pdfTitle: "పంట ప్రణాళిక వివరాలు", pdfSubtitle: "మౌసమీ పంట ప్లానర్ ద్వారా రూపొందించబడింది",
  },
};

// Interface for AI's combined JSON response
interface AiRecommendation {
  calendarData: {
    cropName: string;
    plantingPeriod: string;
    harvestingPeriod: string;
    recommendationText: string;
  };
  pdfContent: string;
}

const getMonthIndex = (monthName: string): number => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return months.findIndex(m => monthName.toLowerCase().includes(m.toLowerCase()));
};

export default function SeasonalCropPlanner() {
  const [translations, setTranslations] = useState<Translation>(translationsData['en-US']);
  const [langCode, setLangCode] = useState('en-US');
  const [activeTab, setActiveTab] = useState('Spring');
  const [activeSidebarItem, setActiveSidebarItem] = useState('cropRec');
  const [form, setForm] = useState({
    currentCrop: "", season: "Summer", soil: "Sandy", region: "Coastal", water: "High", additionalInfo: ""
  });
  const [recommendationData, setRecommendationData] = useState<AiRecommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());

  const recognitionRef = useRef<any>(null);
  const activeInputRef = useRef<keyof typeof form | null>(null);

  useEffect(() => {
    const browserLang = navigator.language;
    const initialLang = translationsData[browserLang] ? browserLang : 'en-US';
    setLangCode(initialLang);
    setTranslations(translationsData[initialLang]);
  }, []);

  useEffect(() => {
    setTranslations(translationsData[langCode]);
  }, [langCode]);

  useEffect(() => {
    if (typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      recognitionRef.current = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognitionRef.current.lang = langCode;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.onresult = (event: any) => {
        const spoken = event.results[0][0].transcript;
        if (activeInputRef.current) {
          setForm((prev) => ({ ...prev, [activeInputRef.current!]: spoken }));
        }
      };
      recognitionRef.current.onend = () => setListening(false);
      recognitionRef.current.onerror = () => setListening(false);
    }
  }, [langCode]);

  const startListening = (inputName: keyof typeof form) => {
    if (recognitionRef.current && !listening) {
      activeInputRef.current = inputName;
      setListening(true);
      recognitionRef.current.start();
    }
  };

  const speakText = (text: string) => {
    if (!("speechSynthesis" in window) || !text) return;
    const cleanText = text.replace(/[*#`]/g, "");
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = langCode;
    window.speechSynthesis.speak(utter);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setRecommendationData(null);
    
    try {
      const res = await fetch("/api/ai-calender", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, activeTab, lang: langCode.split('-')[0] }),
      });
      const data = await res.json();

      // FIX: Safely extract JSON using a regex
      const jsonMatch = data.reply.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
          const aiResponse = JSON.parse(jsonMatch[0]);
          setRecommendationData(aiResponse);
      } else {
          setRecommendationData({
            calendarData: {
                cropName: translations.error,
                plantingPeriod: "N/A",
                harvestingPeriod: "N/A",
                recommendationText: translations.error,
            },
            pdfContent: translations.error
          });
      }
      
    } catch (err) {
      console.error(err);
      setRecommendationData({
        calendarData: {
            cropName: translations.error,
            plantingPeriod: translations.error,
            harvestingPeriod: translations.error,
            recommendationText: translations.error
        },
        pdfContent: translations.error
      });
    } finally {
      setLoading(false);
    }
  };

  const generatePdf = async () => {
    if (!recommendationData || !recommendationData.pdfContent) return;
    // This is a mock implementation of a PDF download
    const docText = recommendationData.pdfContent;
    const filename = `Crop_Plan_${recommendationData.calendarData.cropName}_${langCode}.txt`;
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(docText));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const tabs = [
    { id: 'Spring', label: translations.tabsSpring },
    { id: 'Summer', label: translations.tabsSummer },
    { id: 'Autumn', label: translations.tabsAutumn },
    { id: 'Winter', label: translations.tabsWinter },
  ];

  const getCalendar = (monthIndex: number, year: number) => {
    const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const calendarDays = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        calendarDays.push(i);
    }
    return calendarDays;
  };
  
  const currentMonthName = new Date(new Date().getFullYear(), calendarMonth).toLocaleString(langCode, { month: 'long', year: 'numeric' });
  const calendarDays = getCalendar(calendarMonth, new Date().getFullYear());
  
  const plantingMonthIndex = recommendationData ? getMonthIndex(recommendationData.calendarData.plantingPeriod) : -1;
  const harvestingMonthIndex = recommendationData ? getMonthIndex(recommendationData.calendarData.harvestingPeriod) : -1;

  const isPlantingMonth = plantingMonthIndex === calendarMonth;
  const isHarvestingMonth = harvestingMonthIndex === calendarMonth;

  return (
    
    <div className="flex min-h-screen bg-green-50 font-sans text-gray-800">
      <Head>
        <title>{translations.title}</title>
      </Head>
      
      <aside className="w-64 bg-green-800 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10V4.004a.999.999 0 00-1-1h-2a1 1 0 00-1 1V10H6.004a.999.999 0 00-1 1v2a1 1 0 001 1H10v6.004a.999.999 0 001 1h2a1 1 0 001-1V14h6.004a.999.999 0 001-1v-2a1 1 0 00-1-1H14z" /></svg>
          {translations.title}
        </h2>
        <nav className="space-y-4">
          <a onClick={() => setActiveSidebarItem('cropRec')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'cropRec' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
            {translations.sidebarCropRec}
          </a>
          <a onClick={() => setActiveSidebarItem('soilAnalysis')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'soilAnalysis' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3 1.343 3 3v1a3 3 0 01-3 3h-1a3 3 0 01-3-3v-1a3 3 0 013-3z" /></svg>
            {translations.sidebarSoil}
          </a>
          <a onClick={() => setActiveSidebarItem('irrigation')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'irrigation' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            {translations.sidebarIrrigation}
          </a>
          <a onClick={() => setActiveSidebarItem('weather')} className={`cursor-pointer flex items-center gap-3 p-3 rounded-lg ${activeSidebarItem === 'weather' ? 'bg-green-700' : 'hover:bg-green-700'} transition-colors`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.691 2.222L3 15z" /></svg>
            {translations.sidebarWeather}
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center pb-8 border-b-2 border-gray-200">
          <h1 className="text-3xl font-bold">{translations.title}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="lang-select" className="text-sm font-medium text-gray-700">{translations.langSelectorLabel}</label>
              <select
                id="lang-select"
                value={langCode}
                onChange={(e) => setLangCode(e.target.value as 'en-US' | 'hi-IN' | 'ta-IN' | 'te-IN')}
                className="p-2 rounded-lg border-2 border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="en-US">English</option>
                <option value="hi-IN">Hindi</option>
                <option value="ta-IN">Tamil</option>
                <option value="te-IN">Telugu</option>
              </select>
            </div>
            <button className="p-2 rounded-lg bg-green-500 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">{translations.calendarTitle}</h2>
            <div className="flex gap-2 mb-4">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    activeTab === tab.id ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="bg-gray-100 p-4 rounded-lg text-center">
              <div className="flex justify-between items-center mb-2">
                <button onClick={() => setCalendarMonth(prev => (prev - 1 + 12) % 12)} className="text-gray-600 hover:text-gray-800 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </button>
                <p className="text-lg font-semibold">{new Date(new Date().getFullYear(), calendarMonth).toLocaleString(langCode, { month: 'long', year: 'numeric' })}</p>
                <button onClick={() => setCalendarMonth(prev => (prev + 1) % 12)} className="text-gray-600 hover:text-gray-800 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10l-3.293-3.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                </button>
              </div>
              <div className="mt-4 flex flex-col items-center">
                <div className="grid grid-cols-7 text-center text-sm font-medium w-full">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => <div key={i} className="py-2 text-gray-500">{day}</div>)}
                  {getCalendar(calendarMonth, new Date().getFullYear()).map((day, i) => {
                    const isPlanting = recommendationData && getMonthIndex(recommendationData.calendarData.plantingPeriod) === calendarMonth;
                    const isHarvesting = recommendationData && getMonthIndex(recommendationData.calendarData.harvestingPeriod) === calendarMonth;

                    return (
                        <div key={i} className={`relative py-2 border border-gray-100 ${
                          day === null ? 'bg-transparent' : ''
                        } ${
                          isPlanting ? 'bg-green-200 text-green-800 font-semibold' : ''
                        } ${
                          isHarvesting ? 'bg-yellow-200 text-yellow-800 font-semibold' : ''
                        }`}>
                          {day}
                        </div>
                    );
                  })}
                </div>
                {recommendationData && (
                  <div className="mt-4 text-sm font-medium text-gray-600">
                    <p className="text-green-800">{translations.calendarPlanting}: {recommendationData.calendarData.plantingPeriod}</p>
                    <p className="text-yellow-800">{translations.calendarHarvesting}: {recommendationData.calendarData.harvestingPeriod}</p>
                  </div>
                )}
                <button 
                  onClick={() => alert('Calendar download initiated!')} 
                  className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                  {translations.calendarDownload}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">{translations.formTitle}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="currentCrop" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.currentCropLabel}</label>
                <div className="flex items-center gap-2 mt-1">
                  <input type="text" name="currentCrop" id="currentCrop" value={form.currentCrop} onChange={handleFormChange} placeholder="e.g., Paddy" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
                  <button type="button" onClick={() => startListening('currentCrop')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for current crop">🎤</button>
                </div>
              </div>
              <div>
                <label htmlFor="season" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.seasonLabel}</label>
                <select name="season" id="season" value={form.season} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
                  <option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option><option>Kharif</option><option>Rabi</option><option>Zaid</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="soil" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.soilLabel}</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input type="text" name="soil" id="soil" value={form.soil} onChange={handleFormChange} placeholder="e.g., Sandy" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
                    <button type="button" onClick={() => startListening('soil')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for soil type">🎤</button>
                  </div>
                </div>
                <div>
                  <label htmlFor="region" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.regionLabel}</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input type="text" name="region" id="region" value={form.region} onChange={handleFormChange} placeholder="e.g., Coastal" className="flex-grow rounded-md border-gray-300 shadow-sm p-2" />
                    <button type="button" onClick={() => startListening('region')} className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors" aria-label="Voice input for region">🎤</button>
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="water" className="flex text-sm font-medium text-gray-700 items-center gap-1">{translations.waterLabel}</label>
                <div className="flex items-center gap-2 mt-1">
                  <select name="water" id="water" value={form.water} onChange={handleFormChange} className="flex-grow rounded-md border-gray-300 shadow-sm p-2">
                    <option value="High">{translations.high}</option><option value="Medium">{translations.medium}</option><option value="Low">{translations.low}</option>
                  </select>
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 transition-colors disabled:bg-gray-400">
                {loading ? translations.loading : translations.getRecommendations}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">{translations.recommendationsTitle}</h2>
            <button onClick={() => speakText(recommendationData?.calendarData.recommendationText || "")} disabled={!recommendationData} className="p-2 text-gray-500 hover:text-green-600 transition-colors disabled:text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" /></svg>
            </button>
          </div>
          <p className="mt-4 text-gray-700 whitespace-pre-wrap">
            {recommendationData?.calendarData.recommendationText || translations.recPlaceholder}
          </p>
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">{translations.pdfTitle}</h2>
            <button
                onClick={generatePdf}
                disabled={!recommendationData?.pdfContent}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 13.586V8z" clipRule="evenodd" /></svg>
                {translations.downloadPdf}
            </button>
          </div>
          <p className="text-sm text-gray-600 whitespace-pre-wrap">
              {recommendationData?.pdfContent || "Detailed PDF content will appear here after generation."}
          </p>
        </div>
      </main>
    </div>
  );
}