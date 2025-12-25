import { Conversation } from '../types';

const now = new Date();

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    platform: 'facebook_1',
    buyerName: 'Marco Rossi',
    productName: 'Cucina Lube 3mt',
    status: 'new',
    unreadCount: 1,
    lastUpdated: new Date(now.getTime() - 1000 * 60 * 30), // 30 mins ago
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Ciao, è ancora disponibile?', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 24) },
      { id: 'm2', sender: 'me', text: 'Sì, è disponibile.', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 23) },
      { id: 'm3', sender: 'buyer', text: 'Mi servirebbero le misure precise del piano cottura e se è compreso il trasporto a Milano zona Navigli.', timestamp: new Date(now.getTime() - 1000 * 60 * 30) },
    ],
    aiAnalysis: {
      score: 95,
      category: 'serious_lead',
      summary: 'Cliente molto interessato. Richiede misure specifiche e info logistiche (trasporto).',
      suggestedAction: 'reply_immediately',
      keyPoints: ['Richiesta misure', 'Richiesta trasporto (Milano)'],
      reasoning: 'Domande specifiche indicano intenzione d\'acquisto reale, non solo curiosità.',
    }
  },
  {
    id: '2',
    platform: 'subito',
    buyerName: 'Luca Bianchi',
    productName: 'Isola Cucina Moderna',
    status: 'active',
    unreadCount: 0,
    lastUpdated: new Date(now.getTime() - 1000 * 60 * 120),
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Ultimo prezzo?', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 5) },
      { id: 'm2', sender: 'me', text: 'Il prezzo è quello indicato, leggermente trattabile se vieni a prenderla domani.', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 4) },
      { id: 'm3', sender: 'buyer', text: 'Offro 100 euro.', timestamp: new Date(now.getTime() - 1000 * 60 * 120) },
    ],
    aiAnalysis: {
      score: 10,
      category: 'time_waster',
      summary: 'Offerta al ribasso aggressiva e irrealistica. Tipico perditempo.',
      suggestedAction: 'ignore',
      keyPoints: ['Lowball offer', 'Domanda secca su prezzo'],
      reasoning: 'Non ha chiesto dettagli sul prodotto, solo prezzo. Offerta troppo bassa rispetto al valore.',
    }
  },
  {
    id: '3',
    platform: 'facebook_2',
    buyerName: 'Giulia Verdi',
    productName: 'Cucina Scavolini Usata',
    status: 'new',
    unreadCount: 2,
    lastUpdated: new Date(now.getTime() - 1000 * 60 * 15),
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Salve, vorrei venire a vederla con mio marito.', timestamp: new Date(now.getTime() - 1000 * 60 * 60) },
      { id: 'm2', sender: 'buyer', text: 'Siamo disponibili sabato mattina. Accettate bonifico istantaneo?', timestamp: new Date(now.getTime() - 1000 * 60 * 15) },
    ],
    aiAnalysis: {
      score: 98,
      category: 'serious_lead',
      summary: 'Proposta di visita concreta e domanda sul pagamento. Alta probabilità di chiusura.',
      suggestedAction: 'reply_immediately',
      keyPoints: ['Richiesta visita', 'Domanda pagamento', 'Urgenza'],
      reasoning: 'Chi parla di visita e metodi di pagamento è nella fase finale del funnel decisionale.',
    }
  },
  {
    id: '4',
    platform: 'facebook_1',
    buyerName: 'Utente Facebook',
    productName: 'Lavello Inox',
    status: 'active',
    unreadCount: 0,
    lastUpdated: new Date(now.getTime() - 1000 * 60 * 60 * 48), // 2 days ago
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Disponibile?', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 50) },
      { id: 'm2', sender: 'me', text: 'Sì.', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 48) },
    ],
    aiAnalysis: {
      score: 20,
      category: 'time_waster',
      summary: 'Ghosting. Ha chiesto disponibilità ma non ha risposto dopo 2 giorni.',
      suggestedAction: 'archive',
      keyPoints: ['Ghosting', 'Messaggio generico'],
      reasoning: 'Nessuna attività dopo la conferma di disponibilità.',
    }
  },
  {
    id: '5',
    platform: 'subito',
    buyerName: 'Alessandra Neri',
    productName: 'Cucina completa angolare',
    status: 'snoozed',
    unreadCount: 0,
    lastUpdated: new Date(now.getTime() - 1000 * 60 * 60 * 2),
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Devo prendere le misure a casa nuova, mi consegnano le chiavi venerdì. Posso riscriverti settimana prossima?', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 2) },
      { id: 'm2', sender: 'me', text: 'Certamente, a presto.', timestamp: new Date(now.getTime() - 1000 * 60 * 60 * 1.9) },
    ],
    aiAnalysis: {
      score: 60,
      category: 'potential',
      summary: 'Interessata ma in attesa di dati esterni (chiavi casa).',
      suggestedAction: 'wait',
      keyPoints: ['Attesa misure', 'Future prospect'],
      reasoning: 'Cliente onesta, inutile forzare ora. Da ricontattare tra una settimana.',
    }
  }
];
