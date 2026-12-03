import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Excalidraw, serializeAsJSON } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';
import './style.css';

function parseScene(text) {
  const parsed = JSON.parse(text);
  if (!parsed || parsed.type !== 'excalidraw' || !Array.isArray(parsed.elements) || (parsed.files != null && (typeof parsed.files !== 'object' || Array.isArray(parsed.files)))) {
    throw new Error('O arquivo não contém uma cena Excalidraw válida.');
  }
  return { elements: parsed.elements, appState: parsed.appState || {}, files: parsed.files || {} };
}
function App() {
  const [scene, setScene] = useState(null);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('Abrindo arquivo…');
  const [generation, setGeneration] = useState(0);
  const docRef = useRef(null);
  const baseline = useRef(null);
  const timer = useRef(null);
  const epoch = useRef(0);
  const readOnly = useRef(true);
  useEffect(() => {
    let active = true;
    let subscription;
    function load(text, doc) {
      clearTimeout(timer.current);
      epoch.current++;
      try {
        const parsed = parseScene(text);
        baseline.current = null;
        readOnly.current = doc.readOnly;
        setScene(parsed); setError(''); setStatus(doc.readOnly ? 'Somente leitura' : 'Arquivo aberto');
        setGeneration(value => value + 1);
      } catch (e) { setScene(null); setError(`Não foi possível abrir o arquivo: ${e.message}`); setStatus('Arquivo não carregado'); }
    }
    (async () => {
      try {
        if (!window.orca?.document?.session) throw new Error('Este editor precisa do Orca 1.4.248 ou superior.');
        // Sem merge automático: o Orca apresenta conflitos em vez de juntar desenhos incorretamente.
        const doc = await window.orca.document.session({ debounceMs: 300 });
        if (!active) return;
        docRef.current = doc;
        subscription = doc.onReplace(text => load(text, doc));
        load(doc.value, doc);
      } catch (e) { if (active) { setError(e.message || String(e)); setStatus('Editor indisponível'); } }
    })();
    return () => { active = false; clearTimeout(timer.current); subscription?.dispose?.(); };
  }, []);
  function changed(elements, appState, files) {
    if (!docRef.current || readOnly.current) return;
    const next = serializeAsJSON(elements, appState, files, 'local');
    // A primeira notificação é a hidratação do desenho: não grava nem normaliza o arquivo ao abrir.
    if (baseline.current === null) { baseline.current = next; return; }
    if (next === baseline.current) return;
    baseline.current = next;
    clearTimeout(timer.current);
    const current = epoch.current;
    timer.current = setTimeout(() => {
      if (epoch.current !== current) return;
      try { docRef.current.change(next); setStatus('Alterações enviadas ao Orca'); }
      catch (e) { setError(`Não foi possível enviar alterações: ${e.message || e}`); }
    }, 250);
  }
  return <><header><strong>Excalidraw</strong><span role="status">{status}</span></header>{error ? <div className="error" role="alert">{error}</div> : scene ? <main><Excalidraw key={generation} initialData={scene} onChange={changed} viewModeEnabled={readOnly.current} langCode="pt-BR" /></main> : null}</>;
}
createRoot(document.getElementById('root')).render(<App />);
