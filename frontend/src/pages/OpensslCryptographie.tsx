import { useState, type FormEvent } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import './openssl-cryptographie.css';

const formats = [
  { value: 'base64', label: 'Base64', hint: 'Texte ↔ Base64' },
  { value: 'hex', label: 'Hexadécimal', hint: 'Texte ↔ octets hexadécimaux' },
  { value: 'url', label: 'URL', hint: 'Texte ↔ composant URL' },
] as const;

type Format = (typeof formats)[number]['value'];
type Mode = 'encode' | 'decode';

const formatLabels: Record<Format, string> = {
  base64: 'Base64',
  hex: 'hexadécimal',
  url: 'URL',
};

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return window.btoa(binary);
}

function decodeUtf8(bytes: Uint8Array, format: string): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new Error(`Le résultat ${format} ne contient pas de texte UTF-8 valide.`);
  }
}

function transformText(value: string, format: Format, mode: Mode): string {
  if (format === 'base64') {
    if (mode === 'encode') {
      return bytesToBase64(new TextEncoder().encode(value));
    }

    let binary: string;
    try {
      binary = window.atob(value.replace(/\s/g, ''));
    } catch {
      throw new Error('Cette valeur Base64 est invalide. Vérifiez le texte saisi.');
    }
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return decodeUtf8(bytes, 'Base64');
  }

  if (format === 'hex') {
    if (mode === 'encode') {
      return Array.from(new TextEncoder().encode(value), (byte) => byte.toString(16).padStart(2, '0')).join('');
    }

    const normalized = value.replace(/\s/g, '');
    if (!/^(?:[0-9a-f]{2})*$/i.test(normalized)) {
      throw new Error('Hexadécimal invalide : utilisez des paires de chiffres de 00 à ff.');
    }
    const bytes = new Uint8Array(normalized.length / 2);
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Number.parseInt(normalized.slice(index * 2, index * 2 + 2), 16);
    }
    return decodeUtf8(bytes, 'hexadécimal');
  }

  if (mode === 'encode') {
    return encodeURIComponent(value);
  }

  try {
    return decodeURIComponent(value);
  } catch {
    throw new Error('Cette valeur ne peut pas être décodée comme composant URL.');
  }
}

