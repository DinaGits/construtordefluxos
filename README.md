# Construtor de fluxos

Aplicação web para montar fluxos de chatbot de WhatsApp (Dinamize · Atendo). A equipe entra com uma senha, vê a lista de fluxos e abre cada um no editor visual: arrasta blocos, liga as saídas, testa a conversa no simulador e publica.

Roda em hospedagem comum com PHP (como a Hostinger). Não precisa de banco de dados, build ou Node: os fluxos ficam em arquivos JSON no próprio servidor.

## Estrutura

```
index.html              Tela inicial: acesso e "Meus fluxos"
editor.html             Editor de um fluxo (editor.html?id=...)
assets/css/app.css      Estilo da tela inicial
assets/css/editor.css   Estilo do editor
assets/js/api.js        Cliente da API
assets/js/fluxos.js     Lista de fluxos, acesso e senha
assets/js/editor-app.js Abre, salva e publica o fluxo no servidor
assets/js/editor.js     Editor visual e simulador
api/index.php           API (rotas descritas no topo do arquivo)
api/lib.php             Arquivos, sessão e validação
data/                   Fluxos e senha salvos no servidor (fora do Git, bloqueado ao navegador)
```

## Publicar na Hostinger

Requisitos: PHP 7.4 ou mais novo (o padrão da Hostinger já atende).

**Pelo Git (recomendado):**
1. No hPanel, abra **Sites → Gerenciar → Avançado → Git**.
2. Repositório `https://github.com/DinaGits/construtordefluxos`, branch `main`, diretório vazio (instala em `public_html`). Como o repositório é privado, adicione a chave SSH que o hPanel mostra em **GitHub → Settings → Deploy keys** e use o endereço SSH `git@github.com:DinaGits/construtordefluxos.git`.
3. Clique em **Implantar**. Para atualizar a cada push, ative a implantação automática e cadastre o webhook que o hPanel mostra no GitHub.

**Pelo Gerenciador de arquivos:** envie todo o conteúdo do repositório para `public_html`, incluindo os arquivos `.htaccess` (da raiz, de `api/` e de `data/`).

**Primeiro acesso:** abra o domínio. A tela pede para criar a senha de acesso; ela vale para toda a equipe e pode ser trocada no menu **⋯ → Trocar senha de acesso**. Use HTTPS (no hPanel, **Segurança → SSL**).

## Onde ficam os dados

- `data/flows/<id>.json`: um arquivo por fluxo, com o rascunho e a última versão publicada.
- `data/auth.json`: a senha de acesso (só o hash).

A pasta `data/` é bloqueada ao navegador pelo `data/.htaccess` e não vai para o Git, então a implantação não apaga nada. Para fazer backup, baixe essa pasta pelo Gerenciador de arquivos. Esqueceu a senha? Apague `data/auth.json` e crie outra no próximo acesso.

O editor salva sozinho a cada alteração. Se a conexão cair, guarda uma cópia no navegador e envia quando voltar.

## Versão publicada

Ao clicar em **Publicar**, o fluxo atual vira a versão publicada. Quem for executar o fluxo lê essa versão em `api/index.php?r=published&id=<id>` (requer estar logado; para uma integração externa, será preciso adicionar uma chave de acesso).

## Rodar no computador

```bash
php -S localhost:8000
```

Abra http://localhost:8000. (O servidor embutido do PHP ignora os `.htaccess`; na Hostinger eles valem.)

## Limites atuais

- Uma senha para todos; não há usuários separados nem registro de quem alterou.
- Se duas pessoas editarem o mesmo fluxo ao mesmo tempo, vale o último salvamento.
- Ainda não há histórico de versões: só o rascunho e a última publicada.
