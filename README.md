# Ovenbird site

Site do [Ovenbird](https://github.com/diegopn/ovenbird), editor LaTeX nativo para GNOME, com downloads e orientações para escrever, compilar e visualizar projetos.

## O que o site oferece

- Downloads para Linux (DEB e RPM), acesso à Snap Store e instalador EXE para Windows x64, com link para a Microsoft Store. Windows ARM64 é exibido como em breve.
- Apresentação da edição em código e visual, compilação e prévia em PDF.
- Orientações para organizar projetos e usar a biblioteca BibTeX local.
- Manuais do usuário em português, inglês e espanhol.
- Acesso às versões, ao aplicativo e aos guias de uso.

[Manual do usuário (versão 0.7.0)](https://diegopn.github.io/ovenbird-site/manual/): instalação, projetos, edição LaTeX e biblioteca BibTeX.

## Idiomas e rotas

- Português (Brasil): https://diegopn.github.io/ovenbird-site/
- English: https://diegopn.github.io/ovenbird-site/en/
- Español: https://diegopn.github.io/ovenbird-site/es/
- Manual em português: https://diegopn.github.io/ovenbird-site/manual/
- Manual em inglês: https://diegopn.github.io/ovenbird-site/en/manual/
- Manual em espanhol: https://diegopn.github.io/ovenbird-site/es/manual/

## Estrutura

- _data/downloads.yml: nomes dos arquivos publicados na release, agrupados por sistema.
- _config.yml: domínio, caminho-base, idiomas e dados confirmados do aplicativo.
- _layouts/default.html: estrutura comum do documento e carregamento dos recursos.
- _includes/: cabeçalho, rodapé, metadados, dados estruturados e Google Analytics compartilhados.
- index.html, en/ e es/: conteúdo localizado, com metadados próprios no front matter.
- manual/, en/manual/ e es/manual/: manuais localizados, publicados nas rotas atuais.
- src/assets/ e manual/screenshots/: imagens do site e capturas usadas pelo manual.
- src/style.css e src/script.js: apresentação e interações compartilhadas.

## GitHub Pages e prévia local

O repositório usa Jekyll e mantém as páginas publicadas em Settings → Pages → Deploy from a branch → main → /(root). O GitHub Pages processa o _config.yml, layouts e includes automaticamente.

Para visualizar localmente, instale o Jekyll e execute jekyll serve. A configuração já define o baseurl necessário para testar as mesmas rotas do GitHub Pages.

Para verificar links internos e âncoras, execute `jekyll build` e depois `python3 tests/check_links.py`.

O seletor de idioma navega entre páginas equivalentes. A preferência de tema claro/escuro é salva no navegador.

Os ícones de Linux, Debian, Fedora e Snapcraft usam os vetores do [Simple Icons](https://simpleicons.org/). As marcas pertencem aos respectivos titulares.
