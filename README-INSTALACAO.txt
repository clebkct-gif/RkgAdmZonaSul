RANKING ZONA SUL — PACOTE PWA ADMINISTRATIVO

ARQUIVOS
- index.html: aplicativo administrativo original, com ajustes de PWA e backup.
- manifest.webmanifest: identificação para instalação na tela inicial.
- sw.js: cache dos arquivos do aplicativo para uso offline.
- config.js: endereço do backup oficial no GitHub (precisa ser configurado).
- logo.png / logo-192.png / logo-512.png: ícones provisórios gerados para a instalação.

ANTES DE PUBLICAR
1. Hospede este pacote em um endereço HTTPS. O Service Worker não funciona em file://.
2. Edite config.js e informe o link RAW do dados.json, no formato:
   https://raw.githubusercontent.com/USUARIO/REPOSITORIO/BRANCH/dados.json
3. Faça o primeiro acesso com internet em cada celular para baixar e armazenar os arquivos.
4. No Android, use o menu do navegador e escolha instalar/adicionar à tela inicial.
5. No iPhone, abra pelo Safari, toque em Compartilhar e escolha Adicionar à Tela de Início.
6. Abra o app uma vez online antes de tentar usá-lo offline.

IMPORTANTE SOBRE OS DADOS
- O app continua gravando os dados em localStorage, isolados por navegador/origem.
- Ao migrar do index.html aberto como arquivo local para um endereço HTTPS, o armazenamento antigo NÃO é transferido automaticamente.
- Antes da migração, exporte um backup no app Android antigo e importe-o na nova versão hospedada.
- O botão “Baixar backup oficial do GitHub” baixa o dados.json configurado em config.js e permite importar a base oficial.
- Ao importar, o app salva uma cópia local do estado anterior antes de substituir os dados.
- O backup oficial remoto precisa ser JSON válido com os campos jogadores e historicoJogos.

SEGURANÇA — LEIA ANTES DE PUBLICAR
- O app original contém uma senha administrativa escrita no próprio JavaScript. Qualquer pessoa que consiga baixar o código pode encontrá-la; considere essa senha comprometida e troque-a nos dispositivos atuais.
- Uma senha dentro do HTML/JavaScript NÃO é autenticação segura. Ela só pode servir como barreira casual para ações locais.
- GitHub Pages público não protege o código administrativo. Não publique este pacote em um endereço aberto se a exigência for impedir terceiros de abrir o painel.
- Para restringir de verdade o acesso aos dois administradores, publique o pacote atrás de uma camada de controle de acesso no provedor (por exemplo, Cloudflare Access com lista dos dois e-mails). O código-fonte pode continuar sem segredos; não coloque token do GitHub no JavaScript.
- O pacote desta etapa ainda NÃO configura essa autenticação externa. Não o considere pronto para publicação pública até decidir e configurar essa camada.

OFFLINE
- A primeira visita exige internet para baixar a aplicação e instalar o cache.
- Depois que o Service Worker instalar corretamente, a interface e os arquivos locais do app ficam disponíveis offline.
- O download do backup oficial do GitHub exige internet. O registro de partidas e a exportação local continuam disponíveis offline.
- Fontes do Google podem não carregar offline; o app usa fontes de sistema como alternativa.

OBSERVAÇÕES
- O pacote usa ícones provisórios. Se houver um logo oficial, substitua logo.png, logo-192.png e logo-512.png.
- Se alterar os arquivos do app e o navegador continuar exibindo uma versão antiga, incremente CACHE_VERSION no topo de sw.js (por exemplo, ranking-zs-v2).
