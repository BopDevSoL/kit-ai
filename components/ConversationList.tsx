import React from 'react';
import { Conversation } from '../types';
import { Facebook, ShoppingBag, AlertCircle, Plus } from 'lucide-react';

interface ConversationListProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAddConversation: () => void;
  title: string;
}

const ConversationList: React.FC<ConversationListProps> = ({ conversations, selectedId, onSelect, onAddConversation, title }) => {
  
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'facebook_1':
      case 'facebook_2':
        return <Facebook size={14} className="text-blue-600" />;
      case 'subito':
        return <ShoppingBag size={14} className="text-orange-600" />;
      default:
        return null;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (score >= 50) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  return (
    <div className="w-80 bg-white border-r border-slate-200 flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-slate-700">{title}</h2>
          <p className="text-xs text-slate-500">{conversations.length} conversazioni attive</p>
        </div>
        <button 
          onClick={onAddConversation}
          className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-sm"
          title="Nuova Conversazione (Simulata)"
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="overflow-y-auto flex-1">
        {conversations.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            <p>Nessuna conversazione in questa vista.</p>
          </div>
        ) : (
          conversations.map((conv) => {
            const analysis = conv.aiAnalysis;
            const lastMsg = conv.messages[conv.messages.length - 1];
            return (
              <div
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-all ${
                  selectedId === conv.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    {analysis && (
                      <span className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getScoreColor(analysis.score)}`}>
                        {analysis.score}
                      </span>
                    )}
                    <span className="font-medium text-slate-800 truncate max-w-[120px]">{conv.buyerName}</span>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {conv.lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-xs text-slate-500 mb-2 truncate font-medium">{conv.productName}</p>
                <p className="text-sm text-slate-600 line-clamp-2 mb-2">
                  {lastMsg ? lastMsg.text : <i>Nessun messaggio</i>}
                </p>

                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-100 border border-slate-200">
                    {getPlatformIcon(conv.platform)}
                    <span className="text-[10px] uppercase font-bold text-slate-500">
                      {conv.platform.replace('_', ' ')}
                    </span>
                  </div>
                  {analysis?.suggestedAction === 'reply_immediately' && (
                    <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
                      <AlertCircle size={12} />
                      Rispondi
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ConversationList;
