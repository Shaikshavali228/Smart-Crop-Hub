// // app/page.tsx
// "use client";
// import React, { useState, useEffect, useRef } from "react";

// // Web Speech API interfaces
// declare global {
//   interface Window {
//     webkitSpeechRecognition: any;
//     SpeechRecognition: any;
//   }
// }

// interface Translation {
//   title: string;
//   subtitle: string;
//   speakButton: string;
//   listenButton: string;
//   getRecommendations: string;
//   inputPlaceholder: string;
//   currentCropLabel: string;
//   seasonLabel: string;
//   soilLabel: string;
//   regionLabel: string;
//   waterLabel: string;
//   low: string;
//   medium: string;
//   high: string;
//   recommendationsTitle: string;
//   aiRecommendations: string;
//   loadingMessage: string;
//   conversationPlaceholder: string;
//   error: string;
//   selectLanguage: string;
//   warningSameFamily: string;
// }

// const translationsData: Record<string, Translation> = {
//   en: {
//     title: "Crop Rotation Planner 🌾",
//     subtitle: "Get multilingual crop recommendations based on your farming conditions.",
//     speakButton: "Speak",
//     listenButton: "Listening...",
//     getRecommendations: "Get Recommendations",
//     inputPlaceholder: "Enter additional details...",
//     currentCropLabel: "Current Crop",
//     seasonLabel: "Season/Month",
//     soilLabel: "Soil Type",
//     regionLabel: "Region",
//     waterLabel: "Water Availability",
//     low: "Low",
//     medium: "Medium",
//     high: "High",
//     recommendationsTitle: "Recommendations",
//     aiRecommendations: "AI Recommendations",
//     loadingMessage: "Loading...",
//     conversationPlaceholder: "Your recommendations will appear here...",
//     error: "Sorry, something went wrong. Please try again.",
//     selectLanguage: "Language",
//     warningSameFamily: "Warning: These crops are from the same family.",
//   },
//   hi: {
//     title: "फसल रोटेशन प्लानर 🌾",
//     subtitle: "अपनी खेती की स्थितियों के आधार पर बहुभाषी फसल की सिफारिशें प्राप्त करें।",
//     speakButton: "बोलें",
//     listenButton: "सुन रहा हूँ...",
//     getRecommendations: "सिफारिशें प्राप्त करें",
//     inputPlaceholder: "अतिरिक्त विवरण दर्ज करें...",
//     currentCropLabel: "वर्तमान फसल",
//     seasonLabel: "मौसम/महीना",
//     soilLabel: "मिट्टी का प्रकार",
//     regionLabel: "क्षेत्र",
//     waterLabel: "पानी की उपलब्धता",
//     low: "कम",
//     medium: "मध्यम",
//     high: "उच्च",
//     recommendationsTitle: "सिफारिशें",
//     aiRecommendations: "एआई सिफारिशें",
//     loadingMessage: "लोड हो रहा है...",
//     conversationPlaceholder: "आपकी सिफारिशें यहाँ दिखाई देंगी...",
//     error: "क्षमा करें, कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
//     selectLanguage: "भाषा",
//     warningSameFamily: "चेतावनी: ये फसलें एक ही परिवार से हैं।",
//   },
//   ta: {
//     title: "பயிர் சுழற்சி திட்டமிடுபவர் 🌾",
//     subtitle: "உங்கள் விவசாய நிலைமைகளின் அடிப்படையில் பன்மொழி பயிர் பரிந்துரைகளைப் பெறுங்கள்.",
//     speakButton: "பேசவும்",
//     listenButton: "கேட்டுக்கொண்டிருக்கிறது...",
//     getRecommendations: "பரிந்துரைகளைப் பெறுங்கள்",
//     inputPlaceholder: "கூடுதல் விவரங்களை உள்ளிடவும்...",
//     currentCropLabel: "தற்போதைய பயிர்",
//     seasonLabel: "பருவம்/மாதம்",
//     soilLabel: "மண் வகை",
//     regionLabel: "பகுதி",
//     waterLabel: "நீர் கிடைக்கும் தன்மை",
//     low: "குறைவு",
//     medium: "நடுத்தரம்",
//     high: "அதிகம்",
//     recommendationsTitle: "பரிந்துரைகள்",
//     aiRecommendations: "AI பரிந்துரைகள்",
//     loadingMessage: "ஏற்றப்படுகிறது...",
//     warningSameFamily: "எச்சரிக்கை: இந்தப் பயிர்கள் ஒரே குடும்பத்தைச் சேர்ந்தவை.",
//     conversationPlaceholder: "உங்கள் பரிந்துரைகள் இங்கே தோன்றும்...",
//     error: "மன்னிக்கவும், ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
//     selectLanguage: "மொழி",
//   },
//   te: {
//     title: "పంట మార్పిడి ప్లానర్ 🌾",
//     subtitle: "మీ వ్యవసాయ పరిస్థితుల ఆధారంగా బహుభాషా పంట సిఫార్సులను పొందండి.",
//     speakButton: "మాట్లాడండి",
//     listenButton: "వింటుంది...",
//     getRecommendations: "సిఫార్సులు పొందండి",
//     inputPlaceholder: "అదనపు వివరాలను నమోదు చేయండి...",
//     currentCropLabel: "ప్రస్తుత పంట",
//     seasonLabel: "సీజన్/నెల",
//     soilLabel: "నేల రకం",
//     regionLabel: "ప్రాంతం",
//     waterLabel: "నీటి లభ్యత",
//     low: "తక్కువ",
//     medium: "మధ్యస్థం",
//     high: "ఎక్కువ",
//     recommendationsTitle: "సిఫార్సులు",
//     aiRecommendations: "AI సిఫార్సులు",
//     loadingMessage: "లోడ్ అవుతోంది...",
//     warningSameFamily: "హెచ్చరిక: ఈ పంటలు ఒకే కుటుంబానికి చెందినవి.",
//     conversationPlaceholder: "మీ సిఫార్సులు ఇక్కడ కనిపిస్తాయి...",
//     error: "క్షమించండి, ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి।",
//     selectLanguage: "భాష",
//   },
// };

