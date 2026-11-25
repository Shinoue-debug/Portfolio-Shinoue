import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { api, ApiError } from '@/lib/api';
import type { ApiEnvelope } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Form';
import { useToast } from './Toast';

export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const upload = async (file: File) => {
    const form = new FormData();
    form.append('file', file);
    setBusy(true);
    try {
      const r = await api.upload<ApiEnvelope<{ url: string }>>('/admin/media', form);
      onChange(r.data.url);
      toast('Image téléversée');
    } catch (e) {
      toast(e instanceof ApiError ? (e.errors?.file?.[0] ?? e.message) : 'Échec du téléversement', 'error');
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-3">
      {value && <img src={value} alt="Aperçu" className="h-32 rounded-2xl border border-line object-cover" />}
      <div className="flex gap-2">
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="URL de l'image" />
        <Button type="button" variant="ghost" disabled={busy} onClick={() => ref.current?.click()}><Upload size={16} />{busy ? '…' : 'Téléverser'}</Button>
      </div>
      <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ''; }} />
    </div>
  );
}
