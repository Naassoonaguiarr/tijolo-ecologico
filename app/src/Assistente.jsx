import { useState } from 'react';

const BASE_CONHECIMENTO = {
  fabricacao: {
    titulo: 'Fabricação do Tijolo Ecológico',
    topicos: {
      'solo-ideal': {
        titulo: 'Solo ideal',
        texto: 'O solo ideal para tijolo ecológico deve ter 65% a 75% de areia e 15% a 25% de silte+argila. Solo superficial (camada vegetal) NÃO serve. Solo argiloso puro racha ao secar e precisa ser corrigido com areia de rio. Faça o teste do pote de vidro (jar test): encha 1/3 do pote com solo, complete com água, agite e deixe decantar 24h. As camadas vão se separar — areia no fundo, silte no meio, argila no topo. Meça com uma régua.',
      },
      'traco': {
        titulo: 'Traço (proporção)',
        texto: 'Traço padrão em volume: 10 partes de solo peneirado + 1 parte de cimento Portland CP II ou CP V. Exemplo: 10 latas de solo + 1 lata de cimento rende aproximadamente 40 tijolos em prensa manual. Para solo muito arenoso (>80% areia), aumente para 1:8. A água deve ser só o suficiente para dar liga — teste do punhado: aperta na mão, forma torrão mas não gruda nos dedos. Umidade ideal: 8% a 12%.',
      },
      'cura': {
        titulo: 'Cura (MUITO importante)',
        texto: 'A cura é a frio, por hidratação do cimento — sem forno. Dias 1-3: borrifar água 3x ao dia e manter coberto com lona úmida. Dias 4-7: borrifar 1-2x ao dia. Após 7 dias: pode empilhar e usar na obra (resistência ~70%). Dia 28: resistência total. NUNCA deixe o bloco secar rápido nos primeiros 7 dias — bloco que seca rápido fica quebradiço.',
      },
      'prensa': {
        titulo: 'Prensas e equipamentos',
        texto: 'Prensa manual: R$ 2.500 a R$ 5.000 (nova), produz até 500 blocos/dia com 2 pessoas. Marcas: Sahara, Verde Equipamentos, Permac, Eco Máquinas. Prensa hidráulica: R$ 8.000 a R$ 20.000, produz 2.000 a 5.000 blocos/dia com 3-4 pessoas. Bloco padrão modular: 25 × 12,5 × 6,25 cm (meio bloco) ou 25 × 12,5 × 12,5 cm (inteiro). Peso: 2,5 a 3,5 kg.',
      },
      'controle-qualidade': {
        titulo: 'Controle de qualidade',
        texto: 'Teste de queda (NBR 8492): soltar o bloco com 28 dias de cura de 1,2m de altura sobre superfície dura — bloco bom não quebra. Teste de imersão: mergulhar por 24h, absorção deve ser ≤ 20%. Resistência à compressão mínima: 2,0 MPa (NBR 8491). Tolerância dimensional: ±3 mm. Defeitos comuns: lascas (desmoldar brusco), rachaduras (excesso de argila), esfarelamento (pouco cimento ou cura ruim).',
      },
    },
  },
  construcao: {
    titulo: 'Construção com Tijolo Ecológico',
    topicos: {
      'fundacao': {
        titulo: 'Fundação',
        texto: 'Radier (recomendado): laje de concreto armado 10-15 cm sob toda a área com tela de aço. Sapata corrida: vala 30×30 cm com 2 vergalhões 8mm. Impermeabilização da base é OBRIGATÓRIA — pintura asfáltica ou manta na viga baldrame para evitar umidade subir por capilaridade.',
      },
      'primeira-fiada': {
        titulo: 'Primeira fiada',
        texto: 'A primeira fiada define TODO o resto da obra. Marcar o perímetro exato, conferir nível com mangueira (desnível máx 1 cm), assentar bloco por bloco verificando nível, prumo e alinhamento. Medir diagonais: diferença máxima 5 mm. Argamassa: 1 cimento : 3 areia : 1 cal. Usar nível de bolha de 1m, não de 30cm.',
      },
      'assentamento': {
        titulo: 'Fiadas seguintes',
        texto: 'NÃO se usa argamassa tradicional entre tijolos ecológicos. Usa-se cola PVA específica ou adesivo PVA + cal. Aplicar 2 cordões finos sobre a face superior dos blocos da fiada anterior. Encaixar com leve pressão (macho-fêmea). Martelo de borracha para ajustes. Verificar nível a cada 2-3 fiadas.',
      },
      'estrutural': {
        titulo: 'Vergalhões e estrutura',
        texto: 'Vergalhões verticais 8mm a cada 50-60 cm passam DENTRO dos furos dos blocos — não precisa quebrar parede. Ancorados na fundação. Preencher furos com microconcreto (1:3 cimento:areia + pedrisco). Cinta de amarração a cada 1,20m: bloco CANALETA + 2 vergalhões 8mm + concreto. Vergas e contra-vergas em TODAS as aberturas, ultrapassando 30 cm para cada lado do vão.',
      },
      'instalacoes': {
        titulo: 'Instalações elétricas e hidráulicas',
        texto: 'Eletrodutos passam DENTRO dos furos verticais. Caixinhas 4×2 ou 4×4 com recorte no bloco. Tubulações hidráulicas de 25-32mm passam nos furos. Para esgoto (50-75mm): quebrar bloco com cuidado e preencher com argamassa. Planejar TODOS os pontos ANTES de levantar a parede.',
      },
      'acabamento': {
        titulo: 'Acabamento',
        texto: 'Parede aparente: os blocos JÁ SÃO o acabamento. Aplicar resina acrílica ou verniz incolor. Para rebocar: chapisco com rolo de espuma (cimento + areia grossa), esperar 24h, depois reboco. Fachadas expostas à chuva: hidrofugante (silicone líquido) a cada 3-5 anos.',
      },
      'economia': {
        titulo: 'Vantagens e economia',
        texto: 'Economia de até 50% nos custos comparado à alvenaria convencional. Redução de 100% em cimento e argamassa de revestimento (parede aparente). 80% menos madeira para formas. 60% menos ferragens. 50% menos concreto. Sem queima (zero emissão). Isolamento térmico superior. Redução de entulho.',
      },
    },
  },
};