// export default function CropRotationPlanner() {
//   const [translations, setTranslations] = useState<Translation>(translationsData.en);
//   const [form, setForm] = useState({
//     currentCrop: "",
//     season: "Summer (Mar-Jun)",
//     soil: "Sandy",
//     region: "Coastal",
//     water: "High",
//     additionalInfo: "",
//   });
//   const [recommendations, setRecommendations] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [langCode, setLangCode] = useState("en");

//   const recognitionRef = useRef<any>(null);
//   const activeInputRef = useRef<keyof typeof form | null>(null);

//   useEffect(() => {
//     const browserLang = navigator.language.split("-")[0];
//     const initialLang = ["en", "hi", "ta", "te"].includes(browserLang)
//       ? browserLang
//       : "en";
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
//             setForm((prev) => ({ ...prev, [activeInputRef.current!]: spoken }));
//         }
//       };
//       recognitionRef.current.onend = () => setListening(false);
//       recognitionRef.current.onerror = () => setListening(false);
//     }
//   }, [langCode]);

//   const startListening = (inputName: keyof typeof form) => {
//     if (recognitionRef.current && !listening) {
//         activeInputRef.current = inputName;
//         setListening(true);
//         recognitionRef.current.start();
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
//     setRecommendations("");

//     const message = `Current Crop: ${form.currentCrop}, Season: ${form.season}, Soil Type: ${form.soil}, Region: ${form.region}, Water: ${form.water}. Additional details: ${form.additionalInfo}.`;
//     try {
//       const res = await fetch("/api/ai-rotation", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message, lang: langCode.split('-')[0] }),
//       });
//       const data = await res.json();
//       setRecommendations(data.reply);
//     } catch {
//       setRecommendations(translations.error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
//       <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">
//         <div className="flex justify-between items-center pb-6 border-b-2 border-gray-100">
//           <div className="flex items-center gap-2">
//             <h1 className="text-3xl font-bold text-gray-800">{translations.title}</h1>
//             <button 
//               type="button" 
//               onClick={() => speakText(translations.title)} 
//               className="text-gray-500 hover:text-gray-700 transition-colors"
//               aria-label={`Speak ${translations.title}`}
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//               </svg>
//             </button>
//           </div>
//           <div className="flex items-center gap-2">
//             <label htmlFor="lang-select" className="text-sm font-medium text-gray-700">{translations.selectLanguage}:</label>
//             <select
//               id="lang-select"
//               value={langCode}
//               onChange={(e) => setLangCode(e.target.value)}
//               className="p-2 rounded-lg border-2 border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//             >
//               <option value="en">English</option>
//               <option value="hi">Hindi</option>
//               <option value="ta">Tamil</option>
//               <option value="te">Telugu</option>
//             </select>
//           </div>
//         </div>

