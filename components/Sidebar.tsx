import React from 'react';
import { LayoutDashboard, Inbox, MessageSquareWarning, Archive, BellOff, User } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
  unreadCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, unreadCount }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Riepilogo', icon: LayoutDashboard },
    { id: 'inbox', label: 'Tutti i messaggi', icon: Inbox, badge: unreadCount },
    { id: 'priority', label: 'Alta Priorità', icon: MessageSquareWarning, color: 'text-red-600' },
    { id: 'snoozed', label: 'In Pausa', icon: BellOff },
    { id: 'ignored', label: 'Ignorati', icon: Archive },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="bg-emerald-500 w-3 h-3 rounded-full animate-pulse"></span>
          KitchenAI
        </h1>
        <p className="text-xs text-slate-500 mt-1">Sales Assistant v1.0</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
              currentView === item.id
                ? 'bg-slate-800 text-white'
                : 'hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className={item.color || ''} />
              <span>{item.label}</span>
            </div>
            {item.badge && item.badge > 0 && (
              <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
            <User size={16} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Venditore</p>
            <p className="text-xs text-slate-500">3 Account Collegati</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
