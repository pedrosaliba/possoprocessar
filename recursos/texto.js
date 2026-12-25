/* Recursos das páginas de texto, escritos em Markdown comum:
   [termo](#termo "explicação")                 abre uma janela com a explicação
   [o que buscar](#busca "cidade")              pergunta cidade e estado e faz a busca
   [o que buscar](#busca "estado")              pergunta só o estado
   **O que dizer:** "frase"  (no início)        vira um balão de fala
   Atenção: aviso  (no início)                  vira um box vermelho de atenção
   > **Lei...** (citação longa)                 mostra o começo e um botão para ler tudo */
{
const el = (tag, props, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e; };
const artigo = document.querySelector('.texto');

// No celular, o índice começa fechado
const indice = artigo.querySelector('.indice');
if (indice && matchMedia('(max-width:40rem)').matches) indice.open = false;

// Termos jurídicos
const nome = el('h2', {id: 'janela-nome'}), explica = el('p');
const janela = el('dialog', {className: 'janela'},
  el('button', {className: 'fechar', type: 'button', ariaLabel: 'Fechar', textContent: '×', onclick: () => janela.close()}), nome, explica);
janela.setAttribute('aria-labelledby', 'janela-nome');
janela.addEventListener('click', e => { if (e.target === janela) janela.close(); });
artigo.after(janela);
for (const a of artigo.querySelectorAll('a[href="#termo"]')) {
  const texto = a.title;
  const b = el('button', {type: 'button', className: 'termo', onclick: () => {
    nome.textContent = b.textContent; explica.textContent = texto; janela.showModal();
  }}, ...a.childNodes);
  b.setAttribute('aria-haspopup', 'dialog');
  a.replaceWith(b);
}

// Balão de fala e box de atenção
for (const p of artigo.querySelectorAll('p')) {
  const m = p.closest('blockquote') ? null : p.textContent.match(/^\s*(O que dizer|Atenção)\s*[:!.]\s*/i);
  if (!m) continue;
  // Tira a chamada do começo do parágrafo, mesmo que ela esteja em negrito.
  const nos = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let resta = m[0].length, no;
  while (resta && (no = nos.nextNode())) { const c = Math.min(resta, no.length); no.deleteData(0, c); resta -= c; }
  while (no && !no.length) no = nos.nextNode();
  if (no) no.data = no.data.charAt(0).toUpperCase() + no.data.slice(1);
  p.querySelectorAll('strong,em').forEach(e => { if (!e.textContent) e.remove(); });
  const fala = /^o/i.test(m[1]);
  const box = el('div', {className: 'box ' + (fala ? 'fala' : 'atencao')}, el('p', {className: 'chamada', textContent: fala ? 'O que dizer' : 'Atenção'}));
  box.setAttribute('role', 'note');
  p.replaceWith(box); box.append(p);
}

// Busca por cidade e estado
const ufs = 'Acre,Alagoas,Amapá,Amazonas,Bahia,Ceará,Distrito Federal,Espírito Santo,Goiás,Maranhão,Mato Grosso,Mato Grosso do Sul,Minas Gerais,Pará,Paraíba,Paraná,Pernambuco,Piauí,Rio de Janeiro,Rio Grande do Norte,Rio Grande do Sul,Rondônia,Roraima,Santa Catarina,São Paulo,Sergipe,Tocantins'.split(',');
const buscadores = [['DuckDuckGo', 'https://duckduckgo.com/?q='], ['Google', 'https://www.google.com/search?q=']];
let n = 0;
for (const a of artigo.querySelectorAll('a[href="#busca"]')) {
  const alvo = a.textContent.trim(), id = 'busca' + ++n;
  const cidade = a.title === 'estado' ? null : el('input', {id: id + 'c', name: 'cidade', required: true, autocomplete: 'address-level2'});
  const estado = el('select', {id: id + 'e', name: 'estado', required: true}, el('option', {value: '', textContent: 'Escolha'}), ...ufs.map(u => el('option', {textContent: u})));
  const campo = (rotulo, c) => el('p', {}, el('label', {htmlFor: c.id, textContent: rotulo}), c);
  const form = el('form', {className: 'busca'}, el('p', {className: 'alvo', textContent: 'Procurar: ' + alvo}),
    ...(cidade ? [campo('Qual sua cidade?', cidade)] : []), campo('Qual seu estado?', estado),
    el('p', {className: 'botoes'}, ...buscadores.map(([b], i) => el('button', {value: i, textContent: 'Buscar no ' + b}))),
    el('p', {className: 'nota', textContent: 'Este site não guarda o que você digita. A busca abre em outra aba.'}));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const termos = [alvo, cidade && cidade.value.trim(), estado.value].filter(Boolean).join(' ');
    const base = buscadores[e.submitter ? e.submitter.value : 0][1];
    el('a', {href: base + encodeURIComponent(termos), target: '_blank', rel: 'noopener noreferrer'}).click();
  });
  // Quem preencheu uma vez não precisa digitar de novo na mesma página.
  form.addEventListener('change', e => { for (const c of artigo.querySelectorAll('.busca [name=' + e.target.name + ']')) c.value = e.target.value; });
  const p = a.parentElement;
  if (p.tagName === 'P' && p.textContent.trim() === alvo) p.replaceWith(form); else a.replaceWith(form);
}

// Citações longas da lei
for (const q of artigo.querySelectorAll('blockquote')) {
  if (q.offsetHeight < 520) continue;
  q.classList.add('longa');
  const b = el('button', {type: 'button', className: 'ler', textContent: 'Ler o texto completo', onclick: () => { q.classList.remove('longa'); b.remove(); }});
  q.after(b);
}
}
