import { useState, type FormEvent } from 'react';

export function CnpjPage() {
  const [input, setInput] = useState('');
  const [consulted, setConsulted] = useState<string | null>(null);
  function search(event: FormEvent) {
    event.preventDefault();
    setConsulted(input.trim().toUpperCase());
  }

  return <section className="panel">
    <h2>Consulta de cadastro fictício</h2>
    <p>Use DEMO-001 para ver um cadastro de exemplo. A consulta é local.</p>
    <form onSubmit={search}>
      <label>Identificador de demonstração <input placeholder="DEMO-001" maxLength={20} required value={input} onChange={(event) => setInput(event.target.value)} /></label>
      <button type="submit" className="primary">Consultar</button>
    </form>
    {consulted && <p role="status">{consulted === 'DEMO-001' ? 'Empresa Exemplo · cadastro fictício · situação simulada: ativa.' : 'Identificador ausente na demonstração.'}</p>}
  </section>;
}