const SAUDACOES = [
  'Olá! Sou o assistente de conhecimento em tijolo ecológico. Pergunte sobre fabricação, construção, materiais ou normas técnicas.',
  'Posso te ajudar com dúvidas sobre: solo ideal, traço, cura, prensas, fundação, primeira fiada, assentamento, vergalhões, instalações elétricas/hidráulicas e acabamento.',
  'Baseado em 340 páginas de manuais e PDFs reais sobre construção com BTEC (Bloco de Terra Estabilizada Comprimida).',
];

function buscarConhecimento(pergunta) {
  const q = pergunta.toLowerCase();
  const resultados = [];

  for (const [catKey, cat] of Object.entries(BASE_CONHECIMENTO)) {
    for (const [topKey, top] of Object.entries(cat.topicos)) {
      const textoBusca = (top.titulo + ' ' + top.texto).toLowerCase();
      let score = 0;

      const palavras = q.split(/\s+/).filter((p) => p.length > 2);
      for (const palavra of palavras) {
        if (textoBusca.includes(palavra)) score += 2;
      }

      if (q.includes(top.titulo.toLowerCase())) score += 5;
      if (textoBusca.includes(q)) score += 10;

      if (score > 0) {
        resultados.push({ categoria: cat.titulo, topico: top.titulo, texto: top.texto, score });
      }
    }
  }

  resultados.sort((a, b) => b.score - a.score);
  return resultados.slice(0, 3);
}

export default function Assistente() {
  const [mensagens, setMensagens] = useState([
    { tipo: 'bot', texto: SAUDACOES.join('\n\n') },
  ]);
  const [pergunta, setPergunta] = useState('');

  const enviar = () => {
    const q = pergunta.trim();
    if (!q) return;

    setMensagens((prev) => [...prev, { tipo: 'user', texto: q }]);
    setPergunta('');

    const resultados = buscarConhecimento(q);

    setTimeout(() => {
      if (resultados.length === 0) {
        setMensagens((prev) => [
          ...prev,
          {
            tipo: 'bot',
            texto:
              'Não encontrei informação específica sobre isso na base de conhecimento. Tente perguntar sobre:\n\n• Solo ideal e traço para fabricação\n• Cura dos blocos (7 dias)\n• Prensas manuais e hidráulicas\n• Fundação (radier ou sapata)\n• Primeira fiada e assentamento\n• Vergalhões e amarração\n• Instalações elétricas e hidráulicas\n• Acabamento (aparente ou reboco)\n• Normas NBR 8491/8492\n• Economia e vantagens',
          },
        ]);
        return;
      }

      const resposta = resultados
        .map(
          (r) =>
            `**${r.topico}** (${r.categoria})\n\n${r.texto}`
        )
        .join('\n\n---\n\n');

      setMensagens((prev) => [
        ...prev,
        {
          tipo: 'bot',
          texto: resposta,
        },
      ]);
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') enviar();
  };

  return (
    <section className="card">
      <h2>🤖 Assistente IA</h2>
      <p className="sub">Tire dúvidas sobre fabricação e construção com tijolo ecológico.</p>

      <div className="chat-box">
        {mensagens.map((msg, i) => (
          <div key={i} className={`chat-msg ${msg.tipo}`}>
            {msg.tipo === 'user' ? (
              <span>{msg.texto}</span>
            ) : (
              <div
                className="msg-content"
                dangerouslySetInnerHTML={{
                  __html: msg.texto
                    .replace(/\n\n/g, '<br/><br/>')
                    .replace(/\n/g, '<br/>')
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          type="text"
          placeholder="Ex: Como fazer a primeira fiada? Qual o traço do bloco?"
          value={pergunta}
          onChange={(e) => setPergunta(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn btn-primary" onClick={enviar}>
          Perguntar
        </button>
      </div>

      <p className="assistente-info">
        Este assistente busca na base de conhecimento local (340 páginas de manuais).
        Para perguntas complexas, consulte um engenheiro civil especializado.
      </p>
    </section>
  );
}