//         <p className="text-gray-600 text-sm flex items-center gap-2 pt-4">
//           {translations.subtitle}
//           <button 
//             type="button" 
//             onClick={() => speakText(translations.subtitle)} 
//             className="text-gray-500 hover:text-gray-700 transition-colors"
//             aria-label={`Speak ${translations.subtitle}`}
//           >
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//               <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//             </svg>
//           </button>
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-6 pt-6">
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div>
//               <label htmlFor="currentCrop" className="flex text-sm font-medium text-gray-700 items-center gap-1">
//                 {translations.currentCropLabel}
//                 <button 
//                   type="button" 
//                   onClick={() => startListening('currentCrop')}
//                   className="text-gray-500 hover:text-gray-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//                   </svg>
//                 </button>
//               </label>
//               <input 
//                 type="text" 
//                 name="currentCrop" 
//                 id="currentCrop" 
//                 value={form.currentCrop}
//                 onChange={handleFormChange}
//                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
//                 placeholder="e.g., Paddy"
//               />
//             </div>
//             <div>
//               <label htmlFor="season" className="flex text-sm font-medium text-gray-700 items-center gap-1">
//                 {translations.seasonLabel}
//                 <button 
//                   type="button" 
//                   onClick={() => speakText(translations.seasonLabel)}
//                   className="text-gray-500 hover:text-gray-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//                   </svg>
//                 </button>
//               </label>
//               <select name="season" id="season" value={form.season} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
//                 <option>Summer (Mar-Jun)</option>
//                 <option>Rainy (Jul-Oct)</option>
//                 <option>Winter (Nov-Feb)</option>
//                 <option>Kharif</option>
//                 <option>Rabi</option>
//                 <option>Zaid</option>
//               </select>
//             </div>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div>
//               <label htmlFor="soil" className="flex text-sm font-medium text-gray-700 items-center gap-1">
//                 {translations.soilLabel}
//                 <button 
//                   type="button" 
//                   onClick={() => startListening('soil')}
//                   className="text-gray-500 hover:text-gray-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//                   </svg>
//                 </button>
//               </label>
//               <input type="text" name="soil" id="soil" value={form.soil} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" placeholder="e.g., Sandy"/>
//             </div>
//             <div>
//               <label htmlFor="region" className="flex text-sm font-medium text-gray-700 items-center gap-1">
//                 {translations.regionLabel}
//                 <button 
//                   type="button" 
//                   onClick={() => startListening('region')}
//                   className="text-gray-500 hover:text-gray-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//                   </svg>
//                 </button>
//               </label>
//               <input type="text" name="region" id="region" value={form.region} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" placeholder="e.g., Coastal"/>
//             </div>
//           </div>
//           <div>
//             <label htmlFor="water" className="flex text-sm font-medium text-gray-700 items-center gap-1">
//               {translations.waterLabel}
//               <button 
//                 type="button" 
//                 onClick={() => speakText(translations.waterLabel)}
//                 className="text-gray-500 hover:text-gray-700 transition-colors"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//                 </svg>
//               </button>
//             </label>
//             <select name="water" id="water" value={form.water} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
//               <option value="High">{translations.high}</option>
//               <option value="Medium">{translations.medium}</option>
//               <option value="Low">{translations.low}</option>
//             </select>
//           </div>

