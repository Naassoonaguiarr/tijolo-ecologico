const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

const BASE_DIR = __dirname;
const PASTAS = ['fabricando-ecologico', 'construindo-ecologico'];

async function extrairPDF(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return {
    paginas: data.numpages,
    texto: data.text,
    info: data.info,
  };
}

async function processarPasta(nomePasta) {
  const pasta = path.join(BASE_DIR, nomePasta);
  const saida = path.join(BASE_DIR, 'conhecimento-extraido', nomePasta);

  if (!fs.existsSync(saida)) {
    fs.mkdirSync(saida, { recursive: true });
  }

  const arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.pdf'));

  for (const arquivo of arquivos) {
    const caminhoPDF = path.join(pasta, arquivo);
    const nomeBase = path.basename(arquivo, '.pdf').replace(/[^a-zA-Z0-9\-_]/g, '-');

    console.log(`  Extraindo: ${arquivo}...`);
    try {
      const resultado = await extrairPDF(caminhoPDF);

      fs.writeFileSync(
        path.join(saida, `${nomeBase}.txt`),
        resultado.texto,
        'utf-8'
      );

      fs.writeFileSync(
        path.join(saida, `${nomeBase}.json`),
        JSON.stringify({
          arquivo: arquivo,
          paginas: resultado.paginas,
          titulo: resultado.info?.Title || arquivo,
          autor: resultado.info?.Author || 'desconhecido',
          categoria: nomePasta,
        }, null, 2),
        'utf-8'
      );

      console.log(`    ${resultado.paginas} paginas extraidas ✓`);
    } catch (err) {
      console.error(`    ERRO em ${arquivo}: ${err.message}`);
    }
  }
}

async function main() {
  console.log('Extraindo conhecimento dos PDFs...\n');

  for (const pasta of PASTAS) {
    console.log(`Pasta: ${pasta}`);
    await processarPasta(pasta);
    console.log('');
  }

  // Gerar consolidado
  console.log('Gerando consolidado...');
  let consolidado = `# Base de Conhecimento — Tijolo Ecologico\n\n`;
  consolidado += `Gerado em: ${new Date().toISOString().split('T')[0]}\n\n---\n\n`;

  for (const pasta of PASTAS) {
    const pastaSaida = path.join(BASE_DIR, 'conhecimento-extraido', pasta);
    if (!fs.existsSync(pastaSaida)) continue;

    const txts = fs.readdirSync(pastaSaida).filter(f => f.endsWith('.txt'));
    const nomeSecao = pasta === 'fabricando-ecologico' ? 'FABRICANDO O TIJOLO' : 'CONSTRUINDO COM O TIJOLO';
    consolidado += `\n# ${nomeSecao}\n\n`;

    for (const txt of txts) {
      const conteudo = fs.readFileSync(path.join(pastaSaida, txt), 'utf-8');
      const nome = txt.replace('.txt', '').replace(/-/g, ' ');
      consolidado += `\n## ${nome}\n\n`;
      consolidado += conteudo + '\n\n---\n';
    }
  }

  fs.writeFileSync(
    path.join(BASE_DIR, 'conhecimento-extraido', '00-consolidado.md'),
    consolidado,
    'utf-8'
  );

  console.log('\n✓ Extracao concluida!');
  console.log(`  Saida: ${path.join(BASE_DIR, 'conhecimento-extraido')}`);
}

main().catch(err => {
  console.error('Erro geral:', err);
  process.exit(1);
});
