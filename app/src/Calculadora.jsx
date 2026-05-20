import { useState } from 'react';

const TIPO_PROJETO = [
  { value: 'casa2', label: 'Casa 2 quartos (60 m²)', area: 60, peDireito: 2.75 },
  { value: 'casa3', label: 'Casa 3 quartos (90 m²)', area: 90, peDireito: 2.75 },
  { value: 'kitnet', label: 'Kitnet / Estúdio (35 m²)', area: 35, peDireito: 2.75 },
  { value: 'galpao', label: 'Galpão / Barracão (120 m²)', area: 120, peDireito: 3.50 },
  { value: 'muro', label: 'Muro (por metro linear)', area: null, peDireito: 2.20 },
  { value: 'custom', label: 'Personalizado', area: null, peDireito: 2.75 },
];

const BLOCO_PADRAO = { largura: 0.25, altura: 0.125, comprimento: 0.0625 };

function calcParede(areaM2) {
  const blocoPorM2 = 1 / (BLOCO_PADRAO.largura * BLOCO_PADRAO.altura);
  return Math.ceil(areaM2 * blocoPorM2);
}

export default function Calculadora({ onGerarProjeto }) {
  const [tipo, setTipo] = useState('casa2');
  const [areaCustom, setAreaCustom] = useState('');
  const [peDireitoCustom, setPeDireitoCustom] = useState('2.75');
  const [perimetroCustom, setPerimetroCustom] = useState('');
  const [resultados, setResultados] = useState(null);

  const calcular = () => {
    const projeto = TIPO_PROJETO.find((t) => t.value === tipo);

    let area;
    if (tipo === 'custom') {
      const p = parseFloat(perimetroCustom) || 0;
      const h = parseFloat(peDireitoCustom) || 2.75;
      area = p * h;
    } else if (tipo === 'muro') {
      const metros = parseFloat(areaCustom) || 10;
      const h = parseFloat(peDireitoCustom) || 2.20;
      area = metros * h;
    } else {
      area = projeto.area;
    }

    const peDireito = tipo === 'custom' || tipo === 'muro'
      ? (parseFloat(peDireitoCustom) || BLOCO_PADRAO.altura)
      : projeto.peDireito;

    const areaParede = area || 60;
    const totalBlocos = calcParede(areaParede);
    const comPerda = Math.ceil(totalBlocos * 1.10);

    const cimentoBlocos = Math.ceil(comPerda / 50);
    const cimentoFundacao = Math.ceil(areaParede * 0.35 / 50);
    const areia = Math.ceil(areaParede * 0.06);
    const brita = Math.ceil(areaParede * 0.017);
    const colaPVA = Math.ceil(areaParede / 10);
    const vergalhao8mm = Math.ceil(areaParede / 1.2);
    const vergalhao10mm = Math.ceil(vergalhao8mm * 0.5);
    const cal = Math.ceil(areaParede * 0.06);

    setResultados({
      areaParede,
      peDireito,
      totalBlocos: comPerda,
      totalBlocosSemPerda: totalBlocos,
      perda: Math.ceil(totalBlocos * 0.10),
      cimentoBlocos,
      cimentoFundacao,
      cimentoTotal: cimentoBlocos + cimentoFundacao,
      areia,
      brita,
      colaPVA,
      vergalhao8mm,
      vergalhao10mm,
      cal,
    });
  };

  const gerarProjeto = () => {
    if (!resultados) return;
    onGerarProjeto?.({
      tipo,
      ...resultados,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="card">
      <h2>🧮 Calculadora de Materiais</h2>
      <p className="sub">Calcule a quantidade de blocos, cimento e materiais para sua obra.</p>

      <div className="field">
        <label>Tipo de projeto</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {TIPO_PROJETO.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {(tipo === 'custom') && (
        <div className="field-row">
          <div className="field">
            <label>Perímetro total (m)</label>
            <input type="number" value={perimetroCustom} onChange={(e) => setPerimetroCustom(e.target.value)} placeholder="Ex: 40" />
          </div>
          <div className="field">
            <label>Pé direito (m)</label>
            <input type="number" value={peDireitoCustom} onChange={(e) => setPeDireitoCustom(e.target.value)} placeholder="2.75" step="0.05" />
          </div>
        </div>
      )}

      {tipo === 'muro' && (
        <div className="field-row">
          <div className="field">
            <label>Comprimento do muro (m)</label>
            <input type="number" value={areaCustom} onChange={(e) => setAreaCustom(e.target.value)} placeholder="Ex: 20" />
          </div>
          <div className="field">
            <label>Altura do muro (m)</label>
            <input type="number" value={peDireitoCustom} onChange={(e) => setPeDireitoCustom(e.target.value)} placeholder="2.20" step="0.05" />
          </div>
        </div>
      )}

      <button className="btn btn-primary btn-block" onClick={calcular} style={{ marginTop: 8 }}>
        Calcular Materiais
      </button>

      {resultados && (
        <div style={{ marginTop: 24 }}>
          <h3>Resultado — {resultados.areaParede} m² de parede (pé direito {resultados.peDireito}m)</h3>

          <div className="result-grid">
            <div className="result-item destaque">
              <div className="value">{resultados.totalBlocos.toLocaleString()}</div>
              <div className="label">Blocos (com 10% perda)</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.cimentoTotal}</div>
              <div className="label">Sacos de cimento (50kg)</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.areia} m³</div>
              <div className="label">Areia média</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.brita} m³</div>
              <div className="label">Brita 1</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.colaPVA} galões</div>
              <div className="label">Cola PVA</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.vergalhao8mm} barras</div>
              <div className="label">Vergalhão 8mm</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.vergalhao10mm} barras</div>
              <div className="label">Vergalhão 10mm</div>
            </div>
            <div className="result-item">
              <div className="value">{resultados.cal} sacos</div>
              <div className="label">Cal hidratada</div>
            </div>
          </div>

          <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={gerarProjeto}>
            Gerar Projeto Completo
          </button>
        </div>
      )}
    </section>
  );
}
