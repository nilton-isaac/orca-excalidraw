# Excalidraw para Orca — protótipo local

Editor visual de arquivos `.excalidraw` no Orca, baseado no componente oficial [Excalidraw](https://github.com/excalidraw/excalidraw). O editor não precisa de um servidor para abrir desenhos locais e inclui fontes locais. Não oferece colaboração em tempo real nesta integração.

Crie um arquivo pelo menu `+` do editor com **Novo quadro Excalidraw** ou abra um arquivo `.excalidraw`. As alterações são enviadas ao buffer do Orca; use o fluxo de salvamento do Orca. O nome das imagens e os dados incorporados são preservados no formato padrão. Abrir um arquivo não deve regravá-lo. Arquivos inválidos são rejeitados sem escrita.

**Protótipo:** teste antes de usar com trabalhos importantes. Alterações simultâneas externas não são combinadas automaticamente: resolva eventuais conflitos pelo Orca e evite editar o mesmo quadro em duas sessões ao mesmo tempo. Imagens, operações com arquivos grandes, exportação e recuperação de conflitos ainda precisam de testes completos no Orca.

## Instalação pelo repositório

No Orca, instale `nilton-isaac/orca-excalidraw` pela área de plugins ou pelo CLI do Orca com `orca plugin install nilton-isaac/orca-excalidraw`. O Orca pedirá aprovação para o editor isolado. Em Linux, use o executável do Orca IDE correspondente à instalação; `orca` fora de um terminal do Orca pode ser o leitor de tela do sistema.

## Desenvolvimento

Requer Node.js 22+ e Orca 1.4.248+. Execute `npm ci`, `npm test`, `npm run build`. O diretório `dist` é gerado, contém o editor e fontes locais, e é necessário para carregar o plugin sem servidor. `node_modules` não deve integrar o pacote do Orca.

O pacote usa Excalidraw com licença MIT, reproduzida em `EXCALIDRAW-LICENSE.txt`. Licenças de dependências npm e metadados das fontes estão em `THIRD_PARTY_NOTICES.md` e `FONT_NOTICES.md`. O código da integração não possui licença própria declarada neste repositório. Overrides corrigem avisos de dependências transitivas; a compatibilidade desses overrides deve ser verificada a cada atualização.
