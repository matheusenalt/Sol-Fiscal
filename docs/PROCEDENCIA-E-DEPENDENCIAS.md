# Procedência e dependências

## Dados e referências

Os arquivos `src/data/fiscal-catalog.json`, `ncm-bootstrap.json`, `cest-data.json`, `classtrib.json` e `core-rules.json` foram preparados para este laboratório. Os exemplos usam códigos fictícios, textos novos e regras explícitas de demonstração. Um código sem regra permanece em revisão.

- **NCM.** A Receita Federal indica o download no Classif, inclusive em JSON. A fonte foi verificada para apontar o usuário ao download oficial. Como não foi localizada uma licença de redistribuição aplicável ao arquivo específico, o pacote não inclui a tabela. [Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/classificacao-fiscal-de-mercadorias/download-ncm-nomenclatura-comum-do-mercosul)
- **cClassTrib.** A referência é o catálogo de tabelas no Portal da NF-e. O aplicativo aceita uma tabela escolhida localmente pelo operador. O pacote inclui somente classes fictícias. [Portal Nacional da NF-e](https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?AspxAutoDetectCookieSupport=1&tipoConteudo=%2FNJarYc9nus%3D)
- **CEST.** O pacote inclui duas associações fictícias. Não redistribui uma compilação oficial dos anexos.
- **CNPJ.** O identificador `DEMO-001` abre um cadastro fictício interno, sem chamadas a fornecedores externos.

O navegador e o desktop podem funcionar em modo local. Os links oficiais abrem a fonte para consulta e download deliberado pelo operador. Os arquivos importados ficam no armazenamento da demonstração e não acompanham o código.

## Dependências

O navegador usa React e Vite (MIT), PDF.js e SheetJS CE (Apache 2.0) e jsPDF (MIT). O desktop usa Tauri (MIT ou Apache 2.0), rusqlite (MIT) e SQLite (domínio público no código distribuído pelo projeto). Os lockfiles fixam versões usadas no build. A árvore inclui um ícone original do laboratório. As fontes da interface são as disponíveis no sistema.

### Componentes com correção verificada

- Vite 7.3.8 substitui a dependência de desenvolvimento sinalizada na primeira auditoria npm desta etapa.
- rusqlite 0.41.0 usa `libsqlite3-sys` 0.39.1 com SQLite atualizado. [RustSec](https://rustsec.org/advisories/RUSTSEC-2026-0459.html)
- O desktop GTK 3 usa `glib` 0.18.5. A árvore inclui uma cópia licenciada com o backport de duas linhas do mantenedor para `VariantStrIter`, aplicada via `[patch.crates-io]`. Alguns scanners continuam indicando o número da versão original. O manifesto mantém esse número para deixar a origem rastreável. [Licença glib](../src-tauri/vendor/glib-0.18.5/LICENSE), [correção upstream](https://github.com/gtk-rs/gtk-rs-core/pull/1343)
- SheetJS CE 0.20.3 vem do canal oficial do próprio projeto. Versões anteriores a 0.19.3 e 0.20.2, respectivamente, são as faixas afetadas pelos dois avisos antigos. O npm não oferece as versões corrigidas pelo registro legado. O OSV ainda pode atribuir os avisos à distribuição oficial por seu nome npm. [Instalação oficial](https://docs.sheetjs.com/docs/getting-started/installation/nodejs/), [GHSA-4r6h-8v6p-xvw6](https://github.com/advisories/GHSA-4r6h-8v6p-xvw6), [GHSA-5pgg-2g8v-p4x9](https://github.com/advisories/GHSA-5pgg-2g8v-p4x9)

A revisão também registrou avisos de manutenção de `chrono` e `proc-macro-error`, componentes transitivos. Os avisos foram mantidos no relatório de auditoria. [chrono](https://rustsec.org/advisories/RUSTSEC-2026-0543.html), [proc-macro-error](https://rustsec.org/advisories/RUSTSEC-2024-0370.html)
