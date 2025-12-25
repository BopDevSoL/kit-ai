import React, { useState, useRef, useEffect } from 'react';
import { Conversation, AIAnalysis, Sender } from '../types';
import { analyzeConversation } from '../services/geminiService';
import { Send, BrainCircuit, ThumbsDown, Clock, Archive, ShieldAlert, User, Store } from 'lucide-react';

interface ChatViewProps {
  conversation: Conversation | null;
  onUpdateStatus: (id: string, status: Conversation['status']) => void;
  onUpdateAnalysis: (id: string, analysis: AIAnalysis) => void;
  onSendMessage: (id: string, text: string, sender: Sender) => void;
}

const ChatView: React.FC<ChatViewProps> = ({ conversation, onUpdateStatus, onUpdateAnalysis, onSendMessage }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [inputText, setInputText] = useState('');
  const [activeSender, setActiveSender] = useState<Sender>('me');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages]);

  if (!conversation) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
        <BrainCircuit size={64} className="mb-4 text-slate-300" />
        <p className="text-lg">Seleziona una conversazione o creane una nuova (+).</p>
      </div>
    );
  }

  const handleManualAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeConversation(conversation.productName, conversation.messages);
      onUpdateAnalysis(conversation.id, analysis);
    } catch (e) {
      console.error(e);
      alert("Errore durante l'analisi AI.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(conversation.id, inputText, activeSender);
    setInputText('');
    // Auto-analyze after a short delay to simulate "Agent watching"
    // In a real app, this might be debounced or server-side triggered.
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const ai = conversation.aiAnalysis;

  return (
    <div className="flex-1 flex h-full">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white shadow-sm z-10">
          <div>
            <h2 className="text-lg font-bold text-slate-800">{conversation.buyerName}</h2>
            <p className="text-sm text-slate-500">{conversation.productName}</p>
          </div>
          <div className="flex gap-2">
             <button 
              onClick={() => onUpdateStatus(conversation.id, 'snoozed')}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-full tooltip" title="Pausa (Ricontrolla dopo)"
            >
              <Clock size={20} />
            </button>
            <button 
              onClick={() => onUpdateStatus(conversation.id, 'ignored')}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-full text-red-500 hover:bg-red-50" title="Ignora (Perditempo)"
            >
              <ThumbsDown size={20} />
            </button>
            <button 
               onClick={() => onUpdateStatus(conversation.id, 'archived')}
               className="p-2 text-slate-500 hover:bg-slate-100 rounded-full" title="Archivia"
            >
              <Archive size={20} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
          {conversation.messages.length === 0 && (
            <div className="text-center text-slate-400 mt-10">
              <p>Inizia a scrivere per simulare la conversazione.</p>
              <p className="text-xs">Usa i tasti sotto per cambiare chi sta parlando.</p>
            </div>
          )}
          {conversation.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-xl p-4 shadow-sm ${
                  msg.sender === 'me'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <p className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-blue-100' : 'text-slate-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Interactive Input Area */}
        <div className="p-4 bg-white border-t border-slate-200">
           {ai?.suggestedAction === 'ignore' && (
             <div className="mb-2 p-2 bg-red-50 text-red-800 text-xs rounded border border-red-200 flex items-center gap-2 animate-pulse">
               <ShieldAlert size={14} />
               <strong>AI:</strong> Questo utente sembra un perditempo.
             </div>
           )}
           
           {/* Simulator Controls */}
           <div className="flex items-center gap-2 mb-2">
             <span className="text-xs font-bold text-slate-400 uppercase mr-2">Scrivi come:</span>
             <button 
                onClick={() => setActiveSender('me')}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  activeSender === 'me' ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
             >
               <Store size={14} />
               Venditore (Tu)
             </button>
             <button 
                onClick={() => setActiveSender('buyer')}
                className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  activeSender === 'buyer' ? 'bg-orange-100 text-orange-700 ring-2 ring-orange-500' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
             >
               <User size={14} />
               Cliente (Acquirente)
             </button>
           </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Scrivi un messaggio come ${activeSender === 'me' ? 'te stesso' : 'il cliente'}...`}
              className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* AI Intelligence Panel */}
      <div className="w-80 bg-slate-50 border-l border-slate-200 overflow-y-auto p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <BrainCircuit size={18} className="text-emerald-600" />
            Analisi AI
            </h3>
            <button 
                onClick={handleManualAnalysis}
                disabled={isAnalyzing || conversation.messages.length === 0}
                className="text-xs bg-white border border-slate-300 px-2 py-1 rounded hover:bg-slate-100 disabled:opacity-50 flex items-center gap-1"
            >
                {isAnalyzing ? (
                  <>
                   <div className="w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin"></div>
                   Analisi...
                  </>
                ) : 'Aggiorna'}
            </button>
        </div>

        {ai ? (
          <>
            {/* Score Card */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Qualità Lead</div>
              <div className={`text-4xl font-black mb-2 ${
                  ai.score > 75 ? 'text-emerald-600' : ai.score > 40 ? 'text-amber-500' : 'text-red-500'
              }`}>
                {ai.score}<span className="text-lg text-slate-300">/100</span>
              </div>
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                ${ai.category === 'serious_lead' ? 'bg-emerald-100 text-emerald-800' : 
                  ai.category === 'time_waster' ? 'bg-red-100 text-red-800' : 
                  'bg-amber-100 text-amber-800'}`}>
                {ai.category.replace('_', ' ')}
              </div>
            </div>

            {/* Action Card */}
            <div className={`p-4 rounded-xl border border-l-4 shadow-sm ${
                ai.suggestedAction === 'reply_immediately' ? 'bg-blue-50 border-blue-200 border-l-blue-500' : 
                ai.suggestedAction === 'ignore' ? 'bg-slate-100 border-slate-200 border-l-slate-400' :
                'bg-amber-50 border-amber-200 border-l-amber-500'
            }`}>
              <div className="text-xs font-bold uppercase text-slate-500 mb-1">Suggerimento</div>
              <div className="font-semibold text-slate-800 flex items-center gap-2">
                {ai.suggestedAction === 'reply_immediately' ? 'Rispondi Subito 🔥' :
                 ai.suggestedAction === 'ignore' ? 'Lascia perdere 🚫' : 
                 ai.suggestedAction === 'wait' ? 'Attendi ⏳' : 'Archivia 📂'}
              </div>
            </div>

            {/* Reasoning */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
              <h4 className="font-semibold text-slate-800 mb-2 text-sm">Perché?</h4>
              <p className="text-sm text-slate-600 italic leading-relaxed">"{ai.reasoning}"</p>
            </div>

            {/* Key Points */}
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-800 text-sm pl-1">Segnali rilevati</h4>
              {ai.keyPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm bg-white p-2 rounded border border-slate-100">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span className="text-slate-700">{point}</span>
                </div>
              ))}
            </div>
            
            {/* Quick Summary */}
             <div className="bg-slate-100 p-3 rounded-lg text-xs text-slate-500">
                <span className="font-bold">Sintesi:</span> {ai.summary}
             </div>
          </>
        ) : (
          <div className="text-center p-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
             {conversation.messages.length > 0 
                ? "Clicca 'Aggiorna' per analizzare questa chat con l'AI."
                : "Aggiungi messaggi per abilitare l'analisi."}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatView;
