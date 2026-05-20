import { useState, useEffect } from 'react';

const PASSOS_BASE = [
  {
    titulo: 'Fundação (Radier ou Sapata Corrida)',
    detalhes: [
      'Escavar e nivelar o terreno. Remover camada vegetal (mínimo 30 cm).',
      'Radier recomendado: laje de concreto armado 10-15 cm sob toda a área, com tela de aço.',
      'Alternativa: sapata corrida 30×30 cm com 2 vergalhões 8mm corridos.',
      'Impermeabilizar a base com pintura asfáltica ou manta — ESSENCIAL contra umidade.',
      'Tempo: 5 a 7 dias (inclui cura do concreto).',
    ],
  },
  {
    titulo: 'Primeira Fiada (a mais crítica)',
    detalhes: [
      'Marcar o perímetro exato das paredes no radier com linha de nylon.',
      'Conferir nível com mangueira de nível. Desnível máximo: 1 cm.',
      'Argamassa da 1ª fiada: 1 cimento : 3 areia média : 1 cal (consistência de farofa úmida).',
      'Assentar bloco por bloco conferindo: NÍVEL (horizontal), PRUMO (vertical), ESQUADRO (diagonais iguais).',
      'Diferença máxima nas diagonais: 5 mm. A primeira fiada define toda a obra.',
    ],
  },
  {
    titulo: 'Fiadas Seguintes (Encaixe + Cola)',
    detalhes: [
      'NÃO usar argamassa entre fiadas. Usar cola PVA específica para tijolo modular.',
      'Aplicar 2 cordões finos de cola sobre a face superior dos blocos da fiada anterior.',
      'Encaixar o bloco com leve pressão (sistema macho-fêmea). Ajustar com martelo de borracha.',
      'Verificar nível a cada 2-3 fiadas.',
    ],
  },
  {
    titulo: 'Vergalhões e Amarração Estrutural',
    detalhes: [
      'Vergalhões verticais 8mm passam DENTRO dos furos dos blocos a cada 50-60 cm.',
      'Ancorar os vergalhões nas esperas deixadas na fundação.',
      'A cada 1-2 fiadas, preencher os furos com os vergalhões com microconcreto.',
      'Cinta de amarração a cada 1,20m: usar bloco CANALETA + 2 vergalhões 8mm + concreto.',
      'Vergas e contra-vergas em TODAS as aberturas (portas, janelas). Devem avançar 30cm para cada lado.',
    ],
  },
  {
    titulo: 'Instalações Elétricas e Hidráulicas',
    detalhes: [
      'Eletrodutos passam DENTRO dos furos verticais dos blocos — não precisa quebrar parede.',
      'Caixinhas 4×2 ou 4×4 com recorte no bloco. Cabos descem dos furos até as caixas.',
      'Tubulações hidráulicas de 25-32mm passam nos furos (diâmetro 40-50mm).',
      'Para tubos maiores (esgoto 50-75mm): quebrar bloco com cuidado e preencher com argamassa.',
      'Planejar TODOS os pontos de água e luz ANTES de levantar as paredes.',
    ],
  },
  {
    titulo: 'Cobertura / Telhado',
    detalhes: [
      'Fixar a estrutura do telhado na cinta de amarração superior (bloco canaleta + concreto).',
      'Cinta superior: 2 vergalhões 10mm + concreto em toda a extensão das paredes.',
      'Estrutura: madeira ou metálica. Telhas: cerâmica, fibrocimento ou ecológica.',
      'Beiral de pelo menos 60 cm para proteger as paredes de chuva.',
    ],
  },
  {
    titulo: 'Acabamento',
    detalhes: [
      'Parede aparente: os blocos JÁ SÃO o acabamento. Apenas aplicar resina acrílica ou verniz.',
      'Se for rebocar: chapisco com rolo de espuma (cimento + areia grossa), esperar 24h, depois reboco.',
      'Fachadas expostas à chuva: aplicar hidrofugante (silicone líquido) a cada 3-5 anos.',
      'Pintura: massa corrida + tinta sobre reboco, ou verniz incolor sobre parede aparente.',
    ],
  },
];

export default function ProjetoGerador({ paramsIniciais }) {
  const [projeto, setProjeto] = useState(paramsIniciais);

  useEffect(() => {
    if (paramsIniciais) {
      setProjeto(paramsIniciais);
    }
  }, [paramsIniciais]);

  if (!projeto) {
    return (
      <section className="card">
        <h2>📐 Gerador de Projeto</h2>
        <p className="sub">
          Vá até a aba <strong>Calculadora</strong>, calcule os materiais e clique em "Gerar Projeto Completo" para ver o plano de construção passo a passo.
        </p>
        <div style={{ background: 'var(--verde-claro)', padding: 18, borderRadius: 12, marginTop: 14 }}>
          <p style={{ fontSize: 14, color: 'var(--accent)' }}>
            💡 O gerador cria um plano detalhado baseado nos 340 páginas de conhecimento extraídos de manuais reais de construção com tijolo ecológico.
          </p>
        </div>
      </section>
    );
  }

  const tipoLabel = {
    casa2: 'Casa 2 quartos (60 m²)',
    casa3: 'Casa 3 quartos (90 m²)',
    kitnet: 'Kitnet / Estúdio (35 m²)',
    galpao: 'Galpão / Barracão (120 m²)',
    muro: 'Muro',
    custom: 'Projeto personalizado',
  };

  return (
    <section className="card">
      <h2>📐 Projeto de Construção</h2>
      <p className="sub">{tipoLabel[projeto.tipo] || 'Projeto'} — {projeto.areaParede} m² de parede</p>

      <div className="result-grid">
        <div className="result-item destaque">
          <div className="value">{projeto.totalBlocos?.toLocaleString()}</div>
          <div className="label">Blocos (10% perda inclusa)</div>
        </div>
        <div className="result-item">
          <div className="value">{projeto.cimentoTotal}</div>
          <div className="label">Sacos de cimento 50kg</div>
        </div>
        <div className="result-item">
          <div className="value">{projeto.areia} m³</div>
          <div className="label">Areia</div>
        </div>
        <div className="result-item">
          <div className="value">{projeto.vergalhao8mm}</div>
          <div className="label">Vergalhões 8mm</div>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <h3>Passo a Passo da Construção</h3>
        <p className="sub">
          Método construtivo baseado nos manuais e na NBR 10834/10835.
        </p>

        {PASSOS_BASE.map((passo, i) => (
          <div key={i} className="projeto-passo">
            <div className="passo-numero">{i + 1}</div>
            <div className="passo-conteudo">
              <strong>{passo.titulo}</strong>
              <ul style={{ marginTop: 6, paddingLeft: 18 }}>
                {passo.detalhes.map((d, j) => (
                  <li key={j} style={{ fontSize: 13, marginBottom: 3, color: 'var(--muted)' }}>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 20, background: 'var(--verde-claro)', border: 'none' }}>
        <h3>📋 Lista de Verificação Pré-obra</h3>
        <ul style={{ paddingLeft: 18, fontSize: 13 }}>
          <li>Projeto estrutural com engenheiro civil (ART)</li>
          <li>Solo adequado para os blocos (65-75% areia, máximo 25% argila)</li>
          <li>Prensa manual ou hidráulica disponível</li>
          <li>Local coberto para cura dos blocos (7 dias mínimos)</li>
          <li>Equipe treinada no sistema modular (pedreiro comum não executa)</li>
          <li>Ferramentas: nível de 1m, mangueira de nível, martelo de borracha, linha de nylon</li>
        </ul>
      </div>
    </section>
  );
}
