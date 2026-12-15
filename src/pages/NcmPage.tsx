import { useEffect, useState, type FormEvent } from 'react';
import { coreContext } from '../data/loaders';
import { loadNcmDescriptions } from '../data/ncm-reference';
import { formatNcm, normalizeDigits, normalizeText } from '../core/normalize';

export function NcmPage() {
  const [input, setInput] = useState('');
  const [term, setTerm] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => { void loadNcmDescriptions().finally(() => setReady(true)); }, []);
  const normalized = normalizeText(term);
  const numeric = /^[\d.\s]+$/.test(term);
  const matches = normalized ? coreContext.ncm.filter((item) => numeric
    ? item.codigo.startsWith(normalizeDigits(term))
    : normalizeText(item.descricao || '').includes(normalized)).slice(0, 100) : [];

  function search(event: FormEvent) {
    event.preventDefault();
    setTerm(input.trim());
  }

  return <section className="panel">
    <h2>Pesquisar códigos</h2>
    <form onSubmit={search}>
      <label>Código ou descrição
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Caneca ou 99000001" maxLength={180} />
      </label>
      <button type="submit" className="primary" disabled={!ready}>Pesquisar</button>
    </form>
    {term && <p role="status">{matches.length ? `${matches.length} resultado(s) na referência local.` : 'Nenhum resultado na referência local.'}</p>}
    {matches.length > 0 && <ul>{matches.map((item) => <li key={item.codigo}><b>{formatNcm(item.codigo)}</b> — {item.descricao}</li>)}</ul>}
  </section>;
}
