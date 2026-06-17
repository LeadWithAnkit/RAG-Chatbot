"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChat } from "ai/react";
import { 
  FileText, 
  Scale, 
  Code2, 
  Paperclip, 
  Send,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookOpen,
  Globe
} from "lucide-react";
import Bubble from "./components/Bubble";
import LoadingBubble from "./components/LoadingBubble";

interface Citation {
  title: string;
  type: string;
  score: number;
  snippet: string;
  url?: string;
  author?: string;
  year?: number;
  category?: string;
}

export default function Home() {
  const [citations, setCitations] = useState<Citation[]>([]);
  const [expandedCitations, setExpandedCitations] = useState<Record<number, boolean>>({});
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    isLoading,
    setInput,
    append,
    setMessages
  } = useChat({
    api: "/api/chat",
    onResponse(response) {
      setExpandedCitations({});
      // Retrieve citation headers
      const citationsHeader = response.headers.get("x-citations");
      if (citationsHeader) {
        try {
          const list = JSON.parse(citationsHeader);
          setCitations(list);
        } catch {
          console.warn("Failed to parse response citations.");
        }
      }
    }
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat body when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleLogoClick = () => {
    setMessages([]);
    setCitations([]);
    setInput("");
    setAttachedFiles([]);
    setExpandedCitations({});
  };

  const toggleCitation = (idx: number) => {
    setExpandedCitations(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const getCitationIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <BookOpen className="w-4 h-4 text-rose-500" />;
      case "repo":
        return <Code2 className="w-4 h-4 text-amber-500" />;
      case "web":
        return <Globe className="w-4 h-4 text-emerald-500" />;
      case "doc":
      default:
        return <FileText className="w-4 h-4 text-indigo-500" />;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setAttachedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeAttachedFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() && attachedFiles.length === 0) return;

    let messageContent = input;
    if (attachedFiles.length > 0) {
      const fileListText = attachedFiles.map(f => `[Attached file: ${f.name}]`).join(" ");
      messageContent = `${messageContent} ${fileListText}`.trim();
    }

    append({
      content: messageContent,
      role: "user"
    });

    setInput("");
    setAttachedFiles([]);
  };

  const handleSuggestionClick = (promptText: string) => {
    append({
      content: promptText,
      role: "user"
    });
  };

  const hasMessages = messages && messages.length > 0;

  return (
    <div className="chat-container">
      {/* 1. Header */}
      <header className="chat-header select-none">
        <div 
          className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={handleLogoClick}
          title="Reset to Home"
        >
          {/* Custom SVG logo (small) */}
          <svg className="w-6 h-6 text-indigo-600" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 5L90 28.1V74.4L50 97.5L10 74.4V28.1L50 5Z" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50 25L80 40L50 55L20 40L50 25Z" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 40V70L50 85V55" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M80 40V70L50 85" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-base font-bold text-slate-900 tracking-tight">
            Agentic <span className="text-indigo-600 font-semibold">Forge</span>
          </span>
        </div>
      </header>

      {/* 2. Main Area */}
      <main className="chat-body">
        {!hasMessages ? (
          /* Landing page when there are no messages */
          <div className="landing-screen">
            {/* Hexagonal Cube network logo (large) */}
            <div className="mb-8 relative flex justify-center">
              <svg className="w-24 h-24 text-indigo-600" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer Hexagon with gradient */}
                <path d="M50 5L90 28.1V74.4L50 97.5L10 74.4V28.1L50 5Z" stroke="url(#logo-gradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                {/* Core Cube representation */}
                <path d="M50 25L80 40V70L50 85L20 70V40L50 25Z" fill="url(#cube-gradient)" opacity="0.1" />
                <path d="M50 25L80 40L50 55L20 40L50 25Z" stroke="url(#logo-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 40V70L50 85V55L20 40Z" stroke="url(#logo-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M80 40V70L50 85" stroke="url(#logo-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {/* Node dots */}
                <circle cx="50" cy="5" r="4" fill="#6366F1" />
                <circle cx="90" cy="28.1" r="4" fill="#4F46E5" />
                <circle cx="90" cy="74.4" r="4" fill="#3B82F6" />
                <circle cx="50" cy="97.5" r="4" fill="#6366F1" />
                <circle cx="10" cy="74.4" r="4" fill="#4F46E5" />
                <circle cx="10" cy="28.1" r="4" fill="#3B82F6" />
                {/* Network connector lines */}
                <line x1="50" y1="5" x2="50" y2="25" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="90" y1="74.4" x2="80" y2="70" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="10" y1="74.4" x2="20" y2="70" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3 3" />
                {/* Gradients */}
                <defs>
                  <linearGradient id="logo-gradient" x1="10" y1="5" x2="90" y2="97.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B82F6" />
                    <stop offset="0.5" stopColor="#6366F1" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient id="cube-gradient" x1="20" y1="25" x2="80" y2="85" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366F1" />
                    <stop offset="1" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Title / Description */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight mb-4">
              Agentic AI <span className="text-indigo-600 bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent">Research Copilot</span>
            </h1>
            <p className="text-slate-500 text-sm max-w-lg mb-8 leading-relaxed">
              Your autonomous assistant to <span className="text-indigo-600 font-semibold">search</span>, <span className="text-indigo-600 font-semibold">analyze</span>, and <span className="text-indigo-600 font-semibold">reason</span> over papers, codebases, docs, and the web.
            </p>

            {/* Recommendations Grid */}
            <div className="suggestions-grid select-none">
              <div
                className="suggestion-card"
                onClick={() => handleSuggestionClick("Explain attention mechanism")}
              >
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">Explain attention</h3>
                  <p className="text-xs text-slate-500 mt-0.5">mechanism</p>
                </div>
              </div>

              <div
                className="suggestion-card"
                onClick={() => handleSuggestionClick("Compare LoRA and QLoRA")}
              >
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">Compare LoRA</h3>
                  <p className="text-xs text-slate-500 mt-0.5">and QLoRA</p>
                </div>
              </div>

              <div
                className="suggestion-card"
                onClick={() => handleSuggestionClick("How does Flash Attention work?")}
              >
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">How does Flash</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Attention work?</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Conversation log if there are messages */
          <div className="messages-list">
            {messages?.map((message, idx) => {
              const isLast = idx === (messages?.length || 0) - 1;
              return (
                <div key={message?.id || idx} className="flex flex-col">
                  <Bubble message={message} />
                  {/* Render citations directly under the latest assistant bubble */}
                  {message?.role === "assistant" && isLast && !isLoading && Array.isArray(citations) && citations.length > 0 && (
                    <div className="bubble-wrapper assistant mt-2 pl-4 w-full">
                      <div className="citation-container w-full max-w-[768px] mt-4">
                        <div className="citation-title text-slate-400 text-xs font-semibold tracking-wider uppercase mb-3 flex items-center gap-2 select-none">
                          <span>Retrieved References</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 select-none">
                          {citations.map((cit, cIdx) => {
                            const isExpanded = !!expandedCitations[cIdx];
                            return (
                              <div 
                                key={cIdx} 
                                className={`citation-card border rounded-xl overflow-hidden transition-all duration-200 bg-white ${
                                  isExpanded ? "border-indigo-500 ring-1 ring-indigo-500 md:col-span-2 shadow-md" : "border-slate-200 hover:border-indigo-300 hover:shadow-sm"
                                }`}
                              >
                                {/* Header click region */}
                                <div 
                                  className="p-3.5 flex items-start justify-between gap-3 cursor-pointer select-none"
                                  onClick={() => toggleCitation(cIdx)}
                                >
                                  <div className="flex items-start gap-2.5 min-w-0">
                                    <div className={`p-1.5 rounded-lg shrink-0 ${
                                      cit.type === "pdf" ? "bg-rose-50" : 
                                      cit.type === "repo" ? "bg-amber-50" : 
                                      cit.type === "web" ? "bg-emerald-50" : "bg-indigo-50"
                                    }`}>
                                      {getCitationIcon(cit.type)}
                                    </div>
                                    <div className="min-w-0 text-left">
                                      <h4 className="text-xs font-semibold text-slate-800 leading-snug truncate pr-2">
                                        {cit.title}
                                      </h4>
                                      <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px] text-slate-400 font-medium">
                                        {cit.author && <span>{cit.author}</span>}
                                        {cit.year && <span>• {cit.year}</span>}
                                        {cit.category && (
                                          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md text-[9px] font-semibold">
                                            {cit.category}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full font-mono ${
                                      cit.score >= 0.88 ? "text-emerald-700 bg-emerald-50 border border-emerald-100" :
                                      cit.score >= 0.80 ? "text-indigo-700 bg-indigo-50 border border-indigo-100" :
                                      "text-slate-600 bg-slate-50 border border-slate-100"
                                    }`}>
                                      {(cit.score * 100).toFixed(0)}% match
                                    </span>
                                    
                                    {isExpanded ? (
                                      <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                                    ) : (
                                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                                    )}
                                  </div>
                                </div>

                                {/* Expanded content */}
                                {isExpanded && (
                                  <div className="px-4 pb-4 pt-1 border-t border-slate-50 bg-slate-50/50">
                                    <div className="citation-snippet text-xs text-slate-600 leading-relaxed bg-white border border-slate-100 rounded-lg p-3 font-mono whitespace-pre-wrap shadow-inner relative text-left">
                                      <span className="absolute top-2 right-2 text-[9px] font-bold text-slate-300 select-none tracking-widest">EXTRACTED SEGMENT</span>
                                      {cit.snippet}
                                    </div>
                                    
                                    {cit.url && cit.url !== "#" && (
                                      <div className="mt-3 flex justify-end">
                                        <a 
                                          href={cit.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100 rounded-lg px-3 py-1.5"
                                        >
                                          <span>View Original Resource</span>
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {isLoading && <LoadingBubble />}
            <div ref={chatEndRef} />
          </div>
        )}
      </main>

      {/* 3. Input Form at bottom */}
      <footer className="input-area-wrapper">
        <hr className="divider-line" />
        
        {/* Render attached files list if any */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3 w-full max-w-[900px] px-2 select-none">
            {attachedFiles.map((file, idx) => (
              <div 
                key={idx} 
                className="flex items-center space-x-2 bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-1 text-xs text-indigo-700 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="font-medium truncate max-w-[120px]">{file.name}</span>
                <button 
                  type="button" 
                  onClick={() => removeAttachedFile(idx)}
                  className="text-indigo-400 hover:text-indigo-600 font-bold ml-1 text-sm focus:outline-none"
                  title="Remove file"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="input-container">
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
            title="Attach files"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip className="w-5 h-5" />
          </button>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            className="hidden"
            accept=".pdf,.txt,.doc,.docx,.png,.jpg,.jpeg,.json,.csv,.ts,.tsx,.js,.jsx"
          />

          <input
            className="chat-input"
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Ask me anything about ML..."
          />

          <button
            type="submit"
            disabled={isLoading || (!input.trim() && attachedFiles.length === 0)}
            className="send-button"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[11px] text-slate-400 mt-4 select-none font-medium">
          Powered by LangChain, AstraDB & OpenAI
        </p>
      </footer>
    </div>
  );
}