export default function OpensslCryptographie() {
  usePageTitle('Atelier d’encodage — Projet OpenSSL', 'Encodez et décodez du texte en Base64, hexadécimal ou URL dans votre navigateur.');
  const [format, setFormat] = useState<Format>('base64');
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const clearFeedback = () => {
    setOutput('');
    setError(null);
    setNotice(null);
  };

  const handleTransform = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setNotice(null);

    try {
      setOutput(transformText(input, format, mode));
    } catch (transformError) {
      setOutput('');
      setError(transformError instanceof Error ? transformError.message : 'La transformation a échoué.');
    }
  };

  const handleCopy = async () => {
    setError(null);
    setNotice(null);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('La copie n’est pas disponible dans ce navigateur.');
      }
      await navigator.clipboard.writeText(output);
      setNotice('Résultat copié dans le presse-papiers.');
    } catch {
      setError('Impossible de copier le résultat. Sélectionnez-le puis copiez-le manuellement.');
    }
  };

  const selectedFormatLabel = formatLabels[format];
  const inputPlaceholder = mode === 'encode'
    ? 'Saisissez le texte à encoder…'
    : `Collez ici une valeur ${selectedFormatLabel} à décoder…`;

  return (
    <div className="openssl-site">
      <header className="openssl-header">
        <a className="openssl-brand" href="/projects/openssl-cryptographie" aria-label="Retour au projet OpenSSL">
          <span className="openssl-brand-mark" aria-hidden="true">⌘</span>
          <span><strong>ATELIER</strong><small>ENCODAGE DE TEXTE</small></span>
        </a>
        <a className="openssl-back-link" href="/projects/openssl-cryptographie">← Fiche du projet</a>
      </header>

      <main className="openssl-main">
        <div className="openssl-notice" role="note">
          <span className="openssl-notice-icon" aria-hidden="true">!</span>
          <p><strong>Encodage ≠ chiffrement.</strong> Base64, hexadécimal et URL ne protègent pas les données. N’y collez pas de secrets. Les transformations sont effectuées dans votre navigateur, sans envoi au serveur.</p>
        </div>

        <section className="openssl-intro">
          <p className="openssl-eyebrow">PROJET OPENSSL · DÉMONSTRATION PÉDAGOGIQUE</p>
          <h1>Atelier d’encodage</h1>
          <p>Transformez du texte et observez le résultat. Choisissez un format, puis encodez ou décodez.</p>
        </section>

        <form className="openssl-workbench" onSubmit={handleTransform}>
          <div className="openssl-controls">
            <div className="openssl-format-control">
              <span className="openssl-control-label" id="openssl-format-label">Format</span>
              <div className="openssl-format-tabs" role="group" aria-labelledby="openssl-format-label">
                {formats.map((item) => (
                  <button
                    className={format === item.value ? 'is-active' : ''}
                    key={item.value}
                    onClick={() => {
                      setFormat(item.value);
                      clearFeedback();
                    }}
                    type="button"
                    aria-pressed={format === item.value}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="openssl-mode-control">
              <span className="openssl-control-label" id="openssl-mode-label">Opération</span>
              <div className="openssl-mode-tabs" role="group" aria-labelledby="openssl-mode-label">
                <button className={mode === 'encode' ? 'is-active' : ''} onClick={() => { setMode('encode'); clearFeedback(); }} type="button" aria-pressed={mode === 'encode'}>Encoder</button>
                <button className={mode === 'decode' ? 'is-active' : ''} onClick={() => { setMode('decode'); clearFeedback(); }} type="button" aria-pressed={mode === 'decode'}>Décoder</button>
              </div>
            </div>
          </div>

          <div className="openssl-editor-grid">
            <div className="openssl-editor">
              <label htmlFor="openssl-input">{mode === 'encode' ? 'Texte à encoder' : `Valeur ${selectedFormatLabel} à décoder`}</label>
              <textarea
                id="openssl-input"
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  clearFeedback();
                }}
                placeholder={inputPlaceholder}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
              />
              <span className="openssl-editor-hint">{formats.find((item) => item.value === format)?.hint}</span>
            </div>

            <div className="openssl-editor openssl-result">
              <div className="openssl-result-heading">
                <label htmlFor="openssl-output">Résultat</label>
                <button className="openssl-copy-button" onClick={handleCopy} type="button" disabled={!output}>Copier</button>
              </div>
              <textarea id="openssl-output" value={output} readOnly placeholder="Le résultat s’affichera ici." spellCheck={false} />
              <span className="openssl-editor-hint">Le résultat reste dans cette page.</span>
            </div>
          </div>

          <div className="openssl-form-footer">
            <p className="openssl-status" aria-live="polite">
              {error && <span className="openssl-error" role="alert">{error}</span>}
              {!error && notice && <span className="openssl-success">{notice}</span>}
              {!error && !notice && 'Aucune donnée n’est transmise.'}
            </p>
            <button className="openssl-submit" type="submit">{mode === 'encode' ? 'Encoder le texte' : 'Décoder la valeur'} <span aria-hidden="true">→</span></button>
          </div>
        </form>

        <section className="openssl-explainer" aria-labelledby="openssl-explainer-title">
          <div>
            <p className="openssl-eyebrow">À RETENIR</p>
            <h2 id="openssl-explainer-title">Des formats, pas des protections</h2>
          </div>
          <p>Un texte encodé peut être décodé sans clé. Cet atelier illustre uniquement des conversions de représentation; il ne réalise pas de chiffrement ni d’opération OpenSSL.</p>
        </section>
      </main>

      <footer className="openssl-footer">
        <span>ATELIER D’ENCODAGE · TRAITEMENT LOCAL</span>
        <a href="/projects/openssl-cryptographie">Retour au portfolio <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}