//           <button type="submit" disabled={loading} className="w-full bg-red-500 text-white p-3 rounded-xl font-bold hover:bg-red-600 transition-colors disabled:bg-gray-400">
//             {loading ? translations.loadingMessage : translations.getRecommendations}
//           </button>
//         </form>

//         <div className="pt-6 border-t-2 border-gray-100 mt-6 space-y-4">
//           <div className="flex items-center gap-2">
//             <h2 className="text-xl font-bold text-gray-800">{translations.recommendationsTitle}</h2>
//             <button
//               type="button"
//               onClick={() => speakText(recommendations)}
//               disabled={!recommendations}
//               className="text-gray-500 hover:text-gray-700 transition-colors"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                 <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
//               </svg>
//             </button>
//           </div>
          
//           <div className="space-y-4">
//             {recommendations ? (
//               <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
//                 <p className="text-gray-600">{recommendations}</p>
//               </div>
//             ) : (
//               <p className="text-center text-gray-400 mt-10">{translations.conversationPlaceholder}</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// app/page.tsx
"use client";
import React, { useState, useEffect, useRef } from "react";

// Web Speech API interfaces
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

interface Translation {
  title: string;
  subtitle: string;
  speakButton: string;
  listenButton: string;
  getRecommendations: string;
  inputPlaceholder: string;
  currentCropLabel: string;
  seasonLabel: string;
  soilLabel: string;
  regionLabel: string;
  waterLabel: string;
  low: string;
  medium: string;
  high: string;
  recommendationsTitle: string;
  aiRecommendations: string;
  loadingMessage: string;
  conversationPlaceholder: string;
  error: string;
  selectLanguage: string;
  warningSameFamily: string;
}

