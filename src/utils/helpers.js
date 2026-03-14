export const uid = () => Math.random().toString(36).slice(2, 10);

export const roomColor = (room) => ({
  'Bedroom':     'bg-violet-500/20 text-violet-300 border-violet-500/30',
  'Kitchen':     'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Bathroom':    'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'Living Room': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'Balcony':     'bg-sky-500/20 text-sky-300 border-sky-500/30',
  'Exterior':    'bg-amber-500/20 text-amber-300 border-amber-500/30',
}[room] || 'bg-slate-500/20 text-slate-300 border-slate-500/30');

export const styleColor = (style) => ({
  'Modern':        'bg-indigo-500/20 text-indigo-300',
  'Minimalist':    'bg-slate-500/20 text-slate-300',
  'Traditional':   'bg-yellow-500/20 text-yellow-300',
  'Industrial':    'bg-zinc-500/20 text-zinc-300',
  'Scandinavian':  'bg-blue-500/20 text-blue-300',
  'Bohemian':      'bg-pink-500/20 text-pink-300',
}[style] || 'bg-slate-500/20 text-slate-300');

export const clutterLabel = (score) =>
  score <= 3 ? { label: 'Clean', color: 'text-emerald-400' } :
  score <= 6 ? { label: 'Moderate', color: 'text-yellow-400' } :
               { label: 'Cluttered', color: 'text-red-400' };

export const confidenceColor = (c) =>
  c >= 85 ? '#22c55e' : c >= 70 ? '#f59e0b' : '#ef4444';
