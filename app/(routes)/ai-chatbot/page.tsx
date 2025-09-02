// "use client";
// import React, { useState, useEffect, useRef } from "react";

// declare global {
//   interface Window {
//     webkitSpeechRecognition: any;
//     SpeechRecognition: any;
//   }
// }

// export default function FarmingChatbot() {
//   const [messages, setMessages] = useState<
//     { sender: "user" | "bot"; text: string }[]
//   >([]);
//   const [input, setInput] = useState("");
//   const [listening, setListening] = useState(false);
//   const [lang, setLang] = useState("en");
//   const chatContainerRef = useRef<HTMLDivElement>(null);

//   // Create recognition once with useRef
//   const recognitionRef = useRef<any>(null);

//   useEffect(() => {
//     if (
//       typeof window === "undefined" ||
//       !(window.SpeechRecognition || window.webkitSpeechRecognition)
//     )
//       return;

//     recognitionRef.current = new (window.SpeechRecognition ||
//       window.webkitSpeechRecognition)();
//     recognitionRef.current.lang = lang;
//     recognitionRef.current.interimResults = false;

//     recognitionRef.current.onresult = (e: any) => {
//       const spoken = e.results[0][0].transcript;
//       setInput(spoken);
//     };

//     recognitionRef.current.onend = () => setListening(false);
//     recognitionRef.current.onerror = () => setListening(false);
//   }, [lang]);

//   useEffect(() => {
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
//     }
//   }, [messages]);

//   const speakText = (text: string) => {
//     if (!("speechSynthesis" in window)) return;
//     const utter = new SpeechSynthesisUtterance(text);
//     utter.lang = lang;
//     window.speechSynthesis.speak(utter);
//   };

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = input.trim();
//     setMessages((m) => [...m, { sender: "user", text: userMsg }]);
//     setInput("");

//     try {
//       const res = await fetch("/api/ai-chatbot", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: userMsg, lang }),
//       });
//       const data = await res.json();

//       setMessages((m) => [...m, { sender: "bot", text: data.reply }]);
//       speakText(data.reply);
//     } catch {
//       setMessages((m) => [
//         ...m,
//         { sender: "bot", text: "Sorry, something went wrong. Please try again." },
//       ]);
//     }
//   };

//   return (
//     <main
//       style={{
//         maxWidth: 700,
//         margin: "40px auto",
//         padding: 20,
//         fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
//         display: "flex",
//         flexDirection: "column",
//         gap: 15,
//         backgroundColor: "#f9f9f9",
//         borderRadius: 12,
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//       }}
//     >
//       <h1 style={{ fontSize: 28, fontWeight: "700", color: "#2c3e50" }}>
//         Farming Assistant 🌾🤖
//       </h1>
//       <p style={{ color: "#555", fontSize: 16, lineHeight: 1.4 }}>
//         Ask me anything about farming — crop care, fertilizer use, weather tips,
//         pest control. Speak or type your question, and I’ll respond in your
//         chosen language.
//       </p>

//       <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//         <label htmlFor="lang-select" style={{ fontWeight: "600" }}>
//           Language:
//         </label>
//         <select
//           id="lang-select"
//           value={lang}
//           onChange={(e) => setLang(e.target.value)}
//           style={{
//             padding: "6px 10px",
//             borderRadius: 6,
//             border: "1px solid #ccc",
//             flexShrink: 0,
//           }}
//         >
//           <option value="en">English</option>
//           <option value="hi">Hindi</option>
//           <option value="ta">Tamil</option>
//         </select>

//         <button
//           onClick={() => {
//             if (!recognitionRef.current || listening) return;
//             setListening(true);
//             recognitionRef.current.start();
//           }}
//           disabled={!recognitionRef.current || listening}
//           style={{
//             padding: "8px 16px",
//             backgroundColor: listening ? "#999" : "#27ae60",
//             color: "white",
//             border: "none",
//             borderRadius: 8,
//             cursor: listening ? "not-allowed" : "pointer",
//             flexShrink: 0,
//             fontWeight: "600",
//             userSelect: "none",
//           }}
//           aria-label="Start voice input"
//         >
//           {listening ? "Listening..." : "🎤 Speak"}
//         </button>
//       </div>

//       <div
//         ref={chatContainerRef}
//         style={{
//           flexGrow: 1,
//           height: 320,
//           overflowY: "auto",
//           border: "1px solid #ddd",
//           borderRadius: 8,
//           padding: 15,
//           backgroundColor: "white",
//           fontSize: 15,
//         }}
//         aria-live="polite"
//       >
//         {messages.length === 0 && (
//           <p style={{ color: "#999", textAlign: "center" }}>
//             Your conversation will appear here...
//           </p>
//         )}
//         {messages.map((msg, idx) => (
//           <div
//             key={idx}
//             style={{
//               marginBottom: 12,
//               textAlign: msg.sender === "user" ? "right" : "left",
//             }}
//           >
//             <span
//               style={{
//                 display: "inline-block",
//                 backgroundColor:
//                   msg.sender === "user" ? "#d1f0ff" : "#f0f0f0",
//                 color: "#222",
//                 padding: "8px 14px",
//                 borderRadius: 20,
//                 maxWidth: "75%",
//                 whiteSpace: "pre-wrap",
//               }}
//             >
//               <strong>{msg.sender === "user" ? "You" : "Bot"}: </strong>
//               {msg.text}
//             </span>
//           </div>
//         ))}
//       </div>

