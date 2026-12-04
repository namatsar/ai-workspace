"use client";
import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export default function AIPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setMessages((prev) => [...prev, { sender: 'ai', text: data.message || 'Error: Failed to get response.' }]);
      } else {
        setMessages((prev) => [...prev, { sender: 'ai', text: data.message }]);
      }
    } catch {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Error: Network request failed.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">AI Assistant</h1>
        <button
          type="button"
          onClick={() => setMessages([])}
          disabled={isLoading}
          className="border border-slate-200 text-slate-700 hover:bg-slate-50 px-3 py-1.5 rounded-lg text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          New Chat
        </button>
      </div>
      <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col gap-4">
        <p className="text-slate-600">Your AI workspace is coming soon.</p>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            className="border border-slate-200 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white flex-1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSend();
              }
            }}
            placeholder="Type a message..."
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition disabled:bg-slate-300 disabled:cursor-not-allowed disabled:hover:bg-slate-300"
          >
            Send
          </button>
        </div>
        {messages.length === 0 && (
          <p className="text-slate-400 text-sm italic">No messages yet. Start a conversation below.</p>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex mt-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`px-4 py-2.5 rounded-xl text-sm max-w-md ${
              msg.sender === 'user'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-900 border border-slate-200'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start mt-2">
            <div className="bg-slate-100 text-slate-500 border border-slate-200 px-4 py-2.5 rounded-xl text-sm italic">
              AI is thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
