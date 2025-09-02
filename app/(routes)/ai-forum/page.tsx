"use client";
import { useState, useEffect, useRef } from "react";

export default function Page() {
  const [username, setUsername] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const recognitionRef = useRef<any>(null);

  // Voice recognition setup
  const startVoiceInput = (setFunc: (val: string) => void) => {
    if ("webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-IN";
      recognitionRef.current.onresult = (event: any) => {
        setFunc(event.results[0][0].transcript);
      };
      recognitionRef.current.start();
    } else {
      alert("Voice recognition not supported in this browser.");
    }
  };

  // Fetch messages periodically
  useEffect(() => {
    if (isLoggedIn) {
      const fetchMessages = async () => {
        const res = await fetch("/api/ai-forum");
        const data = await res.json();
        setMessages(data.messages || []);
      };
      fetchMessages();
      const interval = setInterval(fetchMessages, 2000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  // Send message
  const sendMessage = async () => {
    if (!message.trim()) return;
    await fetch("/api/ai-forum", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: username, text: message }),
    });
    setMessage("");
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-green-200 via-green-100 to-green-50">
      {!isLoggedIn ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
            <h1 className="text-4xl font-extrabold text-green-800 mb-2">
              🌾 Farmer's Forum
            </h1>
            <p className="text-gray-600 italic mb-6">
              "Sow seeds of knowledge, and harvest a future of abundance."
            </p>
            <input
              className="border p-2 rounded w-full mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <div className="flex space-x-2 mb-4">
              <button
                onClick={() => startVoiceInput(setUsername)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                🎤 Speak Name
              </button>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="bg-green-700 text-white flex justify-between items-center p-4 shadow-md">
            <span className="font-bold text-lg">🌾 Farmer's Chat</span>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-white">
            {messages.map((msg: any, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-lg max-w-xs ${
                  msg.user === username
                    ? "bg-green-200 self-end ml-auto"
                    : "bg-gray-200"
                }`}
              >
                <strong>{msg.user}</strong>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex p-2 bg-gray-100">
            <input
              className="flex-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              onClick={() => startVoiceInput(setMessage)}
              className="ml-2 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
            >
              🎤
            </button>
            <button
              onClick={sendMessage}
              className="ml-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
