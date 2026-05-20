# Tijolo Ecológico (BTEC — Bloco de Terra Estabilizada Comprimida)

Material de estudo + app web com calculadora, gerador de projeto e assistente IA.

---

## 🖥️ App Web (React + Vite)

São 3 ferramentas integradas num app local:

| Aba | Função |
|---|---|
| **Calculadora** | Escolha o tipo de obra (casa, galpão, muro) e obtenha: quantidade de blocos, sacos de cimento, areia, brita, cola PVA, vergalhões |
| **Gerador de Projeto** | Plano completo em 7 etapas: fundação → primeira fiada → fiadas seguintes → vergalhões → instalações → telhado → acabamento |
| **Assistente IA** | Chat que busca na base de 340 páginas de conhecimento. Pergunte sobre traço, cura, prensa, primeira fiada, NBRs |

### Como rodar

```bash
cd app
npm install
npm run dev
```

Abra `http://localhost:5173` no navegador.

### Como buildar (produção)

```bash
cd app
npm run build   # sai em app/dist/
npx serve dist   # ou qualquer servidor estático
```

---

## Estrutura do projeto

```
tijolo-ecologico/
├── app/                              (🖥️ React + Vite)
│   ├── src/
│   │   ├── Calculadora.jsx           (calcula materiais)
│   │   ├── ProjetoGerador.jsx        (plano passo a passo)
│   │   ├── Assistente.jsx            (chat com base de conhecimento)
│   │   ├── App.jsx                   (orquestrador das 3 abas)
│   │   └── App.css                   (design system terracota)
│   └── public/conhecimento/          (consolidado acessível ao app)
│
├── conhecimento-extraido/            (📚 340 pág extraídas dos 9 PDFs)
│   ├── 00-consolidado.md             (157 KB — base unificada)
│   ├── fabricando-ecologico/         (74 pág: prensa, fabricação)
│   └── construindo-ecologico/        (266 pág: manuais, projetos)
│
├── fabricando-ecologico/             (📖 3 PDFs: prensa, máquina)
├── construindo-ecologico/            (📖 6 PDFs: manuais, ebook)
├── fabricacao.md                     (guia escrito: solo, traço, cura)
├── construcao.md                     (guia escrito: fundação ao acabamento)
├── normas-tecnicas.md                (NBRs 8491/8492, testes)
├── projetos-referencia.md            (casas exemplo, quantitativos)
└── extrair-pdfs.js                   (script Node.js que extraiu os PDFs)
```

---

## O que é o tijolo ecológico?

Bloco de terra comprimida e estabilizada com cimento (BTC ou BTEC). Não vai ao forno — a cura é a frio por hidratação do cimento, o que elimina a queima de madeira ou gás e reduz drasticamente a emissão de CO2.

### Vantagens principais

- **Sem queima** — economia de energia e zero emissão na fabricação
- **Modular** — encaixe macho-fêmea, dispensa argamassa entre fiadas (usa cola PVA)
- **Furos verticais** — passagem de vergalhão, eletrodutos e hidráulica dentro do bloco
- **Acabamento aparente** — dispensa reboco e pintura se bem executado
- **Isolamento térmico** — parede mais fresca que alvenaria convencional
- **Redução de entulho** — blocos encaixam perfeitamente, quase sem quebra

### Desvantagens

- Exige mão de obra treinada (não é pedreiro comum que executa)
- O solo precisa ter composição adequada (não é qualquer terra)
- Maior tempo de planejamento (modulação exata das paredes)
- Custo inicial da prensa (manual ~R$ 2-5 mil, hidráulica ~R$ 8-20 mil)
- Sempre contratar engenheiro com experiência nesse sistema

---

## Vídeos recomendados

- Pesquisar no YouTube: "fabricação tijolo ecológico prensa manual"
- Canal **Leroy Merlin Brasil**: playlist construção sustentável
- Canal **Epicentro**: casa ecológica passo a passo
- Buscar por: "BTEC Brasil", "bloco terra comprimida", "tijolo modular solo-cimento"
