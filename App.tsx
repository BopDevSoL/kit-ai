import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import ConversationList from './components/ConversationList';
import ChatView from './components/ChatView';
import Dashboard from './components/Dashboard';
import { MOCK_CONVERSATIONS } from './services/mockData';
import { Conversation, AIAnalysis, Sender } from './types';

const App: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, inbox, priority, snoozed, ignored
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const handleUpdateStatus = (id: string, status: Conversation['status']) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    if (status === 'ignored' || status === 'archived') {
      setSelectedChatId(null);
    }
  };

  const handleUpdateAnalysis = (id: string, analysis: AIAnalysis) => {
    setConversations(prev => prev.map(c => c.id === id ? { ...c, aiAnalysis: analysis } : c));
  };

  const handleSendMessage = (id: string, text: string, sender: Sender) => {
    setConversations(prev => prev.map(c => {
      if (c.id !== id) return c;
      
      const newMessage = {
        id: `m-${Date.now()}`,
        sender: sender,
        text: text,
        timestamp: new Date()
      };
      
      return {
        ...c,
        messages: [...c.messages, newMessage],
        lastUpdated: new Date(),
        // If buyer sends, increment unread. If me, reset.
        unreadCount: sender === 'buyer' ? c.unreadCount + 1 : 0
      };
    }));
  };

  const handleAddConversation = () => {
    const newId = `new-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      platform: 'facebook_1',
      buyerName: 'Nuovo Cliente',
      productName: 'Cucina da definire',
      messages: [],
      status: 'new',
      unreadCount: 0,
      lastUpdated: new Date()
    };
    
    setConversations(prev => [newConv, ...prev]);
    setSelectedChatId(newId);
    setCurrentView('inbox');
  };

  const filteredConversations = useMemo(() => {
    switch (currentView) {
      case 'inbox':
        return conversations.filter(c => c.status === 'new' || c.status === 'active');
      case 'priority':
        return conversations.filter(c => (c.status === 'new' || c.status === 'active') && (c.aiAnalysis?.score || 0) > 70);
      case 'snoozed':
        return conversations.filter(c => c.status === 'snoozed');
      case 'ignored':
        return conversations.filter(c => c.status === 'ignored' || c.status === 'archived');
      default:
        return conversations;
    }
  }, [currentView, conversations]);

  // Sort: Priority first, then date
  const sortedConversations = useMemo(() => {
    return [...filteredConversations].sort((a, b) => {
      const scoreA = a.aiAnalysis?.score || 0;
      const scoreB = b.aiAnalysis?.score || 0;
      if (scoreA !== scoreB) return scoreB - scoreA;
      return b.lastUpdated.getTime() - a.lastUpdated.getTime();
    });
  }, [filteredConversations]);

  const selectedConversation = conversations.find(c => c.id === selectedChatId) || null;
  const unreadCount = conversations.filter(c => (c.status === 'new' || c.status === 'active') && c.unreadCount > 0).length;

  return (
    <div className="flex h-screen bg-white font-sans text-slate-900">
      <Sidebar 
        currentView={currentView} 
        setView={(view) => {
            setCurrentView(view);
            setSelectedChatId(null);
        }} 
        unreadCount={unreadCount} 
      />
      
      {currentView === 'dashboard' ? (
        <Dashboard 
          conversations={conversations} 
          onNavigateToInbox={() => setCurrentView('priority')}
        />
      ) : (
        <>
          <ConversationList 
            conversations={sortedConversations}
            selectedId={selectedChatId}
            onSelect={setSelectedChatId}
            onAddConversation={handleAddConversation}
            title={
                currentView === 'priority' ? 'Alta Priorità' :
                currentView === 'snoozed' ? 'In Pausa' :
                currentView === 'ignored' ? 'Archivio / Ignorati' : 'Inbox'
            }
          />
          <ChatView 
            conversation={selectedConversation}
            onUpdateStatus={handleUpdateStatus}
            onUpdateAnalysis={handleUpdateAnalysis}
            onSendMessage={handleSendMessage}
          />
        </>
      )}
    </div>
  );
};

export default App;