const translationsData: Record<string, Translation> = {
  en: {
    title: "Crop Rotation Planner 🌾",
    subtitle: "Get multilingual crop recommendations based on your farming conditions.",
    speakButton: "Speak",
    listenButton: "Listening...",
    getRecommendations: "Get Recommendations",
    inputPlaceholder: "Enter additional details...",
    currentCropLabel: "Current Crop",
    seasonLabel: "Season/Month",
    soilLabel: "Soil Type",
    regionLabel: "Region",
    waterLabel: "Water Availability",
    low: "Low",
    medium: "Medium",
    high: "High",
    recommendationsTitle: "Recommendations",
    aiRecommendations: "AI Recommendations",
    loadingMessage: "Loading...",
    conversationPlaceholder: "Your recommendations will appear here...",
    error: "Sorry, something went wrong. Please try again.",
    selectLanguage: "Language",
    warningSameFamily: "Warning: These crops are from the same family.",
  },
  hi: {
    title: "फसल रोटेशन प्लानर 🌾",
    subtitle: "अपनी खेती की स्थितियों के आधार पर बहुभाषी फसल की सिफारिशें प्राप्त करें।",
    speakButton: "बोलें",
    listenButton: "सुन रहा हूँ...",
    getRecommendations: "सिफारिशें प्राप्त करें",
    inputPlaceholder: "अतिरिक्त विवरण दर्ज करें...",
    currentCropLabel: "वर्तमान फसल",
    seasonLabel: "मौसम/महीना",
    soilLabel: "मिट्टी का प्रकार",
    regionLabel: "क्षेत्र",
    waterLabel: "पानी की उपलब्धता",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    recommendationsTitle: "सिफारिशें",
    aiRecommendations: "एआई सिफारिशें",
    loadingMessage: "लोड हो रहा है...",
    conversationPlaceholder: "आपकी सिफारिशें यहाँ दिखाई देंगी...",
    error: "क्षमा करें, कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
    selectLanguage: "भाषा",
    warningSameFamily: "चेतावनी: ये फसलें एक ही परिवार से हैं।",
  },
  ta: {
    title: "பயிர் சுழற்சி திட்டமிடுபவர் 🌾",
    subtitle: "உங்கள் விவசாய நிலைமைகளின் அடிப்படையில் பன்மொழி பயிர் பரிந்துரைகளைப் பெறுங்கள்.",
    speakButton: "பேசவும்",
    listenButton: "கேட்டுக்கொண்டிருக்கிறது...",
    getRecommendations: "பரிந்துரைகளைப் பெறுங்கள்",
    inputPlaceholder: "கூடுதல் விவரங்களை உள்ளிடவும்...",
    currentCropLabel: "தற்போதைய பயிர்",
    seasonLabel: "பருவம்/மாதம்",
    soilLabel: "மண் வகை",
    regionLabel: "பகுதி",
    waterLabel: "நீர் கிடைக்கும் தன்மை",
    low: "குறைவு",
    medium: "நடுத்தரம்",
    high: "அதிகம்",
    recommendationsTitle: "பரிந்துரைகள்",
    aiRecommendations: "AI பரிந்துரைகள்",
    loadingMessage: "ஏற்றப்படுகிறது...",
    warningSameFamily: "எச்சரிக்கை: இந்தப் பயிர்கள் ஒரே குடும்பத்தைச் சேர்ந்தவை.",
    conversationPlaceholder: "உங்கள் பரிந்துரைகள் இங்கே தோன்றும்...",
    error: "மன்னிக்கவும், ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
    selectLanguage: "மொழி",
  },
  te: {
    title: "పంట మార్పిడి ప్లానర్ 🌾",
    subtitle: "మీ వ్యవసాయ పరిస్థితుల ఆధారంగా బహుభాషా పంట సిఫార్సులను పొందండి.",
    speakButton: "మాట్లాడండి",
    listenButton: "వింటుంది...",
    getRecommendations: "సిఫార్సులు పొందండి",
    inputPlaceholder: "అదనపు వివరాలను నమోదు చేయండి...",
    currentCropLabel: "ప్రస్తుత పంట",
    seasonLabel: "సీజన్/నెల",
    soilLabel: "నేల రకం",
    regionLabel: "ప్రాంతం",
    waterLabel: "నీటి లభ్యత",
    low: "తక్కువ",
    medium: "మధ్యస్థం",
    high: "ఎక్కువ",
    recommendationsTitle: "సిఫార్సులు",
    aiRecommendations: "AI సిఫార్సులు",
    loadingMessage: "లోడ్ అవుతోంది...",
    warningSameFamily: "హెచ్చరిక: ఈ పంటలు ఒకే కుటుంబానికి చెందినవి.",
    conversationPlaceholder: "మీ సిఫార్సులు ఇక్కడ కనిపిస్తాయి...",
    error: "క్షమించండి, ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి।",
    selectLanguage: "భాష",
  },
};

