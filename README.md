# Construtor de fluxos

Aplicação web para montar fluxos de chatbot de WhatsApp (Dinamize · Atendo). A equipe abre a lista de fluxos e entra em cada um no editor visual: arrasta blocos, liga as saídas, testa a conversa no simulador e publica.

Roda em hospedagem comum com PHP (como a Hostinger). Não precisa de banco de dados, build ou Node: os fluxos ficam em arquivos JSON no próprio servidor.

## Estrutura

```
index.html              Tela inicial: acesso e "Meus fluxos"
editor.html             Editor de um fluxo (editor.html?id=...)
assets/css/app.css      Estilo da tela inicial
assets/css/editor.css   Estilo do editor
assets/js/api.js        Cliente da API
assets/js/fluxos.js     Lista de fluxos
assets/js/editor-app.js Abre, salva e publica o fluxo no servidor
assets/js/editor.js     Editor visual e simulador
api/index.php           API (rotas descritas no topo do arquivo)
api/lib.php             Arquivos e validação
data/                   Fluxos salvos no servidor (fora do Git, bloqueado ao navegador)
```

## Publicar na Hostinger

Requisitos: PHP 7.4 ou mais novo (o padrão da Hostinger já atende).

**Pelo Git (recomendado):**
1. No hPanel, abra **Sites → Gerenciar → Avançado → Git**.
2. Repositório `https://github.com/DinaGits/construtordefluxos`, branch `main`, diretório vazio (instala em `public_html`). Como o repositório é privado, adicione a chave SSH que o hPanel mostra em **GitHub → Settings → Deploy keys** e use o endereço SSH `git@github.com:DinaGits/construtordefluxos.git`.
3. Clique em **Implantar**. Para atualizar a cada push, ative a implantação automática e cadastre o webhook que o hPanel mostra no GitHub.

**Pelo Gerenciador de arquivos:** envie todo o conteúdo do repositório para `public_html`, incluindo os arquivos `.htaccess` (da raiz, de `api/` e de `data/`).

**Primeiro acesso:** abra o domínio. Não há senha: a lista de fluxos aparece direto. Use HTTPS (no hPanel, **Segurança → SSL**).

## Fora do Google

O construtor não aparece em buscadores. As páginas têm `<meta name="robots" content="noindex">`, e o `.htaccess` e a API enviam o cabeçalho `X-Robots-Tag: noindex`. Não há `robots.txt` bloqueando o site de propósito: o Google precisa conseguir abrir a página para ler o aviso de não indexar.

Isso só tira o endereço das buscas. Quem souber ou receber o endereço consegue abrir e editar.

## Onde ficam os dados

- `data/flows/<id>.json`: um arquivo por fluxo, com o rascunho e a última versão publicada.

A pasta `data/` é bloqueada ao navegador pelo `data/.htaccess` e não vai para o Git, então a implantação não apaga nada. Para fazer backup, baixe essa pasta pelo Gerenciador de arquivos.

O editor salva sozinho a cada alteração. Se a conexão cair, guarda uma cópia no navegador e envia quando voltar.

## Versão publicada

Ao clicar em **Publicar**, o fluxo atual vira a versão publicada. Quem for executar o fluxo lê essa versão em `api/index.php?r=published&id=<id>`.

## Rodar no computador

```bash
php -S localhost:8000
```

Abra http://localhost:8000. (O servidor embutido do PHP ignora os `.htaccess`; na Hostinger eles valem.)

## Limites atuais

- Acesso aberto: quem tiver o endereço pode ver, editar e excluir fluxos. Não há registro de quem alterou.
- Se duas pessoas editarem o mesmo fluxo ao mesmo tempo, vale o último salvamento.
- Ainda não há histórico de versões: só o rascunho e a última publicada.
