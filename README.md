# Site do Posso Processar?

Cada arquivo `.md` da pasta `textos` vira uma página do site e entra sozinho na página inicial.

## Publicar um texto

1. Abra a pasta [textos](textos) no GitHub.
2. Clique em **Add file**, depois em **Upload files**, e arraste o arquivo `.md`.
3. Clique em **Commit changes**. O texto costuma aparecer em poucos minutos (o GitHub avisa que pode levar até 10).

Para corrigir, abra o arquivo, clique no lápis, edite e salve. Para tirar do ar, apague o arquivo.

## O arquivo

Comece pelo título, com `# `, e escreva o texto. Isso já basta. O nome do arquivo vira o endereço: `mudanca-de-nome.md` fica em `/textos/mudanca-de-nome/`. Prefira nomes sem espaço nem acento e não os mude depois de divulgar o link.

Se quiser etiqueta de tema, data e link do vídeo, ponha este cabeçalho antes do título (cada linha é opcional):

```
---
tema: Cível
data: 25/12/2026
atualizado: 25/12/2026
tags: [mudar de nome, cartório]
video: https://www.youtube.com/watch?v=CODIGO
resumo: Frase que aparece na página inicial.
---
```

As `tags` são os assuntos do texto: aparecem no fim da página e nos dados lidos por buscadores e agentes de IA. Sem `resumo`, o site usa o primeiro parágrafo. Se o resumo tiver dois-pontos, ponha a frase entre aspas. Os temas aceitos estão em `_data/temas.yml`. Termos jurídicos com janela de explicação, buscas por cidade e citações da lei usam Markdown comum. Textos com quatro ou mais subtítulos (`## `) ganham um índice no começo. Parágrafos que começam com "O que dizer:" ou "Atenção:" viram boxes ilustrados, com emojis do Noto Emoji (Google, licença Apache 2.0). Há um exemplo de tudo em `modelo-de-texto.md`.

Tudo o que entra na pasta `textos` é publicado. Guarde os rascunhos em outro lugar. Este repositório é público: qualquer pessoa pode ler os arquivos e as versões antigas.
