import { useState } from 'react';
import Calculadora from './Calculadora';
import ProjetoGerador from './ProjetoGerador';
import Assistente from './Assistente';
import './App.css';

const TABS = [
  { id: 'calculadora', label: 'Calculadora', desc: 'Calcule materiais para sua obra' },
  { id: 'projeto', label: 'Gerador de Projeto', desc: 'Crie um plano completo passo a passo' },
  { id: 'assistente', label: 'Assistente IA', desc: 'Tire dúvidas com a base de conhecimento' },
];

export default function App() {
  const [tab, setTab] = useState('calculadora');
  const [projetoParams, setProjetoParams] = useState(null);

  const irParaProjeto = (params) => {
    setProjetoParams(params);
    setTab('projeto');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-icon">🧱</span>
            <div>
              <h1>Tijolo Ecológico</h1>
              <p>Projeto · Cálculo · Conhecimento</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <strong>{t.label}</strong>
            <small>{t.desc}</small>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {tab === 'calculadora' && <Calculadora onGerarProjeto={irParaProjeto} />}
        {tab === 'projeto' && <ProjetoGerador paramsIniciais={projetoParams} />}
        {tab === 'assistente' && <Assistente />}
      </main>

      <footer className="app-footer">
        <p>
          Base de conhecimento: 340 páginas extraídas de manuais, PDFs e projetos reais
          sobre fabricação e construção com tijolo ecológico modular de solo-cimento (BTEC).
        </p>
      </footer>
    </div>
  );
}
