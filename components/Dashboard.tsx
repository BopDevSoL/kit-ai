import React from 'react';
import { Conversation } from '../types';
import { Flame, Clock, Archive, DollarSign } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface DashboardProps {
  conversations: Conversation[];
  onNavigateToInbox: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ conversations, onNavigateToInbox }) => {
  const highPriority = conversations.filter(c => (c.aiAnalysis?.score || 0) > 75 && c.status === 'new' || c.status === 'active');
  const snoozed = conversations.filter(c => c.status === 'snoozed');
  const timeWasters = conversations.filter(c => c.aiAnalysis?.category === 'time_waster');
  
  // Data for chart
  const data = [
    { name: 'Serious', value: conversations.filter(c => c.aiAnalysis?.category === 'serious_lead').length },
    { name: 'Potential', value: conversations.filter(c => c.aiAnalysis?.category === 'potential').length },
    { name: 'Negotiator', value: conversations.filter(c => c.aiAnalysis?.category === 'negotiator').length },
    { name: 'Time Waster', value: conversations.filter(c => c.aiAnalysis?.category === 'time_waster').length },
  ];

  return (
    <div className="flex-1 bg-slate-50 p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Buongiorno, Venditore.</h1>
          <p className="text-slate-500 mt-2">Ecco il punto della situazione sulle tue vendite.</p>
        </header>

        {/* Priority Banner */}
        {highPriority.length > 0 ? (
          <div 
            onClick={onNavigateToInbox}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg mb-8 cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full animate-pulse">
                <Flame size={32} className="text-yellow-300" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{highPriority.length} Conversazioni Importanti</h2>
                <p className="text-blue-100">Richiedono la tua attenzione immediata (Misure, Consegna, Pagamento).</p>
              </div>
              <div className="ml-auto bg-white text-blue-700 px-4 py-2 rounded-lg font-bold text-sm">
                Vai all'inbox
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-500 rounded-2xl p-6 text-white shadow-lg mb-8">
            <h2 className="text-2xl font-bold">Tutto sotto controllo.</h2>
            <p className="text-emerald-100">Hai risposto a tutti i clienti importanti.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><Clock size={20}/></div>
              <h3 className="font-semibold text-slate-700">In Pausa</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">{snoozed.length}</p>
            <p className="text-xs text-slate-400 mt-1">Da ricontattare più avanti</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-100 text-red-600 rounded-lg"><Archive size={20}/></div>
              <h3 className="font-semibold text-slate-700">Perditempo Filtrati</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">{timeWasters.length}</p>
            <p className="text-xs text-slate-400 mt-1">Ignorati automaticamente</p>
          </div>
          
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><DollarSign size={20}/></div>
              <h3 className="font-semibold text-slate-700">Potenziale in Chiusura</h3>
            </div>
            <p className="text-3xl font-bold text-slate-900">
               {highPriority.length}
            </p>
            <p className="text-xs text-slate-400 mt-1">Lead caldi attivi</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-6">Qualità dei Lead (Ultimi 7 giorni)</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                        <YAxis hide />
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{fill: '#f1f5f9'}}
                        />
                        <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={50} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