//       <textarea
//         rows={3}
//         placeholder="Type your farming question here..."
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         onKeyDown={(e) => {
//           if (e.key === "Enter" && !e.shiftKey) {
//             e.preventDefault();
//             sendMessage();
//           }
//         }}
//         style={{
//           width: "100%",
//           borderRadius: 8,
//           border: "1px solid #ccc",
//           padding: 12,
//           fontSize: 16,
//           resize: "vertical",
//           fontFamily: "inherit",
//         }}
//         aria-label="Message input"
//       />

//       <button
//         onClick={sendMessage}
//         style={{
//           backgroundColor: "#e74c3c",
//           color: "white",
//           padding: "12px 0",
//           fontWeight: "700",
//           fontSize: 18,
//           borderRadius: 8,
//           border: "none",
//           cursor: "pointer",
//           userSelect: "none",
//         }}
//         aria-label="Send message"
//       >
//         Ask
//       </button>
//     </main>
//   );
// }
"use client";
import React, { useState, useEffect, useRef } from "react";

// For speech recognition and synthesis
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export default function FarmingChatbot() {
  const [messages, setMessages] = useState<
    { sender: "user" | "bot"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("en-US"); // Use full language code for speech API
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const recognitionRef = useRef<any>(null);

  const languages = [
    { value: "en-US", label: "English" },
    { value: "hi-IN", label: "Hindi" },
    { value: "ta-IN", label: "Tamil" },
    { value: "te-IN", label: "Telugu" },
    { value: "kn-IN", label: "Kannada" },
    { value: "mr-IN", label: "Marathi" },
  ];

  useEffect(() => {
    // ... (rest of your useEffect hook remains the same)
    if (
      typeof window === "undefined" ||
      !(window.SpeechRecognition || window.webkitSpeechRecognition)
    )
      return;

    recognitionRef.current = new (window.SpeechRecognition ||
      window.webkitSpeechRecognition)();
    recognitionRef.current.lang = lang;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.maxAlternatives = 1;

    recognitionRef.current.onresult = (e: any) => {
      const spoken = e.results[0][0].transcript;
      setInput(spoken);
    };

    recognitionRef.current.onend = () => setListening(false);
    recognitionRef.current.onerror = () => setListening(false);

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [lang]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    const cleanText = text.replace(/[*#`]/g, "");
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = lang; // This is the crucial part: set the full language code for correct pronunciation
    window.speechSynthesis.speak(utter);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages((m) => [...m, { sender: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Sends only the language code (e.g., 'en' instead of 'en-US') to the AI model
        body: JSON.stringify({ message: userMsg, lang: lang.split('-')[0] }), 
      });
      const data = await res.json();

      setMessages((m) => [...m, { sender: "bot", text: data.reply }]);
      speakText(data.reply);
    } catch {
      setMessages((m) => [
        ...m,
        { sender: "bot", text: "Sorry, something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-6 my-10 bg-white rounded-xl shadow-lg flex flex-col gap-5">
      <style jsx global>{`
        @keyframes fadeInSlideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animated-message {
          animation: fadeInSlideUp 0.3s ease-out;
        }
        .message-bubble {
          white-space: pre-wrap;
          word-break: break-word;
        }
        .bot-typing-dots span {
          animation: blink 1s infinite;
        }
        .bot-typing-dots span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .bot-typing-dots span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes blink {
          50% {
            opacity: 0.2;
          }
        }
      `}</style>
      <div className="flex justify-between items-center pb-4 border-b">
        <h1 className="text-3xl font-bold flex items-center gap-2 text-green-800">
          Farming Assistant 🌾🤖
        </h1>
        <div className="flex items-center gap-2">
          <label htmlFor="lang-select" className="font-semibold text-gray-700">
            Language:
          </label>
          <select
            id="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="p-2 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
          >
            {languages.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-gray-600 text-sm">
        Ask me anything about farming — crop care, fertilizer use, weather tips,
        pest control. Speak or type your question, and I’ll respond in your
        chosen language.
      </p>

      <div
        ref={chatContainerRef}
        className="flex-grow h-80 overflow-y-auto p-4 border border-gray-300 rounded-xl bg-gray-50 space-y-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <p className="text-center text-gray-400 mt-20">
            Your conversation will appear here...
          </p>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            } animated-message`}
          >
            <div
              className={`max-w-[75%] p-3 rounded-xl shadow-md message-bubble ${
                msg.sender === "user"
                  ? "bg-blue-100 text-gray-800"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              <strong className="block text-sm font-semibold mb-1">
                {msg.sender === "user" ? "You" : "Bot"}:
              </strong>
              <span>{msg.text}</span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-[75%] p-3 rounded-xl bg-gray-200 shadow-md">
              <strong className="block text-sm font-semibold mb-1">Bot:</strong>
              <div className="bot-typing-dots">
                <span className="text-xl">.</span>
                <span className="text-xl">.</span>
                <span className="text-xl">.</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <textarea
          rows={3}
          placeholder="Type your farming question here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          className="flex-grow p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors text-base resize-none"
          aria-label="Message input"
        />
        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              if (!recognitionRef.current || listening) return;
              setListening(true);
              recognitionRef.current.start();
            }}
            disabled={!recognitionRef.current || listening || loading}
            className={`p-3 rounded-xl text-white font-semibold transition-colors shadow-md ${
              listening
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 active:bg-green-800"
            }`}
            aria-label="Start voice input"
          >
            {listening ? "Listening..." : "🎤 Speak"}
          </button>
          <button
            onClick={sendMessage}
            disabled={loading}
            className={`p-3 rounded-xl text-white font-semibold transition-colors shadow-md ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600 active:bg-red-700"
            }`}
            aria-label="Send message"
          >
            {loading ? "Sending..." : "➤ Ask"}
          </button>
        </div>
      </div>
    </main>
  );
}