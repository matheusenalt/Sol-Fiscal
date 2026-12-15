import { useEffect, useState } from 'react';
import { baseMeta } from '../data/loaders';
import { clearClassTribOverride, parseClassTribUpdateFile, saveClassTribOverride } from '../data/classtrib-update';
import { officialFiscalReference } from '../data/official-reference';
import { activeNcmDescriptionStatus, importNcmDescriptions, loadNcmDescriptions } from '../data/ncm-reference';

export function UpdatesPage() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [ncmStatus, setNcmStatus] = useState(activeNcmDescriptionStatus);
  useEffect(() => { void loadNcmDescriptions().then(setNcmStatus); }, []);

  async function importFile(kind: 'NCM' | 'cClassTrib', file?: File) {
    if (!file) return;
    setBusy(true);
    setNotice('');
    try {
      if (kind === 'NCM') {
        const reference = await importNcmDescriptions(file);
        setNcmStatus(reference);
        setNotice(`${reference.count} descrições carregadas para consulta local.`);
      } else {
        const reference = await parseClassTribUpdateFile(file);
        saveClassTribOverride(reference);
        window.location.reload();
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Falha ao ler a referência.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="stack">
    <section className="panel">
      <h2>Referências oficiais</h2>
      <p>Abra a fonte oficial para obter a tabela e importe uma cópia local quando necessário. A demonstração mantém as regras fictícias após importar uma referência.</p>
      <ul>{Object.values(officialFiscalReference).map((item) =>
        <li key={item.title}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a></li>
      )}</ul>
    </section>
    <section className="panel">
      <h2>Importar referência local</h2>
      <div className="grid2">
        <label>Arquivo NCM <input type="file" disabled={busy} accept=".json,.csv,.xls,.xlsx" onChange={(event) => { void importFile('NCM', event.target.files?.[0]); event.target.value = ''; }} /></label>
        <label>Arquivo cClassTrib <input type="file" disabled={busy} accept=".json,.csv,.xls,.xlsx" onChange={(event) => { void importFile('cClassTrib', event.target.files?.[0]); event.target.value = ''; }} /></label>
      </div>
      <p>{ncmStatus ? `NCM: ${ncmStatus.count} descrições locais.` : 'NCM: exemplos fictícios incorporados.'}</p>
      <p>{baseMeta.classtrib.overrideSourceFile ? 'cClassTrib: referência importada localmente.' : 'cClassTrib: classes fictícias incorporadas.'}</p>
      {baseMeta.classtrib.overrideSourceFile && <button type="button" className="secondary" onClick={() => { clearClassTribOverride(); window.location.reload(); }}>Restaurar classes fictícias</button>}
      {notice && <p role="status">{notice}</p>}
    </section>
  </div>;
}
