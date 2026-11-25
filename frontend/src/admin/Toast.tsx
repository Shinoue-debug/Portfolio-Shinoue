import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

type Tone = 'ok' | 'error';
const Ctx = createContext<(msg: string, tone?: Tone) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; msg: string; tone: Tone }[]>([]);
  const notify = useCallback((msg: string, tone: Tone = 'ok') => {
    const id = Date.now() + Math.random();
    setItems((l) => [...l, { id, msg, tone }]);
    setTimeout(() => setItems((l) => l.filter((i) => i.id !== id)), 3500);
  }, []);
  return (
    <Ctx.Provider value={notify}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 left-4 z-[60] space-y-2">
        {items.map((i) => (
          <div key={i.id} className={`rounded-2xl px-4 py-3 text-sm shadow-lift ${i.tone === 'ok' ? 'bg-ink text-bg' : 'bg-red-600 text-white'}`}>{i.msg}</div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
