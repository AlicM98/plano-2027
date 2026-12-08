# Plano 2027 — app de metas

Quadro pessoal de metas no estilo kanban, instalável no celular (PWA).

- Os dados ficam **só no aparelho** (armazenamento do navegador). Nada é enviado para a internet.
- Este repositório não contém nenhum conteúdo pessoal: o plano é importado de um arquivo `.json` guardado fora daqui.
- Use **Baixar backup** (menu ☰) toda semana e guarde o arquivo no Drive.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro (telas, estilos e lógica) |
| `manifest.json` | Nome, ícone e cores para instalar na tela inicial |
| `sw.js` | Guarda os arquivos para abrir rápido e funcionar offline |
| `icons/` | Ícones do app |

## Publicar uma versão nova

Ao alterar `index.html`, mude o número em `const CACHE = "plano2027-v1"` no `sw.js` (ex.: `v2`) para os aparelhos baixarem a versão nova.
