# Sol Fiscal

Demonstração independente de análise de lotes, revisão humana e exportação. Desenvolvido por Matheus Sena. Os códigos, associações e regras embarcadas são fictícios. Use o aplicativo com exemplos de laboratório, sem validade fiscal.

## Experimentar

Use Node.js 22. Abra [lote-ficticio.csv](examples/lote-ficticio.csv) na tela **cClassTrib** para praticar a importação. O exemplo inclui linhas com uma opção, com alternativas e sem regra. Confira a revisão antes de exportar.

```sh
npm ci --ignore-scripts
npm run dev
```

Abra o endereço local apresentado pelo Vite. O app importa PDF com texto, Excel, CSV e TXT. A edição mantém busca local de NCM, consulta CEST fictícia, consulta de cadastro fictício pelo identificador `DEMO-001`, revisão, histórico e exportação em XLSX, CSV e PDF. O armazenamento da demonstração é separado das edições anteriores.

## Referências fiscais

A tela **Atualizações** aponta para o Classif da Receita Federal e para o Portal da NF-e. A edição embarca somente exemplos fictícios. É possível importar arquivos localmente para consultar descrições NCM e classes. Uma referência importada não cria regras automáticas, nem comprova a validade de qualquer enquadramento.

## Testar

```sh
npm run test:core
npm run build
npm audit
```

A compilação desktop requer Rust, Cargo e os pré-requisitos do Tauri. Para Linux, instale GTK 3, WebKitGTK 4.1 e as dependências nativas documentadas pelo Tauri.

```sh
npm run desktop:compile
cargo test --manifest-path src-tauri/Cargo.toml --locked --release --lib
```

A validação cobre o build web, o fluxo principal em navegador Chromium e o build desktop em Linux x86-64. Instaladores, Windows, macOS e dispositivos móveis ficam fora desta homologação. Não há atualizador automático ou consulta de CNPJ real. [Pré-requisitos do Tauri](https://v2.tauri.app/start/prerequisites/)

## Procedência e licenças

O código autoral desta edição pertence a Matheus Sena. A disponibilização do código para consulta não adiciona uma licença de reutilização. Dependências seguem suas próprias licenças. Veja [referências das bases e componentes de terceiros](docs/PROCEDENCIA-E-DEPENDENCIAS.md).