export default function CropRotationPlanner() {
  const [translations, setTranslations] = useState<Translation>(translationsData.en);
  const [form, setForm] = useState({
    currentCrop: "",
    season: "Summer (Mar-Jun)",
    soil: "Sandy",
    region: "Coastal",
    water: "High",
    additionalInfo: "",
  });
  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  
  // FIX: Use the full language code for the state
  const [langCode, setLangCode] = useState("en-US"); 

  const recognitionRef = useRef<any>(null);
  const activeInputRef = useRef<keyof typeof form | null>(null);

  useEffect(() => {
    const browserLang = navigator.language;
    const initialLang = ["en-US", "hi-IN", "ta-IN", "te-IN"].includes(browserLang)
      ? browserLang
      : "en-US";
    setLangCode(initialLang);
    setTranslations(translationsData[initialLang.split('-')[0]]);
  }, []);

  useEffect(() => {
    setTranslations(translationsData[langCode.split('-')[0]]);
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
    setRecommendations("");

    const message = `Current Crop: ${form.currentCrop}, Season: ${form.season}, Soil Type: ${form.soil}, Region: ${form.region}, Water: ${form.water}. Additional details: ${form.additionalInfo}.`;
    try {
      const res = await fetch("/api/ai-rotation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // FIX: The backend uses a simplified code, so we still need to split it here
        body: JSON.stringify({ message, lang: langCode.split('-')[0] }),
      });
      const data = await res.json();
      setRecommendations(data.reply);
    } catch {
      setRecommendations(translations.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">
        <div className="flex justify-between items-center pb-6 border-b-2 border-gray-100">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gray-800">{translations.title}</h1>
            <button 
              type="button" 
              onClick={() => speakText(translations.title)} 
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label={`Speak ${translations.title}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="lang-select" className="text-sm font-medium text-gray-700">{translations.selectLanguage}:</label>
            <select
              id="lang-select"
              value={langCode}
              onChange={(e) => setLangCode(e.target.value)}
              className="p-2 rounded-lg border-2 border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="en-US">English</option>
              <option value="hi-IN">Hindi</option>
              <option value="ta-IN">Tamil</option>
              <option value="te-IN">Telugu</option>
            </select>
          </div>
        </div>

        <p className="text-gray-600 text-sm flex items-center gap-2 pt-4">
          {translations.subtitle}
          <button 
            type="button" 
            onClick={() => speakText(translations.subtitle)} 
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label={`Speak ${translations.subtitle}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
            </svg>
          </button>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="currentCrop" className="flex text-sm font-medium text-gray-700 items-center gap-1">
                {translations.currentCropLabel}
                <button 
                  type="button" 
                  onClick={() => startListening('currentCrop')}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </label>
              <input 
                type="text" 
                name="currentCrop" 
                id="currentCrop" 
                value={form.currentCrop}
                onChange={handleFormChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
                placeholder="e.g., Paddy"
              />
            </div>
            <div>
              <label htmlFor="season" className="flex text-sm font-medium text-gray-700 items-center gap-1">
                {translations.seasonLabel}
                <button 
                  type="button" 
                  onClick={() => speakText(translations.seasonLabel)}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </label>
              <select name="season" id="season" value={form.season} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
                <option>Summer (Mar-Jun)</option>
                <option>Rainy (Jul-Oct)</option>
                <option>Winter (Nov-Feb)</option>
                <option>Kharif</option>
                <option>Rabi</option>
                <option>Zaid</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="soil" className="flex text-sm font-medium text-gray-700 items-center gap-1">
                {translations.soilLabel}
                <button 
                  type="button" 
                  onClick={() => startListening('soil')}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </label>
              <input type="text" name="soil" id="soil" value={form.soil} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" placeholder="e.g., Sandy"/>
            </div>
            <div>
              <label htmlFor="region" className="flex text-sm font-medium text-gray-700 items-center gap-1">
                {translations.regionLabel}
                <button 
                  type="button" 
                  onClick={() => startListening('region')}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </label>
              <input type="text" name="region" id="region" value={form.region} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" placeholder="e.g., Coastal"/>
            </div>
          </div>
          <div>
            <label htmlFor="water" className="flex text-sm font-medium text-gray-700 items-center gap-1">
              {translations.waterLabel}
              <button 
                type="button" 
                onClick={() => speakText(translations.waterLabel)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
                </svg>
              </button>
            </label>
            <select name="water" id="water" value={form.water} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
              <option value="High">{translations.high}</option>
              <option value="Medium">{translations.medium}</option>
              <option value="Low">{translations.low}</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-red-500 text-white p-3 rounded-xl font-bold hover:bg-red-600 transition-colors disabled:bg-gray-400">
            {loading ? translations.loadingMessage : translations.getRecommendations}
          </button>
        </form>

        <div className="pt-6 border-t-2 border-gray-100 mt-6 space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-800">{translations.recommendationsTitle}</h2>
            <button
              type="button"
              onClick={() => speakText(recommendations)}
              disabled={!recommendations}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L6.697 14.5H4.5A1.5 1.5 0 013 13V7a1.5 1.5 0 011.5-1.5h2.197L8.293 3.293A1 1 0 019.383 3.076zM15 7a1 1 0 000 2h1a1 1 0 000-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1zm-1 4a1 1 0 100 2h1a1 1 0 100-2h-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-4">
            {recommendations ? (
              <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                <p className="text-gray-600">{recommendations}</p>
              </div>
            ) : (
              <p className="text-center text-gray-400 mt-10">{translations.conversationPlaceholder}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}