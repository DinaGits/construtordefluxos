{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- ícones ---------- */
const P={
 play:'<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z" fill="currentColor" stroke="none"/>',
 msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 img:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
 btns:'<rect width="18" height="7" x="3" y="3" rx="2"/><rect width="18" height="7" x="3" y="14" rx="2"/>',
 tpl:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8M8 17h5"/>',
 typing:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
 ask:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
 key:'<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
 phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
 cond:'<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
 goto:'<path d="m15 17 5-5-5-5"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',
 wait:'<path d="M5 22h14M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
 loop:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 human:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
 end:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
 tag:'<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>',
 ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
 list:'<path d="M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13"/>',
 bolt:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
 star:'<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 0 1.6-1.16z"/>',
 var:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
 user:'<path d="M11.5 15H7a4 4 0 0 0-4 4v2"/><path d="M21.38 16.63a1 1 0 0 0-3-3l-4.02 4.01a2 2 0 0 0-.5.85l-.84 2.87a.5.5 0 0 0 .62.62l2.87-.84a2 2 0 0 0 .85-.5z"/><circle cx="10" cy="7" r="4"/>',
 search:'<circle cx="10" cy="7" r="4"/><path d="M10.3 15H7a4 4 0 0 0-4 4v2"/><circle cx="17" cy="17" r="3"/><path d="m21 21-1.9-1.9"/>',
 bsearch:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M8 7h2M8 11h2M8 15h1M4 21h7"/><circle cx="17" cy="16" r="3"/><path d="m21 20-1.9-1.9"/>',
 bplus:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6"/><path d="M8 7h2M8 11h2M8 15h1M4 21h9"/><path d="M18 14v6M15 17h6"/>',
 building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
 plug:'<path d="M12 22v-5M9 8V2M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
 api:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
 ai:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
 split:'<path d="M16 3h5v5M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.17-2.87L3 3M15 9l6-6"/>',
 mkt:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
 note:'<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'
};
const svg=(n,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`;
const ic=(n,c)=>`<span class="ico" style="background:${c}1c;color:${c}">${svg(n)}</span>`;

/* ---------- catálogo: 29 blocos da Atendo + 3 propostas ---------- */
const GROUPS=[
 ['falar','Falar com o cliente','#EA5556','msg','Mensagens, botões, listas, arquivos e modelos que o cliente recebe.'],
 ['ouvir','Perguntar e ouvir','#2f7d8c','wait','Fazer uma pergunta e esperar o cliente responder.'],
 ['decidir','Decidir o caminho','#c27d1a','cond','Seguir por caminhos diferentes conforme horário, resposta ou dados.'],
 ['passar','Passar ou finalizar','#3E3E3D','human','Entregar para uma pessoa, ir para outro fluxo ou encerrar.'],
 ['atend','Organizar o atendimento','#b2577a','ticket','Tags, chamados e automações da equipe.'],
 ['cad','Cadastro de clientes','#3d8a5f','user','Buscar, criar e atualizar contatos e empresas.'],
 ['integ','Integrações','#56657d','plug','Conectar com lojas, sistemas e outras ferramentas.'],
 ['ia','Inteligência artificial','#6b6b69','ai','Atendente com IA que conversa sozinho com o cliente.'],
 ['prop','Outros recursos','#8a7f72','star','Pausas, notas e recursos extras.']];
const GC=Object.fromEntries(GROUPS.map(g=>[g[0],g[2]]));
const ITEMS=[
 {k:'send_text_message',g:'falar',n:'Mandar mensagem',a:'Enviar mensagem',i:'msg',d:'Texto para o cliente, que pode incluir dados como o nome dele.',w:'texto enviar mensagem oi boas-vindas aviso',o:'Texto do corpo (até 1.024 caracteres) com variáveis'},
 {k:'send_media_message',g:'falar',n:'Mandar imagem ou arquivo',a:'Enviar mídia',i:'img',d:'Foto, vídeo, PDF ou figurinha, com legenda.',w:'mídia imagem foto vídeo documento pdf arquivo figurinha sticker',o:'Tipo (imagem, vídeo, documento, figurinha), link ou envio de arquivo, legenda (1.024) e nome do arquivo (240). Figurinha com 512 × 512 px'},
 {k:'send_interactive_message',g:'falar',n:'Mandar botões ou lista',a:'Enviar mensagem interativa',i:'btns',d:'O cliente toca numa opção. Cada botão ou item da lista vira um caminho.',w:'menu botões lista opções escolha interativa link cta url',o:'Botão: cabeçalho (nenhum, texto, imagem, vídeo, documento), corpo, botões (título, identificador, palavras-chave), rodapé. Link: texto e URL. Lista: texto do botão, seções e opções (título até 24, descrição, identificador, palavras-chave)'},
 {k:'send_template',g:'falar',n:'Mandar modelo aprovado',a:'Enviar template',i:'tpl',d:'Mensagem aprovada pela Meta. É a única forma de escrever depois de 24 h sem resposta.',w:'template hsm modelo aprovado meta reabrir 24h carrossel',o:'Template aprovado e valores das variáveis, inclusive dos cartões de carrossel'},
 {k:'send_typing',g:'falar',n:'Mostrar “digitando…”',a:'Simular digitação',i:'typing',d:'Mostra que o bot está escrevendo antes da próxima mensagem.',w:'digitando simular digitação typing',o:'Sem configuração'},
 {k:'read_input',g:'ouvir',n:'Receber resposta e guardar',a:'Entrada do usuário',i:'ask',d:'Faz uma pergunta e guarda a resposta do cliente para usar depois.',w:'pergunta resposta entrada usuário input coletar dado variável email número cpf',o:'Tipo de entrada (texto, número, decimal, e-mail, expressão regular), nome do dado guardado, tempo limite (1 a 300 s)'},
 {k:'wait_for_reply',g:'ouvir',n:'Esperar palavra-chave',a:'Aguardar usuário',i:'key',d:'Pausa até o cliente escrever. Cada grupo de palavras-chave abre um caminho.',w:'aguardar usuário palavra chave atendente esperar resposta rota',o:'Rotas, cada uma com suas palavras-chave'},
 {k:'request_contact_info',g:'ouvir',n:'Pedir o telefone',a:'Solicitar número de telefone',i:'phone',d:'Só WhatsApp. Pede para o cliente compartilhar o número.',w:'telefone número celular compartilhar contato whatsapp solicitar',o:'Mensagem (1.024). Outra resposta fica em {{contact_info_reply}}'},
 {k:'condition',g:'decidir',n:'Se… (condição)',a:'Condição',i:'cond',d:'Compara informações e escolhe o caminho. Inclui horário comercial e linha do WhatsApp.',w:'condição se então if horário comercial expediente regra comparar',o:'Assunto (variável, horário comercial, linha, número da linha, país e DDD do WhatsApp), 12 comparações, filtros com E, caminhos com OU, mais Senão'},
 {k:'goto',g:'decidir',n:'Ir para outro fluxo',a:'Ir para fluxo',i:'goto',d:'Continua a conversa em outro fluxo, como o de um setor.',w:'ir para fluxo outro setor subfluxo chamar',o:'Fluxo de destino'},
 {k:'delay',g:'decidir',n:'Pausar',a:'Esperar',i:'wait',d:'Espera alguns segundos antes de seguir.',w:'esperar pausa delay segundos tempo aguardar',o:'Tempo de espera em segundos'},
 {k:'loop',g:'decidir',n:'Repetir para cada item',a:'Repetição',i:'loop',d:'Percorre uma lista, como os pedidos que vieram de uma API.',w:'repetição loop para cada lista itens iterar',o:'Lista de origem com a lista, nome do item, máximo de repetições (padrão 100)'},
 {k:'handoff',g:'passar',n:'Passar para um atendente',a:'Atendimento humano',i:'human',d:'Transfere a conversa para uma pessoa. A equipe é definida pelas automações.',w:'atendimento humano transferir pessoa atendente fila transbordo',o:'Sem configuração'},
 {k:'end_conversation',g:'passar',n:'Finalizar conversa',a:'Encerrar conversa',i:'end',d:'Encerra a conversa. Não tem saída.',w:'encerrar finalizar fechar terminar',o:'Sem configuração'},
 {k:'set_tags',g:'atend',n:'Pôr ou tirar etiquetas',a:'Atualizar tags',i:'tag',d:'Adiciona ou remove tags da conversa.',w:'tag etiqueta marcar classificar',o:'Tags para adicionar e para remover'},
 {k:'update_ticket',g:'atend',n:'Mudar o atendimento',a:'Atualizar atendimento',i:'ticket',d:'Muda status, prioridade, equipe, atendente, categoria ou etapa.',w:'atualizar atendimento chamado ticket status prioridade equipe categoria etapa atendente',o:'Campos: título, status, prioridade, equipe, atendente, categoria, empresa, etapa e campos customizados. Opção Encaminhar ao fluxo do responsável'},
 {k:'list_tickets',g:'atend',n:'Ver chamados anteriores',a:'Listar tickets',i:'list',d:'Procura chamados do cliente e guarda o resultado para usar depois.',w:'listar tickets chamados anteriores histórico atendimentos',o:'Consulta, período (0 a 90 dias), número de resultados (1 a 10), variável de saída'},
 {k:'run_automation',g:'atend',n:'Rodar uma automação',a:'Executar automação',i:'bolt',d:'Executa uma automação já criada em Configurações › Automação.',w:'automação executar regra sla roteamento',o:'Automação'},
 {k:'save_survey_answer',g:'atend',n:'Registrar avaliação',a:'Salvar avaliação',i:'star',d:'Grava a nota e o comentário numa pesquisa CSAT ou NPS.',w:'avaliação pesquisa satisfação csat nps nota salvar',o:'Pesquisa, variável da avaliação, variável do comentário'},
 {k:'set_variable',g:'atend',n:'Guardar uma informação',a:'Definir variável',i:'var',d:'Guarda uma informação para usar depois no fluxo.',w:'variável definir guardar valor set',o:'Nome do dado guardado e valor'},
 {k:'update_contact',g:'cad',n:'Atualizar contato',a:'Atualizar contato',i:'user',d:'Grava nome, e-mail, telefone ou campo customizado no contato.',w:'contato atualizar cadastro nome email telefone crm',o:'Campos: nome, e-mail, celular, telefone, código do cliente, empresa, apelido e campos customizados'},
 {k:'search_contact',g:'cad',n:'Procurar contato',a:'Buscar contato',i:'search',d:'Acha um contato pelo CPF, e-mail ou telefone e guarda o resultado para usar depois.',w:'buscar contato procurar encontrar cpf',o:'Campo, consulta, normalizar dígitos, variável de saída'},
 {k:'search_company',g:'cad',n:'Procurar empresa',a:'Buscar empresa',i:'bsearch',d:'Acha uma empresa pelo nome, site ou CNPJ e guarda o resultado para usar depois.',w:'buscar empresa procurar cnpj site',o:'Campo (nome, site, CNPJ), consulta, normalizar dígitos, variável de saída'},
 {k:'create_company',g:'cad',n:'Cadastrar empresa',a:'Criar empresa',i:'bplus',d:'Acha ou cria a empresa pelo nome e liga ao contato.',w:'criar empresa cadastrar nova vincular',o:'Nome, site, campos customizados, vincular o contato, substituir a empresa atual, variável de saída'},
 {k:'update_company',g:'cad',n:'Atualizar empresa',a:'Atualizar empresa',i:'building',d:'Atualiza a empresa ligada ao contato da conversa.',w:'atualizar empresa dados',o:'Campos da empresa, variável de saída'},
 {k:'integration_action',g:'integ',n:'Consultar loja virtual',a:'Integração externa',i:'plug',d:'Busca cliente e pedidos na Tray ou na Nuvemshop.',w:'integração externa tray nuvemshop pedido cliente ecommerce loja',o:'Integração, ação (pesquisar cliente, listar pedidos, detalhe do pedido), campos da ação e variável de saída'},
 {k:'call_api',g:'integ',n:'Chamar API',a:'Chamada de API',i:'api',d:'Envia uma requisição para uma API e guarda a resposta.',w:'api http webhook requisição integração n8n make crm endpoint',o:'Método (GET, POST, PUT, PATCH, DELETE), endpoint, parâmetros, cabeçalhos, corpo'},
 {k:'ai_agent',g:'ia',n:'Atendente com IA',a:'Agente de IA',i:'ai',d:'Conversa sozinho com a base de conhecimento até cumprir um objetivo.',w:'agente ia inteligência artificial gpt llm qualificar responder',o:'Agente (usa sempre a última versão publicada)'},
 {k:'split',g:'prop',n:'Teste A/B',a:'',i:'split',d:'Divide as conversas em dois caminhos por porcentagem.',w:'ab teste porcentagem dividir sorteio',o:'Porcentagem do caminho A'},
 {k:'marketing',g:'prop',n:'Dinamize Marketing',a:'',i:'mkt',d:'Marcador, estágio, score ou fluxo de automação no Dinamize Marketing.',w:'marketing automação marcador lead score email',o:'Ação e destino'},
 {k:'note',g:'prop',n:'Nota',a:'',i:'note',d:'Comentário no canvas. Não roda na conversa.',w:'nota comentário anotação post-it',o:'Texto'}
];
const ITEM=Object.fromEntries(ITEMS.map(x=>[x.k,{...x,c:GC[x.g]}]));
ITEM.start={k:'start',n:'Início',a:'Início',i:'play',c:'#16a34a',d:'Ponto de partida do fluxo.'};
const ATENDO_BLOCKS=ITEMS.filter(x=>x.g!=='prop');

/* ---------- gatilhos, variáveis, comparações ---------- */
const TRIG=[
 {k:'start',n:'Início da conversa',s:'Início',d:'Roda quando um cliente começa uma conversa nova. É o chatbot padrão.'},
 {k:'closed',n:'Conversa encerrada',s:'Encerramento',d:'Roda quando a conversa é encerrada, por exemplo para uma pesquisa de satisfação. No WhatsApp, não roda se a janela de atendimento estiver fechada.'},
 {k:'expired',n:'Conversa expirada',s:'Expiração',d:'Roda quando o tempo de vida da conversa termina. No WhatsApp a janela de 24 h já fechou: só funcionam templates e etapas que não enviam nada ao cliente.'},
 {k:'inactive',n:'Inatividade do cliente',s:'Inatividade',d:'Roda quando o cliente para de responder ao bot. Só etapas de texto, uma a cada 15 minutos; condições, perguntas e IA são ignoradas. Não roda depois de passar para um atendente.'},
 {k:'none',n:'Sem gatilho',s:'Sem gatilho',d:'Só roda quando outro fluxo manda a conversa para cá com “Ir para outro fluxo”. Também atende conversas novas se nenhum fluxo estiver no Início da conversa.'}];
const TR=Object.fromEntries(TRIG.map(t=>[t.k,t]));
const SYSV=[
 ['contact.name','Nome do contato','Contato','Rafael'],['contact.email','E-mail do contato','Contato','rafael@empresa.com'],['contact.mobile_number','Celular do contato','Contato','+55 51 99999-0000'],['contact.phone_number','Telefone do contato','Contato','(51) 3333-0000'],['contact.nickname','Apelido do contato','Contato','Rafa'],['contact.customer_id','Código do cliente','Contato','C-1029'],
 ['contact.whatsapp_number','Número do WhatsApp','Contato','5551999990000'],['contact.whatsapp_country','País do WhatsApp','Contato','55'],['contact.whatsapp_area_code','DDD do WhatsApp','Contato','51'],
 ['cpf','CPF','Campos customizados','123.456.789-00'],['numero_pedido','Número do pedido','Campos customizados','#1234'],
 ['user.first_name','Primeiro nome do atendente','Atendente','Júlia'],['user.last_name','Sobrenome do atendente','Atendente','Souza'],
 ['chat.line_id','Linha do WhatsApp','Conversa','Comercial'],['chat.line_number','Número da linha','Conversa','+55 51 3000-0000'],
 ['today','Data de hoje','Data e hora','11/12/2026'],['now','Data e hora de agora','Data e hora','11/12/2026 14:32'],['timezone','Fuso horário','Data e hora','America/Sao_Paulo']];
const OPS=[['eq','é igual a','Igual à'],['ne','é diferente de','Diferente de'],['gt','é maior que','Maior que'],['lt','é menor que','Menor que'],['gte','é maior ou igual a','Maior ou igual'],['lte','é menor ou igual a','Menor ou igual'],['notnull','está preenchido','Não está vazio'],['null','está vazio','Está vazio'],['in','é um destes','É um de'],['contains','contém','Contém'],['startswith','começa com','Começa com'],['endswith','termina com','Termina com']];
const OPL=Object.fromEntries(OPS.map(o=>[o[0],o[1]]));
const SUBJ=[['var','Um dado do cliente ou da conversa'],['biz','Horário comercial'],['line','Linha do WhatsApp'],['lineNum','Número da linha do WhatsApp'],['waCountry','País do WhatsApp'],['waDDD','DDD do WhatsApp']];
const SUBL=Object.fromEntries(SUBJ);
const SUBTOK={line:'chat.line_id',lineNum:'chat.line_number',waCountry:'contact.whatsapp_country',waDDD:'contact.whatsapp_area_code'};

/* cadastros da conta usados nos formulários (exemplos) */
const FLOWS=['Fluxo Comercial','Fluxo Suporte','Fluxo Financeiro','Consulta de pedido','Pesquisa de satisfação'];
/* Saídas do Atendente com IA. O agente de qualificação separa quem foi e quem não foi qualificado. */
function aiOuts(d){const q=d.agent==='Qualificação comercial';
 return[q?{k:'goal',l:'Cliente qualificado',h:'tem perfil e orçamento'}:{k:'goal',l:'Objetivo concluído',h:'o agente resolveu'},
  ...(q?[{k:'unq',l:'Não qualificado',h:'não tem perfil, orçamento ou momento',c:'n'}]:[]),
  {k:'human',l:'Atendimento humano',h:'o cliente pediu ou o agente não sabe',c:'w'},{k:'end',l:'Encerrar atendimento',h:'o cliente se despediu',c:'n'}];}
const HTEAMS={'Comercial':['Ana Lima','Bruno Reis','Carla Dias'],'Suporte':['Diego Alves','Elisa Prado'],'Financeiro':['Fábio Nunes','Gabi Rocha']};
const AGENTS=[['Suporte nível 1',['assunto','resolvido']],['Qualificação comercial',['departamento','orcamento']],['Financeiro · 2ª via de boleto',['cpf_titular']]];
const TEMPLATES=[{id:'retomar_contato',cat:'Utilidade',body:'Olá {{1}}, tudo bem? Vimos que nossa conversa ficou parada. Quer continuar?',vars:['{{1}} no corpo'],cards:0},{id:'lembrete_pagamento',cat:'Utilidade',body:'Olá {{1}}, seu boleto de {{2}} vence amanhã.',vars:['{{1}} no corpo','{{2}} no corpo'],cards:0},{id:'ofertas_carrossel',cat:'Marketing',body:'Separamos ofertas para você, {{1}}:',vars:['{{1}} no corpo'],cards:2}];
const AUTOS=['Definir SLA de urgência','Roteamento para o Financeiro','Marcar prioridade alta (Procon)','Enviar pesquisa CSAT'];
const SURVEYS=[['csat','CSAT padrão (1 a 5)'],['nps','NPS trimestral (0 a 10)']];
const TAGS=['Lead quente','Cliente','Suporte','Financeiro','Prioridade alta','Procon','Detrator','Promotor'];
const CONTACT_F=[['name','Nome'],['email','E-mail'],['mobile_number','Celular'],['phone_number','Telefone'],['customer_id','Código do cliente'],['company_id','Empresa'],['nickname','Apelido'],['cpf','CPF (customizado)'],['data_nascimento','Data de nascimento (customizado)']];
const TICKET_F=[['title','Título'],['status','Status'],['priority','Prioridade'],['squad_id','Equipe'],['assignee_id','Atendente'],['category_id','Categoria'],['company_id','Empresa'],['step_id','Etapa'],['numero_pedido','Número do pedido (customizado)'],['produto','Produto (customizado)']];
const TICKET_V={status:[['open','Aberto'],['answered','Respondido'],['waiting','Aguardando'],['resolved','Resolvido'],['closed','Encerrado'],['deleted','Excluído'],['spam','Spam']],priority:[['urgent','Urgente'],['high','Alta'],['medium','Média'],['low','Baixa']],squad_id:[['comercial','Comercial'],['suporte','Suporte'],['financeiro','Financeiro']],assignee_id:[['julia','Júlia Souza'],['pedro','Pedro Lima'],['ana','Ana Reis']],category_id:[['fin_boleto','Financeiro › Boleto'],['sup_acesso','Suporte › Acesso'],['com_orcamento','Comercial › Orçamento']],step_id:[['novo','Novo'],['triagem','Triagem'],['em_atendimento','Em atendimento'],['aguardando_cliente','Aguardando cliente']]};
const COMPANY_F=[['name','Nome'],['url','Site'],['cnpj','CNPJ (customizado)'],['segmento','Segmento (customizado)']];
const SEARCH_F={search_contact:[['name','Nome'],['email','E-mail'],['mobile_number','Celular'],['phone_number','Telefone'],['customer_id','Código do cliente'],['cpf','CPF (customizado)']],search_company:[['name','Nome'],['url','Site'],['cnpj','CNPJ (customizado)']]};
const INTEG={tray:{n:'Tray'},nuvemshop:{n:'Nuvemshop'}};
const IACT=[{id:'find_customer',n:'Pesquisar cliente',inputs:[{k:'by',l:'Campo-chave',type:'select',opts:[['email','E-mail'],['cpf','CPF'],['id','ID'],['chat_contact','Contato do chat']]},{k:'value',l:'Valor',ph:'{{contact.email}}',req:1,hideIf:['by','chat_contact']}]},
 {id:'list_orders',n:'Listar pedidos',inputs:[{k:'customer_id',l:'Código do cliente',ph:'{{cliente.id}}',req:1},{k:'limit',l:'Número de resultados',type:'number',min:1,max:10},{k:'status',l:'Status',type:'status'}]},
 {id:'get_order',n:'Detalhe do pedido',inputs:[{k:'order_id',l:'Código do pedido',ph:'{{numero_pedido}}',req:1,h:'O número que o cliente vê, como #1234. O ID interno também funciona.'},{k:'customer_id',l:'Código do cliente',ph:'{{cliente.id}}'}]}];
const IA_BY=Object.fromEntries(IACT.map(a=>[a.id,a]));

/* ---------- ids e valores padrão ---------- */
let uid=100;const nid=()=>'n'+(++uid);const oid=()=>'o'+(++uid);
const clone=o=>JSON.parse(JSON.stringify(o));
function DEF(k){switch(k){
 case 'start':return{};
 case 'send_text_message':return{text:''};
 case 'send_media_message':return{type:'image',src:'link',link:'',caption:'',filename:''};
 case 'send_interactive_message':return{mode:'button',header:{type:'none',text:'',link:''},body:'',footer:'',buttons:[{id:oid(),title:'',idf:'',kw:''},{id:oid(),title:'',idf:'',kw:''}],link:{text:'',url:''},list:{button:'Ver opções',sections:[{id:oid(),title:'',options:[{id:oid(),title:'',desc:'',idf:'',kw:''}]}]}};
 case 'send_template':return{template:'',params:{}};
 case 'read_input':return{question:'',mode:'text',name:'',regex:'',timeout:300};
 case 'wait_for_reply':return{routes:[{id:oid(),kw:''}]};
 case 'request_contact_info':return{text:'Para continuarmos, você aceita compartilhar seu número de telefone?'};
 case 'condition':return{conds:[{id:oid(),label:'',filters:[{s:'var',v:'',op:'eq',val:''}]}]};
 case 'goto':return{flow:''};
 case 'delay':return{seconds:5};
 case 'loop':return{source:'',item:'item',max:100};
 case 'set_tags':return{add:'',remove:''};
 case 'update_ticket':return{fields:[{field:'',value:''}],routing:false};
 case 'list_tickets':return{query:'',days:90,limit:3,variable:'chamados'};
 case 'run_automation':return{automation:''};
 case 'save_survey_answer':return{survey:'',rating:'nota',comment:'comentario'};
 case 'set_variable':return{name:'',value:''};
 case 'update_contact':return{fields:[{field:'',value:''}]};
 case 'search_contact':return{field:'cpf',query:'',normalize:true,variable:'contato'};
 case 'search_company':return{field:'name',query:'',normalize:false,variable:'empresa'};
 case 'create_company':return{name:'',url:'',fields:[],associate:true,replace:false,variable:'new_company'};
 case 'update_company':return{fields:[{field:'',value:''}],variable:'updated_company'};
 case 'integration_action':return{provider:'',action:'',inputs:{},variable:''};
 case 'call_api':return{verb:'GET',endpoint:'',params:[],headers:[{k:'Content-Type',v:'application/json'}],body:'',rules:[{id:oid(),op:'eq',code:'200'}]};
 case 'ai_agent':return{agent:''};
 case 'split':return{a:50};
 case 'marketing':return{acao:'Adicionar marcador',valor:''};
 case 'note':return{text:'Escreva uma nota'};
 default:return{};}}
function newItem(key){switch(key){
 case 'buttons':return{id:oid(),title:'',idf:'',kw:''};
 case 'sections':return{id:oid(),title:'',options:[{id:oid(),title:'',desc:'',idf:'',kw:''}]};
 case 'options':return{id:oid(),title:'',desc:'',idf:'',kw:''};
 case 'routes':return{id:oid(),kw:''};
 case 'conds':return{id:oid(),label:'',filters:[{s:'var',v:'',op:'eq',val:''}]};
 case 'filters':return{s:'var',v:'',op:'eq',val:''};
 case 'params':case 'headers':return{k:'',v:''};
 case 'fields':return{field:'',value:''};
 case 'rules':return{id:oid(),op:'eq',code:''};}}
const getP=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
function setP(o,p,v){const ks=p.split('.');const last=ks.pop();const t=ks.reduce((a,k)=>a[k]??(a[k]={}),o);t[last]=v;}

/* ---------- saídas ---------- */
const kwL=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
function outs(n){const d=n.d;
 switch(n.t){
  case 'start':return[{k:'next',l:'Começar'}];
  case 'send_text_message':case 'send_media_message':case 'send_template':case 'send_typing':case 'delay':case 'set_tags':case 'update_ticket':case 'run_automation':case 'set_variable':case 'update_contact':case 'marketing':return[{k:'next',l:'Em seguida'}];
  case 'send_interactive_message':
   if(d.mode==='link')return[{k:'next',l:'Em seguida'}];
   if(d.mode==='list')return d.list.sections.flatMap(s=>s.options.map(o=>({k:o.id,l:o.title||'(opção sem título)'})));
   return d.buttons.map(b=>({k:b.id,l:b.title||'(botão sem título)'}));
  case 'read_input':return[{k:'valid',l:'Respondeu'},{k:'invalid',l:'Resposta fora do formato',x:1,c:'w'},{k:'timeout',l:'Não respondeu a tempo',x:1,c:'x'}];
  case 'wait_for_reply':return d.routes.map(r=>({k:r.id,l:kwL(r.kw).length?kwL(r.kw).map(x=>`“${x}”`).join(', '):'(rota sem palavra-chave)'}));
  case 'request_contact_info':return[{k:'matched',l:'Contato cadastrado'},{k:'unmatched',l:'Não cadastrado',c:'w'},{k:'declined',l:'Recusado',x:1,c:'x'}];
  case 'condition':return[...d.conds.map((c,i)=>({k:c.id,l:c.label||condText(c)||`Caminho ${i+1}`})),{k:'else',l:'Senão',c:'n'}];
  case 'loop':return[{k:'each',l:'Para cada item'},{k:'done',l:'Repetição concluída',c:'n'}];
  case 'list_tickets':return[{k:'found',l:'Chamados encontrados'},{k:'none',l:'Nenhum chamado encontrado',c:'w'}];
  case 'save_survey_answer':return[{k:'saved',l:'Avaliação salva'},{k:'invalid',l:'Avaliação inválida',x:1,c:'x'}];
  case 'search_contact':return[{k:'found',l:'Contato encontrado'},{k:'not_found',l:'Contato não encontrado',c:'w'}];
  case 'search_company':return[{k:'found',l:'Empresa encontrada'},{k:'not_found',l:'Empresa não encontrada',c:'w'}];
  case 'create_company':return[{k:'created',l:'Criada'},{k:'existing',l:'Já existia',c:'n'},{k:'already_associated',l:'Contato já tem empresa',c:'w'},{k:'invalid',l:'Dados inválidos',x:1,c:'x'}];
  case 'update_company':return[{k:'updated',l:'Atualizada'},{k:'no_company',l:'Sem empresa',c:'w'},{k:'invalid',l:'Dados inválidos',x:1,c:'x'}];
  case 'integration_action':return[{k:'found',l:'Sucesso'},{k:'not_found',l:'Não encontrado',c:'w'},{k:'error',l:'Erro',x:1,c:'x'}];
  case 'call_api':return[...d.rules.map(r=>({k:r.id,l:`Status ${OPL[r.op]||''} ${r.code||'?'}`})),{k:'other',l:'Outra resposta',x:1,c:'x'}];
  case 'ai_agent':return aiOuts(d).map(({k,l,c})=>({k,l,c}));
  case 'split':return[{k:'a',l:`Caminho A · ${d.a}%`},{k:'b',l:`Caminho B · ${100-d.a}%`}];
  default:return[];}}
function condText(c){const f=c.filters[0];if(!f)return '';if(f.s==='biz')return f.val==='Não'?'Fora do horário comercial':'Dentro do horário comercial';
 const who=f.s==='var'?(vlabel(f.v)||'variável'):SUBL[f.s];return `${who} ${OPL[f.op]||''}${['null','notnull'].includes(f.op)?'':' '+(f.val||'…')}`+(c.filters.length>1?` +${c.filters.length-1}`:'');}

/* ---------- variáveis ---------- */
function vars(){const v=SYSV.map(x=>({t:x[0],l:x[1],g:x[2],ex:x[3]}));const add=(t,l,src)=>{if(t&&!v.some(x=>x.t===t))v.push({t,l,g:'Respostas guardadas neste fluxo',src});};
 for(const n of S.nodes){const d=n.d,nm=`“${n.name}”`;
  if(n.t==='read_input')add(d.name,'Resposta guardada em '+nm);
  if(n.t==='set_variable')add(d.name,'Definida em '+nm);
  if(n.t==='loop')add(d.item,'Item atual de '+nm);
  if(n.t==='list_tickets')add(d.variable,'Chamados de '+nm);
  if(n.t==='search_contact'||n.t==='search_company')add(d.variable,'Resultado de '+nm);
  if(n.t==='create_company'||n.t==='update_company')add(d.variable,'Empresa de '+nm);
  if(n.t==='integration_action')add(d.variable,'Resultado de '+nm);
  if(n.t==='call_api'){add('api.json','Resposta de '+nm);add('api.status','Status HTTP de '+nm);}
  if(n.t==='save_survey_answer'){add(d.rating,'Nota usada em '+nm);add(d.comment,'Comentário usado em '+nm);}
  if(n.t==='request_contact_info')add('contact_info_reply','Outra resposta em '+nm);
  if(n.t==='ai_agent'){const a=AGENTS.find(x=>x[0]===d.agent);a?.[1].forEach(x=>add(x,'Dado coletado pelo agente '+nm));}}
 return v;}
const vlabel=t=>{const x=vars().find(v=>v.t===t);return x?x.l:t;};
const hv=s=>esc(s).replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,a)=>`<span class="var">${esc(vlabel(a))}</span>`);
const VNAME=/^[a-z][a-z0-9_]+$/,RESV=new Set(['company','contact','ticket','now','today','timezone']),RESP=['company_','contact_','ticket_','datetime_'];
const badVar=s=>!VNAME.test(s)||RESV.has(s)||RESP.some(p=>s.startsWith(p));

/* ---------- modelos ---------- */
function E(a){return a.map(([f,o,t])=>({f,o,t}));}
function tplTriagem(){const L=(id,title,kw)=>({id,title,desc:'',idf:'',kw});return{name:'Triagem WhatsApp',trigger:'start',isDefault:true,inact:30,nodes:[
 {id:'n1',t:'start',x:0,y:0,name:'Início',d:{}},
 {id:'n2',t:'condition',x:0,y:0,name:'Horário comercial?',d:{conds:[{id:'c1',label:'Dentro do horário',filters:[{s:'biz',v:'',op:'eq',val:'Sim'}]}]}},
 {id:'n3',t:'send_text_message',x:0,y:0,name:'Aviso fora do horário',d:{text:'Oi, {{contact.name}}! Nosso time atende de segunda a sexta, das 8h às 18h. Sua mensagem já está na fila e respondemos assim que voltarmos.'}},
 {id:'n4',t:'handoff',x:0,y:0,name:'Deixar na fila',d:{}},
 {id:'n5',t:'send_typing',x:0,y:0,name:'Digitando',d:{}},
 {id:'n6',t:'send_text_message',x:0,y:0,name:'Boas-vindas',d:{text:'Oi! Eu sou a Dina, assistente virtual da Dinamize'}},
 {id:'n7',t:'read_input',x:0,y:0,name:'Nome',d:{question:'Antes de começar, como posso te chamar?',mode:'text',name:'nome',regex:'',timeout:300}},
 {id:'n8',t:'update_contact',x:0,y:0,name:'Salvar nome',d:{fields:[{field:'name',value:'{{nome}}'}]}},
 {id:'n9',t:'send_interactive_message',x:0,y:0,name:'Assunto',d:{mode:'list',header:{type:'none',text:'',link:''},body:'Prazer, {{nome}}! Sobre o que você quer falar?',footer:'Escolha uma opção',buttons:[],link:{text:'',url:''},list:{button:'Ver opções',sections:[{id:'s1',title:'Assuntos',options:[L('o1','Quero comprar','comprar, orçamento, preço'),L('o2','Suporte técnico','suporte, erro, problema'),L('o3','Financeiro e boletos','boleto, financeiro, pagamento'),L('o4','Falar com uma pessoa','atendente, humano, pessoa')]}]}}},
 {id:'n10',t:'goto',x:0,y:0,name:'Fluxo Comercial',d:{flow:'Fluxo Comercial'}},
 {id:'n11',t:'ai_agent',x:0,y:0,name:'Suporte com IA',d:{agent:'Suporte nível 1'}},
 {id:'n12',t:'goto',x:0,y:0,name:'Fluxo Financeiro',d:{flow:'Fluxo Financeiro'}},
 {id:'n13',t:'send_text_message',x:0,y:0,name:'Aviso de transferência',d:{text:'Certo! Vou te passar para alguém do nosso time.'}},
 {id:'n14',t:'handoff',x:0,y:0,name:'Atendente',d:{}},
 {id:'n15',t:'send_text_message',x:0,y:0,name:'Despedida',d:{text:'Que bom que deu certo, {{nome}}! Qualquer coisa, é só chamar.'}},
 {id:'n16',t:'end_conversation',x:0,y:0,name:'Finalizar',d:{}},
 {id:'n17',t:'send_text_message',x:0,y:0,name:'Saiu da conversa',d:{text:'Parece que você precisou sair. Quando quiser, é só mandar um oi!'}},
 {id:'n18',t:'set_tags',x:0,y:0,name:'Marcar lead',d:{add:'Lead quente',remove:''}},
 {id:'n19',t:'note',x:0,y:0,name:'Nota',d:{text:'Triagem padrão (Início da conversa).\nCada setor tem seu fluxo, chamado com “Ir para outro fluxo”.\nQuem digita “atendente” cai direto na opção 4.'}}],
 edges:E([['n1','next','n2'],['n2','c1','n5'],['n2','else','n3'],['n3','next','n4'],['n5','next','n6'],['n6','next','n7'],['n7','valid','n8'],['n7','invalid','n8'],['n7','timeout','n17'],['n8','next','n9'],['n9','o1','n18'],['n18','next','n10'],['n9','o2','n11'],['n9','o3','n12'],['n9','o4','n13'],['n11','goal','n15'],['n11','human','n13'],['n11','end','n16'],['n13','next','n14'],['n15','next','n16'],['n17','next','n16']])};}
function tplPedido(){return{name:'Consulta de pedido',trigger:'none',isDefault:false,inact:30,nodes:[
 {id:'p1',t:'start',x:0,y:0,name:'Início',d:{}},
 {id:'p2',t:'read_input',x:0,y:0,name:'CPF',d:{question:'Para achar seu pedido, me diga o CPF usado na compra.',mode:'pattern',name:'cpf_compra',regex:'^\\d{3}\\.?\\d{3}\\.?\\d{3}-?\\d{2}$',timeout:300}},
 {id:'p3',t:'send_text_message',x:0,y:0,name:'CPF inválido',d:{text:'Esse CPF não parece certo. Pode mandar só os 11 números?'}},
 {id:'p4',t:'integration_action',x:0,y:0,name:'Buscar cliente na loja',d:{provider:'tray',action:'find_customer',inputs:{by:'cpf',value:'{{cpf_compra}}'},variable:'cliente'}},
 {id:'p5',t:'integration_action',x:0,y:0,name:'Últimos pedidos',d:{provider:'tray',action:'list_orders',inputs:{customer_id:'{{cliente.id}}',limit:3,status:''},variable:'pedidos'}},
 {id:'p6',t:'send_text_message',x:0,y:0,name:'Status do pedido',d:{text:'Achei! Seu último pedido é o {{pedidos.0.number}}, com status {{pedidos.0.status}}.'}},
 {id:'p7',t:'send_interactive_message',x:0,y:0,name:'Ajudou?',d:{mode:'button',header:{type:'none',text:'',link:''},body:'Isso resolveu sua dúvida?',footer:'',buttons:[{id:'b1',title:'Sim, obrigado',idf:'',kw:'sim'},{id:'b2',title:'Não, quero ajuda',idf:'',kw:'não, nao'}],link:{text:'',url:''},list:{button:'Ver opções',sections:[]}}},
 {id:'p8',t:'end_conversation',x:0,y:0,name:'Finalizar',d:{}},
 {id:'p9',t:'send_text_message',x:0,y:0,name:'Não achei',d:{text:'Não encontrei compras com esse CPF. Vou chamar alguém do time para te ajudar.'}},
 {id:'p10',t:'handoff',x:0,y:0,name:'Atendente',d:{}}],
 edges:E([['p1','next','p2'],['p2','valid','p4'],['p2','invalid','p3'],['p2','timeout','p8'],['p3','next','p2'],['p4','found','p5'],['p4','not_found','p9'],['p4','error','p10'],['p5','found','p6'],['p5','not_found','p9'],['p5','error','p10'],['p6','next','p7'],['p7','b1','p8'],['p7','b2','p10'],['p9','next','p10']])};}
function tplCsat(){return{name:'Pesquisa de satisfação',trigger:'closed',isDefault:false,inact:30,nodes:[
 {id:'c1',t:'start',x:0,y:0,name:'Início',d:{}},
 {id:'c2',t:'read_input',x:0,y:0,name:'Nota',d:{question:'De 1 a 5, que nota você dá para o atendimento de {{user.first_name}}?',mode:'number',name:'nota',regex:'',timeout:300}},
 {id:'c3',t:'send_text_message',x:0,y:0,name:'Nota inválida',d:{text:'Use um número de 1 a 5, por favor.'}},
 {id:'c4',t:'read_input',x:0,y:0,name:'Comentário',d:{question:'Quer deixar um comentário? Se não, é só ignorar.',mode:'text',name:'comentario',regex:'',timeout:120}},
 {id:'c5',t:'save_survey_answer',x:0,y:0,name:'Salvar no CSAT',d:{survey:'csat',rating:'nota',comment:'comentario'}},
 {id:'c6',t:'condition',x:0,y:0,name:'Nota baixa?',d:{conds:[{id:'k1',label:'Nota até 2',filters:[{s:'var',v:'nota',op:'lte',val:'2'}]}]}},
 {id:'c7',t:'set_tags',x:0,y:0,name:'Marcar detrator',d:{add:'Detrator',remove:''}},
 {id:'c8',t:'update_ticket',x:0,y:0,name:'Prioridade alta',d:{fields:[{field:'priority',value:'high'}],routing:false}},
 {id:'c9',t:'send_text_message',x:0,y:0,name:'Agradecer',d:{text:'Obrigado pela avaliação!'}},
 {id:'c10',t:'end_conversation',x:0,y:0,name:'Finalizar',d:{}}],
 edges:E([['c1','next','c2'],['c2','valid','c4'],['c2','invalid','c3'],['c3','next','c2'],['c4','valid','c5'],['c4','timeout','c5'],['c4','invalid','c5'],['c5','saved','c6'],['c5','invalid','c3'],['c6','k1','c7'],['c7','next','c8'],['c8','next','c9'],['c6','else','c9'],['c9','next','c10'],['c2','timeout','c10']])};}
function tplBlank(){return{name:'Novo fluxo',trigger:'none',isDefault:false,inact:30,nodes:[{id:'s1',t:'start',x:120,y:220,name:'Início',d:{}}],edges:[]};}

/* ---------- estado ---------- */
let S=tplTriagem(),sel=null,view={x:0,y:0,k:1},hist=[],fut=[],runCount={},ranEdges=new Set(),curNode=null,testing=false,stab='cfg',published=false,collapsed=new Set(GROUPS.map(g=>g[0])),layout='h';
const N=id=>S.nodes.find(n=>n.id===id);
function commit(){hist.push(JSON.stringify(S));if(hist.length>80)hist.shift();fut=[];saving();}
let svT;function saving(){App.dirty();const s=$('#saved');s.classList.add('ing');s.lastChild.textContent='Salvando…';clearTimeout(svT);svT=setTimeout(()=>{s.classList.remove('ing');s.lastChild.textContent='Salvo';persist();},600);if(published){published=false;setChip();}}
const KEY='construtor-fluxos-v1';
function persist(){App.queueSave(S);}
/* ao sair de um bloco, salva o fluxo inteiro na hora (sem esperar a pausa do salvamento automático) */
function saveNow(){{const n=sel&&N(sel);if(n&&n.lb&&!n.lb.t)delete n.lb;}if(sel&&N(sel)&&!tried.has(sel)){tried.add(sel);queueMicrotask(()=>render());}clearTimeout(svT);persist();const s=$('#saved');s.classList.remove('ing');s.lastChild.textContent='Salvo';s.classList.remove('flash');void s.offsetWidth;s.classList.add('flash');}
function validFlow(o){return o&&typeof o==='object'&&Array.isArray(o.nodes)&&Array.isArray(o.edges)&&o.nodes.some(n=>n&&n.t==='start')&&o.nodes.every(n=>n&&ITEM[n.t]&&typeof n.id==='string'&&n.d&&typeof n.d==='object')&&TR[o.trigger];}
function adopt(o){S=o;S.name=String(S.name||'Fluxo');S.inact=+S.inact||30;S.nodes.forEach(n=>{n.x=+n.x||0;n.y=+n.y||0;n.name=String(n.name??ITEM[n.t].n);});
 const m=JSON.stringify(S).match(/"[no](\d+)"/g)||[];m.forEach(x=>{const v=+x.slice(2,-1);if(v>uid)uid=v;});}
function setChip(){const c=$('#stChip');c.textContent=published?'Publicado':App.wasPublished?'Alterações não publicadas':'Não publicado';c.className='chip flow '+(published?'pub':'draft');
 {const pb=$('#pubBtn');pb.classList.toggle('done',published);pb.innerHTML=published?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" width="16" height="16"><path d="m5 12 5 5 9-10"/></svg>Publicado':'Publicar';}
 $('#trgChip').innerHTML=`${svg('bolt','i')}<span>Gatilho: ${esc(TR[S.trigger].n)}${S.trigger==='inactive'?` · ${S.inact} min`:''}${S.trigger==='start'?' · fluxo padrão':''}</span>`;$('#botName').value=S.name;}
function undo(){if(!hist.length)return toast('Nada para desfazer');fut.push(JSON.stringify(S));S=JSON.parse(hist.pop());if(sel&&!N(sel))sel=null;render();side();setChip();saving();}
function redo(){if(!fut.length)return toast('Nada para refazer');hist.push(JSON.stringify(S));S=JSON.parse(fut.pop());render();side();setChip();saving();}

/* ---------- validação (mesmas regras do editor da Atendo) ---------- */
const isUrl=s=>/^https?:\/\/\S+/.test(String(s||'').trim());
function validate(){const p=[];const has=(id,k)=>S.edges.some(e=>e.f===id&&e.o===k);
 const E_=(n,ok,m)=>{if(!ok)p.push({n:n.id,lv:'e',m});};
 for(const n of S.nodes){const d=n.d;
  switch(n.t){
   case 'send_text_message':E_(n,d.text.trim(),'O texto do corpo é obrigatório');E_(n,d.text.length<=1024,'No máximo 1.024 caracteres');break;
   case 'send_media_message':E_(n,d.link.trim(),d.src==='upload'?'Envie o arquivo':'Informe o link do arquivo');if(d.src==='link'&&d.link.trim())E_(n,isUrl(d.link),'O link deve começar com http:// ou https://.');E_(n,d.caption.length<=1024,'A legenda deve ter até 1024 caracteres.');E_(n,d.filename.length<=240,'O nome do arquivo deve ter até 240 caracteres.');break;
   case 'send_interactive_message':E_(n,d.body.trim(),'O texto do corpo é obrigatório');
    if(d.mode==='button'){E_(n,d.buttons.length,'Adicione pelo menos um botão');E_(n,d.buttons.length<=3,'O WhatsApp aceita no máximo 3 botões. Use Lista para mais opções');E_(n,d.buttons.every(b=>b.title.trim()),'O título do botão é obrigatório');E_(n,d.buttons.every(b=>b.title.length<=20),'Título do botão: no máximo 20 caracteres');}
    if(d.mode==='list'){E_(n,d.list.button.trim(),'O texto do botão da lista é obrigatório');E_(n,d.list.sections.length,'Adicione pelo menos uma seção');E_(n,d.list.sections.every(s=>s.options.length),'Adicione pelo menos uma opção à seção');E_(n,d.list.sections.every(s=>s.options.every(o=>o.title.trim())),'O título da opção é obrigatório');E_(n,d.list.sections.every(s=>s.options.every(o=>o.title.length<=24)),'Título da opção: no máximo 24 caracteres');E_(n,d.list.sections.reduce((a,s)=>a+s.options.length,0)<=10,'A lista aceita no máximo 10 opções');}
    if(d.mode==='link'){E_(n,d.link.text.trim(),'O título do botão é obrigatório');E_(n,isUrl(d.link.url),'O link deve começar com http:// ou https://.');}
    if(d.header.type==='text')E_(n,d.header.text.trim(),'Escreva o texto do cabeçalho');if(['image','video','document'].includes(d.header.type))E_(n,isUrl(d.header.link),'Informe o link da mídia do cabeçalho');break;
   case 'send_template':E_(n,d.template,'Selecione um template');break;
   case 'read_input':E_(n,d.name.trim(),'O nome do dado guardado é obrigatório');if(d.name.trim())E_(n,!badVar(d.name),'O nome do dado guardado deve começar com uma letra e conter apenas letras minúsculas, números e sublinhado');if(d.mode==='pattern')E_(n,d.regex.trim(),'A expressão regular é obrigatória');E_(n,d.timeout>=1&&d.timeout<=300,'Informe o tempo limite em segundos (1 a 300)');break;
   case 'wait_for_reply':E_(n,d.routes.length,'Adicione pelo menos uma rota');E_(n,d.routes.every(r=>kwL(r.kw).length),'Adicione pelo menos uma palavra-chave à rota');break;
   case 'request_contact_info':E_(n,d.text.trim(),'O texto do corpo é obrigatório');break;
   case 'condition':E_(n,d.conds.every(c=>c.filters.every(f=>f.s!=='var'||f.v)),'Escolha o dado de cada filtro');E_(n,d.conds.every(c=>c.filters.every(f=>['null','notnull'].includes(f.op)||f.s==='biz'||String(f.val).trim())),'Informe o valor de cada filtro');break;
   case 'goto':E_(n,d.flow,'Selecione um fluxo');break;
   case 'delay':E_(n,d.seconds>=1,'Informe o tempo de espera em segundos');break;
   case 'loop':E_(n,d.source.trim()&&d.item.trim(),'Lista de origem e Nome do dado guardado são obrigatórios');break;
   case 'set_tags':E_(n,kwL(d.add).length||kwL(d.remove).length,'Selecione ao menos uma tag para adicionar ou remover');break;
   case 'update_ticket':{const f=d.fields.filter(x=>x.field);E_(n,f.length||d.routing,'Adicione pelo menos um campo');E_(n,f.every(x=>String(x.value).trim()),'O valor do campo é obrigatório');E_(n,new Set(f.map(x=>x.field)).size===f.length,'Cada campo só pode ser usado uma vez');E_(n,!(d.routing&&f.some(x=>['status','step_id'].includes(x.field))),'O encaminhamento por fluxo não pode também alterar a etapa ou o status.');break;}
   case 'update_contact':case 'update_company':{const f=d.fields.filter(x=>x.field);E_(n,f.length,'Adicione pelo menos um campo');E_(n,f.every(x=>String(x.value).trim()),'O valor do campo é obrigatório');E_(n,new Set(f.map(x=>x.field)).size===f.length,'Cada campo só pode ser usado uma vez');break;}
   case 'list_tickets':E_(n,d.limit>=1&&d.limit<=10,'Informe um número de resultados de 1 a 10');E_(n,d.days>=0&&d.days<=90,'Informe um período de 0 a 90 dias');E_(n,d.variable.trim(),'O nome do dado guardado é obrigatório');break;
   case 'run_automation':E_(n,d.automation,'Selecione uma automação');break;
   case 'save_survey_answer':E_(n,d.survey,'Selecione uma pesquisa');E_(n,d.rating.trim(),'Informe onde guardar a nota');break;
   case 'set_variable':E_(n,d.name.trim(),'O nome do dado guardado é obrigatório');if(d.name.trim())E_(n,!badVar(d.name),'Use letras, números e _, começando por letra. Não use company, contact, ticket, now, today, timezone nem os prefixos company_, contact_, ticket_, datetime_');break;
   case 'search_contact':case 'search_company':E_(n,d.field,'O campo é obrigatório');E_(n,d.query.trim(),'A consulta é obrigatória');E_(n,d.variable.trim(),'O nome do dado guardado é obrigatório');break;
   case 'create_company':E_(n,d.name.trim(),'O nome da empresa é obrigatório');if(d.url.trim())E_(n,isUrl(d.url),'O link deve começar com http:// ou https://.');E_(n,!(d.replace&&!d.associate),'Requer vincular o contato à empresa');break;
   case 'integration_action':E_(n,d.provider,'Selecione uma integração');E_(n,d.action,'Selecione uma ação');{const a=IA_BY[d.action];a?.inputs.forEach(i=>{if(i.req&&!(i.hideIf&&d.inputs[i.hideIf[0]]===i.hideIf[1]))E_(n,String(d.inputs[i.k]??'').trim(),'Informe '+i.l);});}break;
   case 'call_api':E_(n,d.endpoint.trim(),'O endpoint é obrigatório');if(d.endpoint.trim())E_(n,isUrl(d.endpoint),'Digite uma URL válida');break;
   case 'ai_agent':E_(n,d.agent,'Escolha um agente de IA.');break;
   case 'handoff':if(d.pick)E_(n,d.team,'Escolha a equipe');break;
   case 'end_conversation':if(d.msg)E_(n,String(d.text||'').trim(),'Escreva a mensagem de encerramento');break;
   case 'marketing':E_(n,d.valor.trim(),'Escolha o marcador, estágio ou fluxo');break;}
  if(n.t!=='note')for(const o of outs(n))if(!has(n.id,o.k))p.push({n:n.id,lv:'w',m:o.x?`Se der “${o.l}”, a conversa para aqui`:`Saída “${o.l}” sem próximo passo: a conversa para aqui`});
 }
 if(S.trigger==='inactive')for(const n of S.nodes)if(['condition','read_input','wait_for_reply','ai_agent','send_interactive_message','request_contact_info'].includes(n.t))p.push({n:n.id,lv:'w',m:'Em fluxos de Inatividade só etapas de texto rodam. Este bloco será ignorado'});
 if(S.trigger==='expired')for(const n of S.nodes)if(['send_text_message','send_media_message','send_interactive_message','read_input','request_contact_info','ai_agent'].includes(n.t))p.push({n:n.id,lv:'w',m:'Conversa expirada: no WhatsApp a janela de 24 h já fechou. Use “Mandar modelo do WhatsApp”'});
 const st=S.nodes.find(n=>n.t==='start');if(st){const seen=new Set([st.id]),q=[st.id];while(q.length){const c=q.shift();S.edges.filter(e=>e.f===c).forEach(e=>{if(!seen.has(e.t)){seen.add(e.t);q.push(e.t);}});}
  S.nodes.forEach(n=>{if(n.t!=='note'&&!seen.has(n.id))p.push({n:n.id,lv:'w',m:'Bloco solto: nenhuma conversa chega aqui'});});}
 return p;}
const errsOf=(id,p)=>p.filter(x=>x.n===id&&x.lv==='e');

/* ---------- conteúdo dos blocos no canvas ---------- */
const tg=(t,r)=>`<span class="tg${r?' r':''}">${t}</span>`;
const miss=t=>`<span class="miss">${esc(t)}</span>`;
function body(n){const d=n.d;switch(n.t){
 case 'start':return `<b>${esc(TR[S.trigger].n)}</b>${S.trigger==='inactive'?` após ${S.inact} min`:''}<br>${S.trigger==='start'?tg('Padrão: recebe conversas novas'):tg(esc(TR[S.trigger].s))}`;
 case 'send_text_message':return `<div class="q">${hv(d.text)||'<i>Escreva a mensagem</i>'}</div>`;
 case 'send_media_message':return `${tg({image:'Imagem',video:'Vídeo',document:'Documento',sticker:'Figurinha'}[d.type])}${d.link?'':tg('sem arquivo',1)}${d.caption?`<div class="q">${hv(d.caption)}</div>`:''}`;
 case 'send_interactive_message':return `<div class="q">${hv(d.body)||'<i>Escreva o texto</i>'}</div>${tg({button:'Botões',list:'Lista · '+esc(d.list.button||'?'),link:'Link'}[d.mode])}`;
 case 'send_template':return d.template?`Modelo <b>${esc(d.template)}</b>`:miss('Escolha o modelo');
 case 'send_typing':return 'Mostra “digitando…” ao cliente';
 case 'read_input':return `${d.question?`<div class="q">${hv(d.question)}</div>`:''}${tg({text:'Texto',number:'Número',decimal:'Decimal',email:'E-mail',pattern:'Formato próprio'}[d.mode])}${d.name?tg(`guarda em <span class="var">${esc(d.name)}</span>`):tg('sem dado',1)}${tg(d.timeout+' s')}`;
 case 'wait_for_reply':return 'Espera o cliente escrever uma das palavras-chave';
 case 'request_contact_info':return `<div class="q">${hv(d.text)}</div>${tg('Somente WhatsApp')}`;
 case 'condition':return 'Testa os caminhos de cima para baixo e segue o primeiro verdadeiro';
 case 'goto':return d.flow?`Continua em <b>${esc(d.flow)}</b>`:miss('Escolha o fluxo');
 case 'delay':return `Espera <b>${d.seconds} s</b>`;
 case 'loop':return d.source?`Para cada <span class="var">${esc(d.item)}</span> em <span class="var">${esc(d.source)}</span>`:miss('Escolha a lista');
 case 'handoff':return d.pick?(d.team?`Equipe <b>${esc(d.team)}</b>${d.agent?` · ${esc(d.agent)}`:''}`:miss('Escolha a equipe')):'Transfere para uma pessoa da equipe';
 case 'end_conversation':return d.msg?(String(d.text||'').trim()?`<div class="q">${hv(d.text)}</div>${tg('Encerra a conversa')}`:miss('Escreva a mensagem de encerramento')):'Encerra a conversa';
 case 'set_tags':return kwL(d.add).map(t=>tg('+ '+esc(t))).join('')+kwL(d.remove).map(t=>tg('− '+esc(t))).join('')||miss('Escolha as tags');
 case 'update_ticket':return (d.routing?tg('Encaminha ao fluxo do responsável'):'')+d.fields.filter(f=>f.field).map(f=>tg(esc(lab(TICKET_F,f.field))+': '+esc(lab(TICKET_V[f.field]||[],f.value)||f.value))).join('')||miss('Escolha os campos');
 case 'update_contact':return d.fields.filter(f=>f.field).map(f=>`${esc(lab(CONTACT_F,f.field))} ← ${hv(f.value)||'?'}`).join('<br>')||miss('Escolha os campos');
 case 'update_company':return d.fields.filter(f=>f.field).map(f=>`${esc(lab(COMPANY_F,f.field))} ← ${hv(f.value)||'?'}`).join('<br>')||miss('Escolha os campos');
 case 'list_tickets':return `Até ${d.limit} chamados dos últimos ${d.days} dias${tg(`em <span class="var">${esc(d.variable)}</span>`)}`;
 case 'run_automation':return d.automation?`Roda <b>${esc(d.automation)}</b>`:miss('Escolha a automação');
 case 'save_survey_answer':return d.survey?`Pesquisa <b>${esc(lab(SURVEYS,d.survey))}</b>`:miss('Escolha a pesquisa');
 case 'set_variable':return d.name?`<span class="var">${esc(d.name)}</span> = ${hv(d.value)||'""'}`:miss('Dê um nome ao dado');
 case 'search_contact':case 'search_company':return d.query?`${esc(lab(SEARCH_F[n.t],d.field))} = ${hv(d.query)}${tg(`em <span class="var">${esc(d.variable)}</span>`)}`:miss('Informe a consulta');
 case 'create_company':return d.name?`Empresa <b>${hv(d.name)}</b>${d.associate?tg('liga ao contato'):''}`:miss('Informe o nome');
 case 'integration_action':return d.provider?`<b>${esc(INTEG[d.provider].n)}</b> · ${esc(IA_BY[d.action]?.n||'escolha a ação')}${d.variable?tg(`em <span class="var">${esc(d.variable)}</span>`):''}`:miss('Escolha a integração');
 case 'call_api':return d.endpoint?`<b>${esc(d.verb)}</b> ${esc(d.endpoint)}`:`<b>${esc(d.verb)}</b> ${miss('sem endereço')}`;
 case 'ai_agent':return d.agent?`Agente <b>${esc(d.agent)}</b>`:miss('Escolha o agente');
 case 'split':return 'Sorteia o caminho de cada conversa';
 case 'marketing':return `${esc(d.acao)}<br>${d.valor?`<b>${esc(d.valor)}</b>`:miss('Escolha o destino')}`;
 case 'note':return esc(d.text);}}
const lab=(arr,v)=>(arr.find(x=>x[0]===v)||[,''])[1];

/* ---------- render ---------- */
const ANN={start:'3',send_interactive_message:'4',marketing:'11'};
/* Pendências aparecem nos blocos só depois de tentar salvar o bloco (sair dele) ou ao testar/publicar o fluxo. */
let showAll=false;const tried=new Set();
const shownP=PR=>PR.filter(p=>showAll||(p.lv==='e'&&tried.has(p.n)));
const START_FLAG='<div class="nstart" title="A conversa começa por este bloco"><span class="nsp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><path d="M4 22V4"/><path d="M4 4h12l-2 4 2 4H4"/></svg>Começa aqui</span><i></i></div>';
function render(){const PR=shownP(validate());const used=new Set();
 $('#nodes').innerHTML=S.nodes.map(n=>{const it=ITEM[n.t];const er=errsOf(n.id,PR);
  let ann='';const a=ANN[n.t];if(a&&!used.has(a)){used.add(a);ann=` data-ann="${a}"`;}
  if(n.t==='note'&&!used.has('10n')){used.add('10n');ann=' data-ann="10"';}
  const wr=PR.filter(x=>x.n===n.id&&x.lv==='w');const lb=n.lb&&n.lb.t?n.lb:null;const cls=['nd',(er.length||wr.length)?'showerr':'',wr.length&&!er.length?'warnd':'',lb?'lbd':'',n.t==='note'?'note':'',n.t==='start'?'start':'',sel===n.id||msel.has(n.id)?'sel':'',er.length?'err':'',curNode===n.id?'cur':'',runCount[n.id]?'ran':''].join(' ');
  const badge=er.length?`<span class="badge e" title="${esc(er.map(x=>x.m).join(' · '))}">!</span>`:wr.length?`<span class="badge w" title="${esc(wr.map(x=>x.m).join(' · '))}">!</span>`:runCount[n.id]?`<span class="badge">${runCount[n.id]}</span>`:'';
  const os=outs(n);const oh=n.t==='note'?'':os.length?`<div class="outs">${os.map(o=>`<div class="out ${o.c||''}${o.x?' exc':''}" data-o="${o.k}" style="--ec:${eColor(n,o.k)}"><i></i><span class="ol" title="${esc(o.l)}">${esc(o.l)}</span><span class="port" data-n="${n.id}" data-o="${o.k}"></span></div>`).join('')}</div>`:`<div class="term">${n.t==='goto'?'Continua no outro fluxo':'Fim da conversa por aqui'}</div>`;
  const tb=n.t==='note'?'':`<div class="ntb"><button data-act="open" title="Configurar (duplo clique)" aria-label="Configurar">${IC_EDIT}</button><button data-act="run" title="Testar a partir daqui" aria-label="Testar a partir daqui"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></button>${n.t!=='start'?`<button data-act="dup" title="Duplicar: cria uma cópia deste bloco ao lado, com o mesmo conteúdo e sem ligações (Ctrl+D)" aria-label="Duplicar bloco">${IC_COPY}</button><button class="d" data-act="del" title="Excluir" aria-label="Excluir">${IC_DEL}</button>`:''}</div>`;
  return `<div class="${cls}" id="${n.id}" style="left:${n.x}px;top:${n.y}px;--cc:${it.c}${lb?`;--lc:${lb.c};--lci:${lbInk(lb.c)}`:''}"${ann}>${lb?`<div class="nlb" title="Etiqueta: ${esc(lb.t)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="12" height="12"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>${esc(lb.t)}</div>`:''}${n.t==='start'?START_FLAG:''}${n.t!=='start'&&n.t!=='note'?'<span class="port inp"></span>':''}${badge}${tb}
   <div class="nh">${n.t==='note'?'':ic(it.i,it.c)}<div style="flex:1;min-width:0">${n.t==="note"?"":`<span class="ty">${esc(it.n)}</span>`}<b>${esc(n.name)}</b></div></div>
   <div class="nb">${body(n)}</div>${oh}</div>`;}).join('');
 drawEdges();probUI(PR);mini();onb();}
function portXY(nid,ok){const el=document.getElementById(nid);const n=N(nid);if(!el)return null;
 if(ok===null)return{x:n.x,y:n.y+27};
 const p=el.querySelector(`.port[data-o="${CSS.escape(ok)}"]`);if(!p)return null;const r=p.parentElement;
 return{x:n.x+el.offsetWidth,y:n.y+(r.offsetParent===el?r.offsetTop:r.parentElement.offsetTop+r.offsetTop)+r.offsetHeight/2};}
const curve=(a,b)=>{const dx=Math.max(50,Math.abs(b.x-a.x)/2);return `M${a.x} ${a.y} C${a.x+dx} ${a.y},${b.x-dx} ${b.y},${b.x} ${b.y}`;};
/* Linhas: cada saída tem cor própria, ângulos retos e desvio de blocos.
   Cruzar é permitido; o roteamento (A* em grade) prefere o caminho curto com menos curvas. */
const EPAL=['#2f7d8c','#7a5ea8','#c27d1a','#3d8a5f','#b2577a','#4a6fa5','#8a6d3b'];
function eColor(n,ok){const oc=n.oc&&n.oc[ok];if(oc)return oc;const os=outs(n);const o=os.find(x=>x.k===ok);if(!o)return'#8b8f98';if(o.x)return'#d9822b';
 const nx=os.filter(x=>!x.x);if(nx.length===1)return'#5f6470';return EPAL[nx.indexOf(o)%EPAL.length];}
const OCP=[['#EA5556','Coral'],['#c27d1a','Mostarda'],['#3d8a5f','Verde'],['#2f7d8c','Petróleo'],['#4a6fa5','Azul'],['#7a5ea8','Roxo'],['#b2577a','Rosa'],['#3E3E3D','Grafite']];
function outColorsHTML(n){if(n.t==='note')return'';const os=outs(n);if(!os.length)return'';
 return `<div class="f occ"><div class="lb">Cor das linhas <small>opcional</small></div><div class="h" style="margin:0 0 8px">Escolha uma cor para cada saída. A linha que sai dela no mapa fica dessa cor.</div>${os.map(o=>{const cur=n.oc?.[o.k]||'';
  return `<div class="ocr"><span class="ocd" style="background:${eColor(n,o.k)}"></span><b title="${esc(o.l)}">${esc(o.l)}</b><div class="sw" role="radiogroup" aria-label="Cor da linha de ${esc(o.l)}"><button type="button" class="auto" data-oc="${esc(o.k)}" data-c="" role="radio" aria-checked="${!cur}" title="Automática">A</button>${OCP.map(([c,l])=>`<button type="button" data-oc="${esc(o.k)}" data-c="${c}" style="background:${c}" role="radio" aria-checked="${cur===c}" title="${l}" aria-label="${l}"></button>`).join('')}</div></div>`;}).join('')}</div>`;}
const RG=10;let lastRoute=new Map(),routeMs=0;
function elbow(a,b,B){if(b.x>a.x+40){const mx=Math.round((a.x+b.x)/2);return[a,{x:mx,y:a.y},{x:mx,y:b.y},b];}
 const yb=Math.max(...B.map(q=>q.y+q.h))+30;return[a,{x:a.x+20,y:a.y},{x:a.x+20,y:yb},{x:b.x-20,y:yb},{x:b.x-20,y:b.y},b];}
function routeAll(L,B){
 if(!L.length)return[];
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 B.forEach(q=>{x0=Math.min(x0,q.x);y0=Math.min(y0,q.y);x1=Math.max(x1,q.x+q.w);y1=Math.max(y1,q.y+q.h);});
 L.forEach(e=>{x0=Math.min(x0,e.a.x,e.b.x);x1=Math.max(x1,e.a.x,e.b.x);y0=Math.min(y0,e.a.y,e.b.y);y1=Math.max(y1,e.a.y,e.b.y);});
 x0=Math.floor((x0-160)/RG)*RG;y0=Math.floor((y0-160)/RG)*RG;
 const W=Math.ceil((x1+160-x0)/RG)+1,H=Math.ceil((y1+160-y0)/RG)+1,NC=W*H;
 if(NC>400000)return L.map(e=>elbow(e.a,e.b,B));
 const blk=new Uint8Array(NC),uH=new Uint8Array(NC),uV=new Uint8Array(NC),nr=new Uint8Array(NC);
 const cx=x=>Math.round((x-x0)/RG),cy=y=>Math.round((y-y0)/RG);
 B.forEach(q=>{const m=12;for(let gx=Math.max(0,Math.floor((q.x-m-x0)/RG));gx<=Math.min(W-1,Math.ceil((q.x+q.w+m-x0)/RG));gx++)for(let gy=Math.max(0,Math.floor((q.y-m-y0)/RG));gy<=Math.min(H-1,Math.ceil((q.y+q.h+m-y0)/RG));gy++)blk[gy*W+gx]=1;});
 const NS=NC*4,g=new Float32Array(NS),par=new Int32Array(NS),stamp=new Uint32Array(NS),closed=new Uint32Array(NS);let run=0;
 const DX=[1,0,-1,0],DY=[0,1,0,-1];
 return L.map(e=>{run++;
  const sx=cx(e.a.x+22),sy=cy(e.a.y),tx=cx(e.b.x-22),ty=cy(e.b.y);
  if(sx<0||sy<0||tx<0||ty<0||sx>=W||tx>=W||sy>=H||ty>=H)return elbow(e.a,e.b,B);
  const sc=sy*W+sx,tc=ty*W+tx,keep=[blk[sc],blk[tc]];blk[sc]=0;blk[tc]=0;
  // heap simples
  const hp=[],hf=[];const push=(st,f)=>{hp.push(st);hf.push(f);let k=hp.length-1;while(k){const p=(k-1)>>1;if(hf[p]<=hf[k])break;[hp[p],hp[k]]=[hp[k],hp[p]];[hf[p],hf[k]]=[hf[k],hf[p]];k=p;}};
  const pop=()=>{const top=hp[0];const ls=hp.pop(),lf=hf.pop();if(hp.length){hp[0]=ls;hf[0]=lf;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<hp.length&&hf[l]<hf[m])m=l;if(r<hp.length&&hf[r]<hf[m])m=r;if(m===k)break;[hp[m],hp[k]]=[hp[k],hp[m]];[hf[m],hf[k]]=[hf[k],hf[m]];k=m;}}return top;};
  const st0=sc*4;g[st0]=0;stamp[st0]=run;par[st0]=-1;push(st0,Math.abs(sx-tx)+Math.abs(sy-ty));
  let goal=-1,n=0;
  while(hp.length&&n++<250000){const st=pop();if(closed[st]===run)continue;closed[st]=run;const c=st>>2,d=st&3;
   if(c===tc){goal=st;break;}
   const x=c%W,y=(c-x)/W;
   for(let nd=0;nd<4;nd++){if(nd===((d+2)&3))continue;const nx=x+DX[nd],ny=y+DY[nd];if(nx<0||ny<0||nx>=W||ny>=H)continue;const nc=ny*W+nx;if(blk[nc])continue;
    const hz=nd===0||nd===2;let cost=1+(nd!==d?14:0);
    if(hz?uH[nc]:uV[nc])cost+=1;
    if(nc===tc&&nd!==0)cost+=20;
    const ns=nc*4+nd,ng=g[st]+cost;if(stamp[ns]===run&&ng>=g[ns])continue;stamp[ns]=run;g[ns]=ng;par[ns]=st;push(ns,ng+Math.abs(nx-tx)+Math.abs(ny-ty));}}
  blk[sc]=keep[0];blk[tc]=keep[1];
  if(goal<0)return elbow(e.a,e.b,B);
  const cells=[];for(let st=goal;st>=0;st=par[st])cells.push(st>>2);cells.reverse();
  for(let k=0;k<cells.length;k++){const c=cells[k],x=c%W,y=(c-x)/W;
   if(k)(cells[k-1]===c-1||cells[k-1]===c+1?uH:uV)[c]=1;
   if(k<cells.length-1)(cells[k+1]===c-1||cells[k+1]===c+1?uH:uV)[c]=1;
   for(const [ox,oy] of [[1,0],[-1,0],[0,1],[0,-1]]){const qx=x+ox,qy=y+oy;if(qx>=0&&qy>=0&&qx<W&&qy<H)nr[qy*W+qx]=1;}}
  let pts=cells.map(c=>({x:x0+(c%W)*RG,y:y0+Math.floor(c/W)*RG}));
  if(pts.every(q=>q.y===pts[0].y)&&e.a.y!==e.b.y){const mx=pts[Math.floor(pts.length/2)].x;pts=[{x:mx,y:e.a.y},{x:mx,y:e.b.y}];}
  else{const y0s=pts[0].y;for(let k=0;k<pts.length&&pts[k].y===y0s;k++)pts[k].y=e.a.y;
   const y1s=pts[pts.length-1].y;for(let k=pts.length-1;k>=0&&pts[k].y===y1s;k--)pts[k].y=e.b.y;}
  return [e.a,...pts,e.b];});}
function simplify(P){const o=[P[0]];for(let k=1;k<P.length;k++){const q=P[k],l=o[o.length-1];if(q.x===l.x&&q.y===l.y)continue;
  if(o.length>1){const m=o[o.length-2];if((m.x===l.x&&l.x===q.x)||(m.y===l.y&&l.y===q.y)){o[o.length-1]=q;continue;}}o.push(q);}return o;}
function pathD(P){let d=`M${P[0].x} ${P[0].y}`;for(let k=1;k<P.length-1;k++){const a=P[k-1],c=P[k],b=P[k+1];
  const r=Math.min(8,Math.hypot(c.x-a.x,c.y-a.y)/2,Math.hypot(b.x-c.x,b.y-c.y)/2);
  const ux=Math.sign(c.x-a.x),uy=Math.sign(c.y-a.y),vx=Math.sign(b.x-c.x),vy=Math.sign(b.y-c.y);
  d+=` L${c.x-ux*r} ${c.y-uy*r} Q${c.x} ${c.y} ${c.x+vx*r} ${c.y+vy*r}`;}
 const z=P[P.length-1];return d+` L${z.x} ${z.y}`;}
function midOf(P){let T=0;for(let k=1;k<P.length;k++)T+=Math.abs(P[k].x-P[k-1].x)+Math.abs(P[k].y-P[k-1].y);let h=T/2;
 for(let k=1;k<P.length;k++){const L=Math.abs(P[k].x-P[k-1].x)+Math.abs(P[k].y-P[k-1].y);if(h<=L){const t=L?h/L:0;return{x:P[k-1].x+(P[k].x-P[k-1].x)*t,y:P[k-1].y+(P[k].y-P[k-1].y)*t};}h-=L;}return P[0];}
function drawEdges(fast){let pl='';let first=true;
 const B=S.nodes.map(n=>{const el=document.getElementById(n.id);return el?{id:n.id,x:n.x,y:n.y,w:el.offsetWidth,h:el.offsetHeight}:null;}).filter(Boolean);
 const L=[];S.edges.forEach((e,i)=>{const a=portXY(e.f,e.o),b=portXY(e.t,null);if(!a||!b)return;L.push({e,i,a,b,k:e.f+'|'+e.o+'|'+e.t});});
 // entradas: cada linha que chega ganha a sua altura na lateral do bloco
 const inc={};L.forEach(x=>(inc[x.e.t]=inc[x.e.t]||[]).push(x));
 Object.entries(inc).forEach(([t,a])=>{const bx=B.find(q=>q.id===t);a.sort((p,q)=>p.a.y-q.a.y||p.a.x-q.a.x);
  const top=bx.y+18,bot=bx.y+Math.max(30,bx.h-14),st=a.length>1?Math.min(14,(bot-top)/(a.length-1)):0;
  a.forEach((x,k)=>{x.b={x:x.b.x,y:Math.round(top+(a.length>1?k*st:9))};});});
 L.sort((p,q)=>(Math.abs(p.b.x-p.a.x)+Math.abs(p.b.y-p.a.y))-(Math.abs(q.b.x-q.a.x)+Math.abs(q.b.y-q.a.y)));
 let R;if(fast&&routeMs>30){const mv=drag&&drag.id;R=L.map(x=>{const o=lastRoute.get(x.k);return(!o||x.e.f===mv||x.e.t===mv)?elbow(x.a,x.b,B):o;});}
 else{const t0=performance.now();R=routeAll(L,B);routeMs=performance.now()-t0;lastRoute=new Map(L.map((x,k)=>[x.k,R[k]]));}
 const cols=new Set();let h='';
 L.forEach((x,k)=>{const P=simplify(R[k]),n=N(x.e.f),c=eColor(n,x.e.o),ex=outs(n).find(o=>o.k===x.e.o)?.x;cols.add(c);const d=pathD(P);
  const ek=x.e.f+'|'+x.e.o;h+=`<g class="e${selE===ek?' esel':''}" data-f="${x.e.f}" data-o="${esc(x.e.o)}" data-t="${x.e.t}" data-ek="${esc(ek)}"><path class="hit" d="${d}"/><path class="halo" d="${d}"/><path class="ln${ex?' exc':''}${ranEdges.has(x.e.f+'|'+x.e.o)?' ran':''}" d="${d}" style="stroke:${c}" marker-end="url(#ar${c.slice(1)})"/></g>`;
  const m=midOf(P);pl+=`<button class="plus" style="left:${m.x}px;top:${m.y}px" data-e="${x.i}" data-from="${x.e.f}" data-to="${x.e.t}" title="Inserir bloco aqui" aria-label="Inserir bloco nesta conexão" data-ek="${esc(ek)}"${first?' data-ann="2"':''}>+</button><button class="edel" style="left:${m.x+26}px;top:${m.y}px" data-ek="${esc(ek)}" title="Remover ligação (Delete)" aria-label="Remover esta ligação"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="11" height="11"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;first=false;});
 cols.add('#16a34a');
 const defs='<defs>'+[...cols].map(c=>`<marker id="ar${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 1L10 5L0 9z" style="fill:${c};stroke:none"/></marker>`).join('')+'</defs>';
 S.nodes.forEach(n=>{if(n.t==='note')return;outs(n).forEach(o=>{if(S.edges.some(e=>e.f===n.id&&e.o===o.k))return;const a=portXY(n.id,o.k);if(!a)return;
  pl+=`<button class="plus free" style="left:${a.x+30}px;top:${a.y}px;--ec:${eColor(n,o.k)}" data-fn="${n.id}" data-fo="${o.k}" data-from="${n.id}" title="Continuar a partir de “${esc(o.l)}”" aria-label="Adicionar bloco depois de ${esc(o.l)}">+</button>`;});});
 $('#edges').innerHTML=defs+h+'<path id="tmpE" class="tmp" d=""/>';
 $$('#nodes .plus,#nodes .edel').forEach(x=>x.remove());$('#nodes').insertAdjacentHTML('beforeend',pl);plusVis();}
let hov=null,hovO=null,hovE=null,selE=null;
/* Linhas: passar o mouse mostra “+” (inserir bloco) e “✕” (remover). Clicar seleciona; Delete remove. */
function edgeVis(){$$('#edges g.e').forEach(g=>{g.classList.toggle('eh',g.dataset.ek===hovE);g.classList.toggle('esel',g.dataset.ek===selE);});
 $$('#nodes .edel').forEach(b=>b.classList.toggle('on',!testing&&(b.dataset.ek===hovE||b.dataset.ek===selE)));
 $$('#nodes .plus[data-ek]').forEach(b=>{if(!testing&&(b.dataset.ek===hovE||b.dataset.ek===selE))b.classList.add('on');});}
function selEdge(ek){selE=ek;if(ek&&sel){sel=null;side();}if(ek&&msel.size)clearMsel();plusVis();}
function delEdge(ek){const [f,o]=ek.split('|');const e=S.edges.find(x=>x.f===f&&x.o===o);if(!e)return;const from=N(f),to=N(e.t);const ol=outs(from).find(x=>x.k===o)?.l||'';
 ask('Remover esta ligação?',`“${from.name}”${ol&&outs(from).length>1?` (saída “${ol}”)`:''} deixará de ir para “${to?.name||'?'}”. Dá para desfazer com Ctrl+Z.`,'Remover').then(ok=>{if(!ok)return;commit();S.edges=S.edges.filter(x=>x!==e);selE=null;hovE=null;render();toast('Ligação removida · Ctrl+Z desfaz');});}

function plusVis(){queueMicrotask(edgeVis);const act=hov||sel;$$('#edges .e').forEach(g=>{const f=g.dataset.f,t=g.dataset.t;const on=!!act&&(hov&&hovO?f===hov&&g.dataset.o===hovO:f===act||t===act);g.classList.toggle('hl',on);g.classList.toggle('dim',!!act&&!on&&!testing);});$$('#nodes .plus').forEach(p=>p.classList.toggle('on',!testing&&!!(hov||sel)&&(p.dataset.from===hov||p.dataset.to===hov||p.dataset.from===sel)));}
function applyView(){$('#world').style.transform=`translate(${view.x}px,${view.y}px) scale(${view.k})`;$('#zl').textContent=Math.round(view.k*100)+'%';mini();}
function bounds(){const xs=S.nodes.map(n=>n.t==='start'?n.x-150:n.x),ys=S.nodes.map(n=>n.y);const hs=S.nodes.map(n=>(document.getElementById(n.id)?.offsetHeight||150));
 return{x0:Math.min(...xs),y0:Math.min(...ys),x1:Math.max(...xs)+290,y1:Math.max(...S.nodes.map((n,i)=>n.y+hs[i]))};}
let fitted=false;
function freeSpot(x,y,vert){const hit=(a,b)=>S.nodes.some(n=>{const e=document.getElementById(n.id);const w=e?e.offsetWidth:260,h=e?e.offsetHeight:120;return a<n.x+w+24&&a+260+24>n.x&&b<n.y+h+24&&b+320+24>n.y;});for(let r=0;r<60;r++)for(const [dx,dy] of (vert?[[0,1],[0,-1]]:[[0,1],[1,0],[0,-1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]])){const a=Math.round(x+dx*r*70),b=Math.round(y+dy*r*70);if(!hit(a,b))return{mode:"free",x:a,y:b};}return{mode:"free",x:Math.round(x),y:Math.round(y)};}
function homeView(){const cv=$('#cv').getBoundingClientRect();if(!cv.width)return;fitted=true;const b=bounds();let k=Math.min(1,(cv.width-60)/(b.x1-b.x0),(cv.height-60)/(b.y1-b.y0));
 if(k>=.6){fit();return;}k=.72;const st=S.nodes.find(n=>n.t==='start')||S.nodes[0];view.k=k;view.x=40-b.x0*k;view.y=cv.height/2-(st.y+60)*k;applyView();}
function fit(){const cv=$('#cv').getBoundingClientRect();if(!cv.width)return;fitted=true;const b=bounds();const k=Math.min(1.05,Math.max(.2,Math.min((cv.width-60)/(b.x1-b.x0),(cv.height-60)/(b.y1-b.y0))));
 view.k=k;view.x=(cv.width-(b.x1-b.x0)*k)/2-b.x0*k;view.y=(cv.height-(b.y1-b.y0)*k)/2-b.y0*k;applyView();}
/* Minimapa: clicar ou arrastar nele move o mapa inteiro até aquele ponto. */
let miniT=null;
function miniGo(e){if(!miniT)return;const m=$('#mini').getBoundingClientRect(),c=$('#cv').getBoundingClientRect();
 const wx=miniT.b.x0+((e.clientX-m.left)-miniT.pad)/miniT.s,wy=miniT.b.y0+((e.clientY-m.top)-miniT.pad)/miniT.s;
 view.x=c.width/2-wx*view.k;view.y=c.height/2-wy*view.k;applyView();}
function mini(){const m=$('#mini');if(!S.nodes.length)return;const b=bounds();const W=160,H=96,pad=8;const s=Math.min((W-2*pad)/(b.x1-b.x0),(H-2*pad)/(b.y1-b.y0));
 const tx=x=>pad+(x-b.x0)*s,ty=y=>pad+(y-b.y0)*s;miniT={b,s,pad};const PR=shownP(validate());
 let h=S.nodes.map(n=>{const el=document.getElementById(n.id);const hh=(el?.offsetHeight||120)*s;const col=errsOf(n.id,PR).length?'#dc2626':runCount[n.id]?'#16a34a':n.lb&&n.lb.t?n.lb.c:n.t==='note'?'#facc15':(ITEM[n.t]?.c||'#999');
  return `<rect x="${tx(n.x)}" y="${ty(n.y)}" width="${270*s}" height="${hh}" rx="2" fill="${col}" opacity=".55"/>`;}).join('');
 const cv=$('#cv').getBoundingClientRect();const vx=-view.x/view.k,vy=-view.y/view.k,vw=cv.width/view.k,vh=cv.height/view.k;
 h+=`<rect x="${tx(vx)}" y="${ty(vy)}" width="${vw*s}" height="${vh*s}" fill="none" stroke="#EA5556" stroke-width="1.5"/>`;m.innerHTML=h;}
$('#mini').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const m=$('#mini');m.setPointerCapture(e.pointerId);m.classList.add('drag');miniGo(e);
 const mv=ev=>miniGo(ev),up=()=>{m.classList.remove('drag');m.removeEventListener('pointermove',mv);m.removeEventListener('pointerup',up);m.removeEventListener('pointercancel',up);};
 m.addEventListener('pointermove',mv);m.addEventListener('pointerup',up);m.addEventListener('pointercancel',up);});
/* Fluxo vazio (só o Início, além de notas): o Início fica escondido e aparece só o "Por onde começar?".
   O primeiro bloco adicionado é ligado ao Início automaticamente. */
const flowEmpty=()=>S.nodes.filter(n=>n.t!=='note').length===1;
function onb(){const o=$('#onb');const only=flowEmpty()&&!testing;cv.classList.toggle('isempty',only);
 o.innerHTML=only?`<div class="onb"><div class="onbi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><h3>Por onde começar?</h3><p>Adicione o primeiro bloco. Ele é a primeira coisa que o cliente recebe quando a conversa começa, por exemplo uma mensagem de boas-vindas.</p><div class="row"><button class="btn pri" id="onbAdd">Adicionar o primeiro bloco</button><button class="btn" id="onbTpl">Começar de um modelo</button></div><small class="onbk">Atalho: aperte <kbd>Tab</kbd> ou arraste um bloco da lista para cá</small></div>`:'';}

/* ---------- problemas ---------- */
function probUI(PR){PR=validate();const e=PR.filter(x=>x.lv==='e').length,w=PR.length-e;const n=$('#probN');n.textContent=e||w||'✓';n.className='n'+(e?'':w?' w':' z')+(!showAll&&PR.length?' quiet':'');
 $('#pubBtn').setAttribute('aria-disabled',e?'true':'false');$('#pubBtn').title=e?`Corrija ${e} erro(s) para publicar`:'Publicar esta versão';
 const by=new Map();PR.forEach(p=>{if(!N(p.n))return;if(!by.has(p.n))by.set(p.n,[]);by.get(p.n).push(p);});
 const grp=[...by.entries()].sort((x,y)=>(y[1].some(p=>p.lv==='e')-x[1].some(p=>p.lv==='e'))||S.nodes.findIndex(n=>n.id===x[0])-S.nodes.findIndex(n=>n.id===y[0]));
 const row=(id,ps)=>{const n=N(id),it=ITEM[n.t]||{},hasE=ps.some(p=>p.lv==='e');
  return `<div class="pgrp" data-q="${esc((n.name+' '+(it.n||'')+' '+ps.map(p=>p.m).join(' ')).toLowerCase())}"><button type="button" class="pgh" data-go="${id}" data-m="${esc(ps[0].m)}">${it.i?ic(it.i,it.c):''}<span><b>${esc(n.name)}</b>${it.n&&it.n!==n.name?`<small>${esc(it.n)}</small>`:''}</span><em class="${hasE?'e':'w'}">${hasE?'Erro':'Aviso'}</em></button>
   <ul>${ps.map(p=>`<li class="${p.lv}" data-go="${id}" data-m="${esc(p.m)}">${esc(p.m)}</li>`).join('')}</ul></div>`;};
 $('#probPop').innerHTML=`<div class="phd"><h4>${PR.length?`${by.size} bloco${by.size!==1?'s':''} com pendência`:'Nenhuma pendência'}</h4>${PR.length?`<div class="pct"><span class="e">${e} erro${e!==1?'s':''}</span><span class="w">${w} aviso${w!==1?'s':''}</span></div>`:''}`
  +(by.size>4?'<div class="srch sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="probQ" placeholder="Buscar bloco ou problema" aria-label="Buscar problema"></div>':'')+'</div>'
  +`<div class="pbody">${PR.length?grp.map(([id,ps])=>row(id,ps)).join(''):'<p class="pok">Tudo certo para publicar.</p>'}</div>`
  +`<div class="pft"><b>Erro</b> impede publicar. <b>Aviso</b> não impede, mas a conversa pode parar no meio. Clique num item para ir até o bloco.</div>`;}
const LBG=[
 ['Vivas',[['#EA5556','Coral'],['#e0712c','Laranja'],['#c27d1a','Mostarda'],['#3d8a5f','Verde'],['#2f7d8c','Petróleo'],['#4a6fa5','Azul'],['#7a5ea8','Roxo'],['#c2477f','Rosa']]],
 ['Claras',[['#f6c9c9','Coral claro'],['#f8d7b8','Pêssego'],['#f3e2a6','Amarelo claro'],['#c9e6d2','Verde claro'],['#c3e2e6','Água'],['#cad8ef','Azul claro'],['#ddd1ef','Lilás'],['#f1cfe0','Rosa claro']]],
 ['Escuras',[['#9e2f30','Vinho'],['#8a4a14','Caramelo'],['#6e5a12','Oliva'],['#1f5c3d','Verde escuro'],['#1b4f59','Petróleo escuro'],['#26406b','Azul-marinho'],['#4b3570','Roxo escuro'],['#7a2450','Ameixa']]],
 ['Neutras',[['#3E3E3D','Grafite'],['#5f5f5c','Chumbo'],['#8a8a87','Cinza'],['#b5b5b1','Cinza claro'],['#dcdcd8','Gelo'],['#8b7a66','Areia'],['#6b5d52','Café'],['#1f1f1e','Preto']]]];
const LBC=LBG.flatMap(g=>g[1]);
const lbName=c=>(LBC.find(x=>x[0]===c)||[c,'Personalizada'])[1];
/* texto escuro em cores claras, branco nas demais */
const lbInk=c=>{const h=c.replace('#','');const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.45?'#1f1f1e':'#fff';};
function focusNode(id){const n=N(id);const cv=$('#cv').getBoundingClientRect();view.k=Math.max(view.k,.8);view.x=cv.width/2-(n.x+135)*view.k;view.y=cv.height/2-(n.y+80)*view.k;applyView();select(id);}

/* ---------- paleta ---------- */
const match=(x,q)=>!q||(x.n+' '+x.d+' '+x.w+' '+x.a).toLowerCase().includes(q);
const itBtn=(x,extra='')=>`<button class="it${extra}" draggable="true" data-k="${x.k}" title="${esc(x.d)}">${ic(x.i,GC[x.g])}<div><b>${esc(x.n)}</b><span>${esc(x.d)}</span></div>${x.g==='prop'?'<span class="tag">novo</span>':''}</button>`;
function palette(q=''){q=q.trim().toLowerCase();
 let h='';GROUPS.forEach(([g,gn,c,gi,gd])=>{const f=ITEMS.filter(x=>x.g===g&&match(x,q));if(!f.length)return;const cl=!q&&collapsed.has(g);
  h+=`<div class="grp${cl?' closed':''}"><button data-grp="${g}" aria-expanded="${!cl}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg><span class="gico" style="background:${c}">${svg(gi)}</span><span class="gtx"><b>${esc(gn)}</b><small>${esc(gd)}</small></span><em>${f.length}</em></button><div class="gl">${f.map(x=>itBtn(x)).join('')}</div></div>`;});
 $('#palList').innerHTML=h||'<p class="tip">Nada encontrado. Tente “pergunta”, “botão”, “atendente”, “pedido” ou “API”.</p>';
 if(!q)$('#palList').insertAdjacentHTML('beforeend','<p class="tip">Clique para ligar ao bloco selecionado, ou arraste para qualquer ponto do canvas.</p>');}
$('#palQ').addEventListener('input',e=>palette(e.target.value));
$('#palQ').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#palList [data-k]')?.click();}else if(e.key==='Escape'){e.stopPropagation();closePal();}});
$('#palX').onclick=closePal;
$('#palList').addEventListener('click',e=>{const g=e.target.closest('[data-grp]');if(g){const k=g.dataset.grp;collapsed.has(k)?collapsed.delete(k):collapsed.add(k);palette($('#palQ').value);return;}
 const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;const c0=palCtx;closePal();if(c0){insert(k,c0);return;}
 const s=sel&&N(sel);if(s&&s.t!=='note'){const fo=outs(s).find(o=>!S.edges.some(x=>x.f===s.id&&x.o===o.k));if(fo){insert(k,{mode:'out',n:s.id,o:fo.k});return;}}
 const st=S.nodes.find(n=>n.t==='start');if(st&&!S.edges.some(x=>x.f===st.id)){insert(k,{mode:'out',n:st.id,o:'next'});return;}
 const cvr=cv.getBoundingClientRect();const p=toW(cvr.left+cvr.width/2,cvr.top+cvr.height/2);insert(k,freeSpot(p.x-135,p.y-60));});
$('#palList').addEventListener('dragstart',e=>{const b=e.target.closest('[data-k]');if(b)e.dataTransfer.setData('text/plain',b.dataset.k);});

/* ---------- inserir bloco ---------- */
function mk(k,x,y){const it=ITEM[k];return{id:nid(),t:k,x,y,name:it.n,d:DEF(k)};}
function firstOut(n){return outs(n).find(o=>!o.x)||outs(n)[0];}
function shiftAfter(x,dx){S.nodes.forEach(n=>{if(n.x>=x)n.x+=dx;});}
function insert(k,ctx){commit();let n;
 if(ctx.mode==='edge'){const e=S.edges[ctx.i];const b=N(e.t);shiftAfter(b.x,320);n=mk(k,b.x-320,b.y);S.nodes.push(n);
  e.t=n.id;const fo=k==='note'?null:firstOut(n);if(fo)S.edges.push({f:n.id,o:fo.k,t:b.id});}
 else if(ctx.mode==='out'){const a=N(ctx.n);const p=portXY(a.id,ctx.o);const q=freeSpot(a.x+330,(p?p.y:a.y)-28,true);n=mk(k,q.x,q.y);S.nodes.push(n);if(k!=='note')S.edges.push({f:a.id,o:ctx.o,t:n.id});}
 else{n=mk(k,ctx.x,ctx.y);S.nodes.push(n);}
 render();select(n.id);if(k!=='note')$('#side').classList.add('mob');toast(`“${ITEM[k].n}” adicionado`);}

/* ---------- busca rápida ---------- */
let qaCtx=null,qaIdx=0;
let palCtx=null;
/* Todo seletor usa o componente do design system (nunca a lista nativa do navegador); com 5 ou mais itens ganha busca.
   O <select> original continua por trás e recebe o valor. */
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>';
function enhanceSelects(){$$('select:not([data-ss])').forEach(sl=>{sl.dataset.ss='1';sl.classList.add('ss-hid');
 const b=document.createElement('button');b.type='button';b.className='ssb';b.setAttribute('aria-haspopup','listbox');if(sl.getAttribute('aria-label'))b.setAttribute('aria-label',sl.getAttribute('aria-label'));
 const upd=()=>{const o=sl.options[sl.selectedIndex];b.innerHTML=`<span class="${o&&o.value===''?'ph':''}">${esc(o?o.text:'Escolher')}</span>${CHEV}`;};upd();sl.addEventListener('change',upd);sl.after(b);
 b.addEventListener('click',e=>{e.stopPropagation();openSS(sl,b);});});}
function openSS(sl,b){let pp=$('#ssPop');if(!pp){pp=document.createElement('div');pp.id='ssPop';pp.className='sspop';document.body.appendChild(pp);}
 const items=[];[...sl.children].forEach(c=>{if(c.tagName==='OPTGROUP'){items.push({g:c.label});[...c.children].forEach(o=>items.push({v:o.value,t:o.text}));}else items.push({v:c.value,t:c.text});});
 const list=q=>{let h='',g=null;const ql=q.toLowerCase();items.forEach(x=>{if(x.g!==undefined){g=x.g;return;}if(ql&&!x.t.toLowerCase().includes(ql))return;if(g){h+=`<div class="g">${esc(g)}</div>`;g=null;}h+=`<button type="button" data-v="${esc(x.v)}" class="${x.v===sl.value?'on':''}">${esc(x.t)}</button>`;});return h||'<div class="g">Nada encontrado</div>';};
 const many=items.filter(x=>x.g===undefined).length>=5;pp.innerHTML=`${many?'<div class="srch sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input placeholder="Buscar" aria-label="Buscar na lista"></div>':''}<div class="ssl" role="listbox">${list('')}</div>`;
 const r=b.getBoundingClientRect();pp.style.width=Math.max(260,r.width)+'px';pp.style.left=Math.min(r.left,innerWidth-Math.max(260,r.width)-8)+'px';
 const below=innerHeight-r.bottom>340;pp.style.top=below?(r.bottom+4)+'px':'auto';pp.style.bottom=below?'auto':(innerHeight-r.top+4)+'px';pp.classList.add('on');
 const inp=pp.querySelector('input');if(inp)inp.oninput=()=>{pp.querySelector('.ssl').innerHTML=list(inp.value);};
 const pick=v=>{sl.value=v;sl.dispatchEvent(new Event('input',{bubbles:true}));sl.dispatchEvent(new Event('change',{bubbles:true}));pp.classList.remove('on');b.focus();};
 pp.onkeydown=e=>{const bs=[...pp.querySelectorAll('.ssl [data-v]')];let i=bs.indexOf(document.activeElement);
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();i=e.key==='ArrowDown'?Math.min(bs.length-1,i+1):Math.max(0,i-1);bs[i]?.focus();}
  else if(e.key==='Enter'&&i>=0){e.preventDefault();pick(bs[i].dataset.v);}
  else if(e.key==='Escape'){e.stopPropagation();pp.classList.toggle('on',false);b.focus();}};
 if(inp)inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const f=pp.querySelector('.ssl [data-v]');if(f)pick(f.dataset.v);}else if(e.key==='Escape'){e.stopPropagation();pp.classList.remove('on');b.focus();}};
 pp.onmousedown=e=>{const o=e.target.closest('[data-v]');if(o){e.preventDefault();pick(o.dataset.v);}};
 setTimeout(()=>(inp||pp.querySelector('.ssl .on')||pp.querySelector('.ssl [data-v]'))?.focus(),0);}
document.addEventListener('mousedown',e=>{const pp=$('#ssPop');if(pp&&!e.target.closest('#ssPop')&&!e.target.closest('.ssb'))pp.classList.remove('on');},true);
new MutationObserver(()=>{enhanceSelects();enhanceRte();}).observe(document.body,{childList:true,subtree:true});enhanceSelects();
/* Leva até o bloco do erro: centraliza, abre a janela, destaca a mensagem e o campo ou a saída com problema. */
function showProblem(id,m){focusNode(id);const el=document.getElementById(id);if(el){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');}
 const ml=(m||'').toLowerCase();
 if(el)el.querySelectorAll('.out').forEach(o=>{const l=o.querySelector('.ol')?.textContent.toLowerCase();if(l&&ml.includes(l)){o.classList.add('hit');setTimeout(()=>o.classList.remove('hit'),4000);}});
 openNode(id);
 setTimeout(()=>{const sd=$('#side');const al=[...sd.querySelectorAll('.alert')];const a=al.find(x=>x.textContent.trim()===m)||al.find(x=>ml&&x.textContent.toLowerCase().includes(ml.slice(0,20)))||al[0];
  if(a){a.classList.add('hit');a.insertAdjacentHTML('afterbegin','<b class="here">Este é o problema</b>');}
  let f=null;sd.querySelectorAll('.f').forEach(x=>{if(f)return;const l=x.querySelector('.lb')?.childNodes[0]?.textContent?.trim().toLowerCase();if(l&&l.length>2&&ml.includes(l))f=x;});
  if(!f){const words=ml.split(/[^a-zà-ú0-9]+/).filter(w=>w.length>4);sd.querySelectorAll('.f').forEach(x=>{if(f)return;const l=(x.querySelector('.lb')?.textContent||'').toLowerCase();if(words.some(w=>l.includes(w)))f=x;});}
  if(!f)sd.querySelectorAll('.f:not(.lbf)').forEach(x=>{if(f)return;const i=x.querySelector('textarea.ss-hid,input[data-k]:not([type=checkbox]),textarea[data-k],select[data-k]');if(i&&!String(i.value).trim())f=x;});
  if(f){f.classList.add('hit');f.scrollIntoView({block:'center',behavior:'smooth'});const i=f.querySelector('.rte,input:not(.ss-hid),textarea:not(.ss-hid),.ssb');i?.focus();}
  else a?.scrollIntoView({block:'nearest',behavior:'smooth'});},120);}
addEventListener('keydown',e=>{if(e.key==='Escape'&&msel.size&&!$('#cfMod').classList.contains('on'))clearMsel();});
function openPal(ctx,label){palCtx=ctx||null;collapsed=new Set(GROUPS.map(g=>g[0]));document.body.classList.add('palon');$('#palCtx').textContent=label||'Clique para adicionar ou arraste para o canvas';$('.pal').classList.add('on');$('#palQ').value='';palette('');$('#palList').scrollTop=0;setTimeout(()=>$('#palQ').focus(),0);}
function closePal(){$('.pal').classList.remove('on');document.body.classList.remove('palon');palCtx=null;}
function openQA(ctx,sx,sy,label){openPal(ctx,label);}
function qaItems(){const q=$('#qaQ').value.trim().toLowerCase();return ITEMS.filter(x=>match(x,q));}
function qaList(){const it=qaItems();qaIdx=Math.min(qaIdx,Math.max(0,it.length-1));let last='',h='';
 it.forEach((x,i)=>{if(x.g!==last){last=x.g;h+=`<div class="cat">${esc(GROUPS.find(g=>g[0]===x.g)[1])}</div>`;}h+=itBtn(x,i===qaIdx?' act':'');});
 $('#qaL').innerHTML=h||'<p class="tip">Nenhum bloco com esse nome.</p>';$('#qaL .act')?.scrollIntoView({block:'nearest'});}
function closeQA(){$('#qa').classList.remove('on');qaCtx=null;}
$('#qaQ').addEventListener('input',()=>{qaIdx=0;qaList();});
$('#qaQ').addEventListener('keydown',e=>{const it=qaItems();if(e.key==='ArrowDown'){qaIdx=Math.min(qaIdx+1,it.length-1);qaList();e.preventDefault();}else if(e.key==='ArrowUp'){qaIdx=Math.max(qaIdx-1,0);qaList();e.preventDefault();}else if(e.key==='Enter'&&it[qaIdx]){const c=qaCtx;closeQA();insert(it[qaIdx].k,c);}else if(e.key==='Escape')closeQA();});
$('#qaL').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const c=qaCtx;closeQA();insert(b.dataset.k,c);});
document.addEventListener('mousedown',e=>{if(!e.target.closest('#qa')&&!e.target.closest('.plus')&&!e.target.closest('#onbAdd'))closeQA();
 if(!e.target.closest('.pal')&&!e.target.closest('.plus')&&!e.target.closest('#onbAdd')&&!e.target.closest('#addBtn')&&!e.target.closest('.port'))closePal();
 for(const [b,p] of [['#probBtn','#probPop'],['#moreBtn','#morePop'],['#tidyBtn','#tidyPop']])if(!e.target.closest(b)&&!e.target.closest(p))$(p).classList.remove('on');
 if(!e.target.closest('#ac')&&!e.target.closest('[data-vt]')&&!e.target.closest('[data-vp]'))$('#ac').classList.remove('on');});

/* ---------- canvas ---------- */
const cv=$('#cv');let drag=null;
const toW=(cx,cy)=>{const r=cv.getBoundingClientRect();return{x:(cx-r.left-view.x)/view.k,y:(cy-r.top-view.y)/view.k};};
cv.addEventListener('pointerdown',e=>{
 if((spaceDown||e.button===1)&&!e.target.closest('.ctl,#mini')){e.preventDefault();drag={m:'pan',sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y,moved:false};cv.classList.add('pan');return;}
 if(e.target.closest('.plus')||e.target.closest('.edel')||e.target.closest('.onb')||e.target.closest('.ntb'))return;
 {const g=e.target.closest('#edges g.e');if(g&&!testing){selEdge(g.dataset.ek);e.preventDefault();return;}}
 if(selE){selE=null;edgeVis();}
 const port=e.target.closest('.port[data-o]');
 if(port){drag={m:'link',n:port.dataset.n,o:port.dataset.o};e.preventDefault();return;}
 const nd=e.target.closest('.nd');
 if(nd&&(e.shiftKey||e.metaKey||e.ctrlKey)&&!testing){if(!msel.size&&sel&&sel!==nd.id)msel.add(sel);msel.has(nd.id)?msel.delete(nd.id):msel.add(nd.id);if(sel){sel=null;side();}
  if(msel.size===1){const only=[...msel][0];msel.clear();select(only);}else paintSel();e.preventDefault();return;}
 if(nd&&msel.size>1&&msel.has(nd.id)){const p=toW(e.clientX,e.clientY);drag={m:'group',sx:p.x,sy:p.y,orig:new Map([...msel].map(id=>[id,{x:N(id).x,y:N(id).y}])),moved:false};return;}
 if(nd){select(nd.id);{const n=N(nd.id);const p=toW(e.clientX,e.clientY);drag={m:'node',id:nd.id,dx:p.x-n.x,dy:p.y-n.y,moved:false};}return;}
 if(e.target.closest('.ctl')||e.target.closest('#mini'))return;
 if(!testing){const r=cv.getBoundingClientRect();let bx=$('#mbox');if(!bx){bx=document.createElement('div');bx.id='mbox';cv.appendChild(bx);}
  drag={m:'box',sx:e.clientX,sy:e.clientY,base:new Set((e.shiftKey||e.metaKey||e.ctrlKey)?(msel.size?msel:(sel?[sel]:[])):[]),r,moved:false};bx.style.cssText='display:none';if(sel&&!(e.shiftKey||e.metaKey||e.ctrlKey)){if(N(sel))saveNow();sel=null;side();}e.preventDefault();return;}
 drag={m:'pan',sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y,moved:false};cv.classList.add('pan');});
addEventListener('pointermove',e=>{if(!drag)return;
 if(drag.m==='pan'){view.x=drag.vx+e.clientX-drag.sx;view.y=drag.vy+e.clientY-drag.sy;if(Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)>3)drag.moved=true;applyView();}
 else if(drag.m==='node'){const p=toW(e.clientX,e.clientY);const n=N(drag.id);if(!drag.moved){commit();drag.moved=true;}n.x=Math.round(p.x-drag.dx);n.y=Math.round(p.y-drag.dy);const el=document.getElementById(n.id);el.style.left=n.x+'px';el.style.top=n.y+'px';if(!drag.raf)drag.raf=requestAnimationFrame(()=>{if(!drag)return;drag.raf=0;drawEdges(true);});}
 else if(drag.m==='group'){const p=toW(e.clientX,e.clientY);const dx=Math.round(p.x-drag.sx),dy=Math.round(p.y-drag.sy);if(!drag.moved){if(Math.abs(dx)+Math.abs(dy)<3)return;commit();drag.moved=true;}
  drag.orig.forEach((o,id)=>{const n=N(id);if(!n)return;n.x=o.x+dx;n.y=o.y+dy;const el=document.getElementById(id);el.style.left=n.x+'px';el.style.top=n.y+'px';});
  if(!drag.raf)drag.raf=requestAnimationFrame(()=>{if(!drag)return;drag.raf=0;drawEdges(true);});}
 else if(drag.m==='box'){if(!drag.moved&&Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)<4)return;drag.moved=true;const r=drag.r,x0=Math.min(drag.sx,e.clientX),y0=Math.min(drag.sy,e.clientY),x1=Math.max(drag.sx,e.clientX),y1=Math.max(drag.sy,e.clientY);
  $('#mbox').style.cssText=`display:block;left:${x0-r.left}px;top:${y0-r.top}px;width:${x1-x0}px;height:${y1-y0}px`;
  msel=new Set(drag.base);$$('#nodes .nd').forEach(el=>{const b=el.getBoundingClientRect();if(b.right>x0&&b.left<x1&&b.bottom>y0&&b.top<y1)msel.add(el.id);});paintSel();}
 else if(drag.m==='link'){const a=portXY(drag.n,drag.o);const p=toW(e.clientX,e.clientY);$('#tmpE').setAttribute('d',curve(a,p));}});
addEventListener('pointerup',e=>{if(!drag)return;
 if(drag.m==='link'){const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.nd');$('#tmpE')?.setAttribute('d','');
  if(t&&t.id!==drag.n&&N(t.id).t!=='start'&&N(t.id).t!=='note'){const f=drag.n,o=drag.o,to=t.id,old=S.edges.find(x=>x.f===f&&x.o===o);const link=()=>{commit();S.edges=S.edges.filter(x=>!(x.f===f&&x.o===o));S.edges.push({f,o,t:to});render();toast('Conexão criada');};
   if(old&&old.t!==to)ask('Trocar a ligação?',`Esta saída hoje vai para “${N(old.t)?.name}”. Ela passará a ir para “${N(to).name}”.`,'Trocar').then(ok=>{if(ok)link();});else if(!old)link();}
  else if(!t){const ctx={mode:'out',n:drag.n,o:drag.o};drag=null;openQA(ctx,e.clientX,e.clientY,'Continuar a partir desta saída');return;}}
 if(drag.m==='node'&&drag.moved)render();
 if(drag.m==='group'&&drag.moved)render();
 if(drag.m==='box'){$('#mbox').style.display='none';if(!drag.moved){if(!drag.base.size){msel.clear();closeQA?.();}render();paintSel();}else if(msel.size===1){const only=[...msel][0];msel.clear();select(only);}else paintSel();}
 if(drag.m==='pan'&&!drag.moved&&!testing){if(sel&&N(sel))saveNow();sel=null;msel.clear();render();side();paintSel();}
 cv.classList.remove('pan');drag=null;});
cv.addEventListener('click',e=>{const ac=e.target.closest('.ntb [data-act]');if(ac){const id=ac.closest('.nd').id;({open:()=>openNode(id),run:()=>startTest(id),dup:()=>dupNode(id),del:()=>delNode(id)})[ac.dataset.act]();return;}
 if(e.target.id==='onbAdd'){const st=S.nodes.find(n=>n.t==='start');openQA({mode:'out',n:st.id,o:'next'},0,0,'Primeiro bloco da conversa');return;}
 if(e.target.id==='onbTpl'){$('#aiMod').classList.add('on');return;}
 const p=e.target.closest('.plus');if(!p)return;const r=p.getBoundingClientRect();
 if(p.dataset.e!==undefined)openQA({mode:'edge',i:+p.dataset.e},r.right+6,r.top,'Inserir entre dois blocos');
 else openQA({mode:'out',n:p.dataset.fn,o:p.dataset.fo},r.right+6,r.top,'Continuar a partir desta saída');});
{let eT=null;const on=ek=>{clearTimeout(eT);if(hovE!==ek){hovE=ek;edgeVis();}};const off=()=>{clearTimeout(eT);eT=setTimeout(()=>{hovE=null;plusVis();},400);};
 cv.addEventListener('mouseover',e=>{const g=e.target.closest?.('#edges g.e');const b=e.target.closest?.('.edel,.plus[data-ek]');if(g)on(g.dataset.ek);else if(b)on(b.dataset.ek);});
 cv.addEventListener('mouseout',e=>{if(e.target.closest?.('#edges g.e,.edel,.plus[data-ek]'))off();});
 cv.addEventListener('click',e=>{const b=e.target.closest('.edel');if(b){e.stopPropagation();delEdge(b.dataset.ek);}},true);}
/* A barra de ações continua aberta por um instante depois que o mouse sai do bloco, para dar tempo de chegar nela. */
{let hT=null,hEl=null;cv.addEventListener('mouseover',e=>{const nd=e.target.closest('.nd');if(!nd)return;clearTimeout(hT);if(hEl&&hEl!==nd)hEl.classList.remove('hov');hEl=nd;nd.classList.add('hov');});
 cv.addEventListener('mouseout',e=>{const nd=e.target.closest('.nd');if(!nd||nd.contains(e.relatedTarget))return;clearTimeout(hT);hT=setTimeout(()=>{nd.classList.remove('hov');if(hEl===nd)hEl=null;},450);});}
cv.addEventListener('dblclick',e=>{const nd=e.target.closest('.nd');if(nd&&!testing&&!e.target.closest('.ntb'))openNode(nd.id);});
/* Rolar move o mapa (Shift + rolar vai para os lados). Zoom só com pinça no trackpad (chega como Ctrl + rolar) ou Ctrl/⌘ + rolar. */
cv.addEventListener('wheel',e=>{if(e.target.closest('.onb,#mini,.mkbar,#mselBar'))return;e.preventDefault();const r=cv.getBoundingClientRect();const mx=e.clientX-r.left,my=e.clientY-r.top;
 const px=e.deltaMode===1?16:1;
 if(!e.ctrlKey&&!e.metaKey){let dx=e.deltaX*px,dy=e.deltaY*px;if(e.shiftKey&&!dx){dx=dy;dy=0;}view.x-=dx;view.y-=dy;applyView();return;}
 const k2=Math.min(2,Math.max(.2,view.k*Math.exp(-Math.max(-50,Math.min(50,e.deltaY*px))*.004)));view.x=mx-(mx-view.x)*k2/view.k;view.y=my-(my-view.y)*k2/view.k;view.k=k2;applyView();},{passive:false});
const zoomBy=f=>{const r=cv.getBoundingClientRect();const mx=r.width/2,my=r.height/2;const k2=Math.min(2,Math.max(.2,view.k*f));view.x=mx-(mx-view.x)*k2/view.k;view.y=my-(my-view.y)*k2/view.k;view.k=k2;applyView();};
$('#zin').onclick=()=>zoomBy(1.2);$('#zout').onclick=()=>zoomBy(1/1.2);$('#zfit').onclick=fit;
cv.addEventListener('dragover',e=>e.preventDefault());
cv.addEventListener('drop',e=>{e.preventDefault();const k=e.dataTransfer.getData('text/plain');if(!ITEM[k])return;const p=toW(e.clientX,e.clientY);
 {const st=S.nodes.find(n=>n.t==='start');if(st&&flowEmpty()&&k!=='note'){commit();st.x=Math.round(p.x-135-330);st.y=Math.round(p.y-30);S.nodes.push(mk(k,Math.round(p.x-135),Math.round(p.y-30)));const n=S.nodes[S.nodes.length-1];S.edges=S.edges.filter(x=>x.f!==st.id);S.edges.push({f:st.id,o:'next',t:n.id});render();select(n.id);$('#side').classList.add('mob');toast(`“${ITEM[k].n}” adicionado como primeiro bloco`);return;}}insert(k,{mode:'free',x:Math.round(p.x-135),y:Math.round(p.y-30)});hint('Ligue a saída de um bloco a este, arrastando a bolinha');});
let hT;function hint(t){const h=$('#hint');h.textContent=t;h.style.display='block';clearTimeout(hT);hT=setTimeout(()=>h.style.display='none',2600);}

/* ---------- reorganizar ---------- */
function tidy(mode=layout,save=true){if(save)commit();layout=mode;if(S.nodes.some(n=>!document.getElementById(n.id)))render();const st=S.nodes.find(n=>n.t==='start');if(!st)return;
 const back=new Set(),vs={},topo=[];const dfs=id=>{vs[id]=1;S.edges.filter(e=>e.f===id).forEach(e=>{if(vs[e.t]===1)back.add(e);else if(!vs[e.t])dfs(e.t);});vs[id]=2;topo.push(id);};dfs(st.id);
 const lv={};topo.reverse().forEach(id=>{if(lv[id]===undefined)lv[id]=0;S.edges.filter(e=>e.f===id&&!back.has(e)).forEach(e=>{lv[e.t]=Math.max(lv[e.t]??0,lv[id]+1);});});
 const cols={};const max=Math.max(0,...Object.values(lv));S.nodes.forEach(n=>{if(n.t==='note')return;const l=lv[n.id]??max+1;(cols[l]=cols[l]||[]).push(n);});
 const H=n=>document.getElementById(n.id)?.offsetHeight||150;
 const LV=Object.keys(cols).map(Number).sort((a,b)=>a-b),ord={};LV.forEach(l=>cols[l].sort((p,r)=>(mode==='h'?p.y-r.y:p.x-r.x)).forEach((n,i)=>ord[n.id]=i));
 for(let it=0;it<4;it++)LV.forEach(l=>{if(l===LV[0])return;const bc={};cols[l].forEach(n=>{const ie=S.edges.filter(e=>e.t===n.id&&lv[e.f]!==undefined&&lv[e.f]<l);
  bc[n.id]=ie.length?ie.reduce((t,e)=>{const os=outs(N(e.f));return t+ord[e.f]+(os.findIndex(o=>o.k===e.o)+1)/(os.length+1);},0)/ie.length:ord[n.id];});
  cols[l].sort((p,r)=>bc[p.id]-bc[r.id]).forEach((n,i)=>ord[n.id]=i);});
 if(mode==='h')LV.forEach(l=>{let y=null;const want=cols[l].map(n=>{const ys=S.edges.filter(e=>e.t===n.id&&lv[e.f]!==undefined&&lv[e.f]<l).map(e=>portXY(e.f,e.o)).filter(Boolean).map(q=>q.y);return ys.length?Math.min(...ys)-27:null;});
  cols[l].forEach((n,i)=>{n.x=60+l*400;const d=want[i]??(y??60);n.y=Math.round(y===null?d:Math.max(d,y));y=n.y+H(n)+60;});});
 else{let y=60;LV.forEach(l=>{const a=cols[l];a.forEach((n,i)=>{n.x=60+i*340;n.y=y;});y+=Math.max(...a.map(H))+110;});}
 const note=S.nodes.find(n=>n.t==='note');if(note){note.x=mode==='h'?60:-300;note.y=mode==='h'?-190:60;}
 render();homeView();if(save)toast(mode==='h'?'Blocos organizados da esquerda para a direita':'Blocos organizados de cima para baixo');}
$('#tidyBtn').onclick=()=>$('#tidyPop').classList.toggle('on');
$('#tidyPop').addEventListener('click',e=>{const b=e.target.closest('[data-tidy]');if(!b)return;$('#tidyPop').classList.remove('on');tidy(b.dataset.tidy);});

/* ---------- formulários ---------- */
const F=(l,inp,h='',x='')=>{const m=String(x).match(/<button type="button" class="vbtn"[\s\S]*?<\/button>/);const vb=m?m[0]:'';const rest=vb?String(x).replace(vb,''):x;
 return `<div class="f"><div class="lb">${l}${rest}</div>${inp}${vb?`<div class="vtools">${vb}</div>`:''}${h?`<div class="h">${h}</div>`:''}</div>`;};
const VB=k=>`<button type="button" class="vbtn" data-vp="${k}" title="Colocar no texto um dado do cliente, como o nome, que muda em cada conversa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="15" height="15"><path d="M12 5v14M5 12h14"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" style="display:none"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>Inserir dado do cliente</span><small>nome, telefone, e-mail…</small></button>`;
const T=(k,v,ph='',vt=false,max)=>`<input type="text" data-k="${k}" value="${esc(v)}" placeholder="${esc(ph)}"${vt?' data-vt':''}${max?` maxlength="${max}"`:''}>`;
const NUM=(k,v,min,max)=>`<input type="number" data-k="${k}" data-num value="${v}" min="${min}"${max!=null?` max="${max}"`:''}>`;
const TA=(k,v,ph='',max)=>`<textarea data-k="${k}" data-vt placeholder="${esc(ph)}"${max?` maxlength="${max}" data-max="${max}"`:''}>${esc(v)}</textarea>`;
const CNT=(v,max)=>`<span class="cnt" data-cnt>${String(v||'').length}/${max}</span>`;
const SEL=(k,v,opts,re=true,ph)=>`<select data-k="${k}"${re?' data-re':''}>${ph!=null?`<option value="">${esc(ph)}</option>`:''}${opts.map(o=>{const [val,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(val)}"${String(val)===String(v)?' selected':''}>${esc(l)}</option>`;}).join('')}</select>`;
const SEG=(k,v,opts)=>`<div class="seg" role="group">${opts.map(([val,l])=>`<button type="button" data-seg="${k}" data-v="${esc(val)}" aria-pressed="${String(v)===String(val)}">${esc(l)}</button>`).join('')}</div>`;
const SW=(k,v,l)=>`<label class="sw"><input type="checkbox" data-k="${k}" data-re${v?' checked':''}> ${l}</label>`;
const DEL=(path,i,l='Remover')=>`<button type="button" class="mini del" data-del="${path}" data-i="${i}" title="${l}" aria-label="${l}">✕</button>`;
const MV=(path,i,len)=>`${i>0?`<button type="button" class="mini" data-mv="${path}" data-i="${i}" data-dir="-1" title="Mover para cima" aria-label="Mover para cima">↑</button>`:''}${i<len-1?`<button type="button" class="mini" data-mv="${path}" data-i="${i}" data-dir="1" title="Mover para baixo" aria-label="Mover para baixo">↓</button>`:''}`;
const ADD=(path,l)=>`<button type="button" class="addb" data-add="${path}">+ ${l}</button>`;
const varOpts=()=>vars().map(v=>[v.t,v.l]);
const IC_IMG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/></svg>';
function waTime(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
const WT=(me)=>`<span class="wt">${waTime()}${me?'<svg viewBox="0 0 16 11" width="16" height="11"><path d="M11.1.6 5.3 7.9 2.6 5.4l-.9 1 3.7 3.4L12 1.4zM14.6.6 8.8 7.9l-.7-.6-.9 1 1.7 1.5L15.5 1.4z" fill="currentColor"/></svg>':''}</span>`;
/* Mídia como aparece no WhatsApp: foto, vídeo, documento ou figurinha. */
function waMedia(d){const fn=d.filename||(d.link?d.link.split('/').pop():'')||'documento.pdf';const ext=(fn.split('.').pop()||'pdf').slice(0,4).toUpperCase();
 if(d.type==='image')return `<div class="wam img">${IC_IMG}</div>`;
 if(d.type==='video')return `<div class="wam vid"><span class="play"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M8 5v14l11-7z"/></svg></span><span class="dur">0:15</span></div>`;
 if(d.type==='document')return `<div class="wam doc"><span class="ext">${esc(ext)}</span><div><b>${esc(fn)}</b><small>1 página · ${esc(ext)} · 120 kB</small></div></div>`;
 return `<div class="wam stk">${IC_IMG}</div>`;}
function prevWA(n){const d=n.d;const f=t=>esc(fill(t||''));let h='';
 if(n.t==='send_interactive_message'){const hd=d.header.type==='text'&&d.header.text?`<div class="hd">${f(d.header.text)}</div>`:['image','video','document'].includes(d.header.type)?`<div class="hd">[${{image:'imagem',video:'vídeo',document:'documento'}[d.header.type]}]</div>`:'';
  h=`<div class="bub">${hd}${f(d.body)||'…'}${d.footer?`<small>${f(d.footer)}</small>`:''}</div><div class="bb">${d.mode==='button'?d.buttons.map(b=>`<span>${esc(b.title||'…')}</span>`).join(''):d.mode==='link'?`<span>↗ ${esc(d.link.text||'…')}</span>`:`<span>☰ ${esc(d.list.button||'…')}</span>`}</div>`;}
 else if(n.t==='request_contact_info')h=`<div class="bub">${f(d.text)||'…'}${WT()}</div><div class="bb"><span>Compartilhar número</span></div>`;
 else if(n.t==='send_media_message')h=d.type==='sticker'?`<div class="bub stkb">${waMedia(d)}${WT()}</div>`:`<div class="bub med">${waMedia(d)}${d.caption?`<div class="cap">${f(d.caption)}</div>`:''}${WT()}</div>`;
 else if(n.t==='send_typing')h=`<div class="wtop">Sua empresa <small>digitando…</small></div><div class="bub typ"><i></i><i></i><i></i></div>`;
 else if(n.t==='send_template'){const t=TEMPLATES.find(x=>x.id===d.template);h=`<div class="bub">${t?esc(t.body.replace(/\{\{(\d)\}\}/g,(m,i)=>fill(d.params['v'+(i-1)]||m))):'Escolha o modelo'}${WT()}</div>`;}
 else if(n.t==='read_input'){const ex={text:'Maria Souza',number:'3',decimal:'149,90',email:'maria@empresa.com.br',pattern:'123.456.789-09'}[d.mode]||'…';
  h=`${d.question?`<div class="bub">${f(d.question)}${WT()}</div>`:'<div class="wnote">Sem pergunta: o bot só espera o cliente escrever.</div>'}<div class="bub me">${ex}${WT(1)}</div><div class="wnote">O bot guarda “${ex}”${d.name?` como “${esc(d.name)}”`:''} e segue pelo caminho “Respondeu”.</div>`;}
 else h=`<div class="bub">${f(d.text)||'…'}${WT()}</div>`;
 if(n.t==='send_interactive_message')h=h.replace('</div><div class="bb">',`${WT()}</div><div class="bb">`);
 return `<div class="f"><div class="lb">Como o cliente vê no WhatsApp</div><div class="prev wa">${h}</div></div>`;}
/* Palavras-chave como etiquetas: Tab, Enter ou vírgula fecham uma palavra e começam a próxima. Guardado como "a, b, c". */
const KW_H='Digite uma palavra e aperte <kbd>Tab</kbd> (ou vírgula, ou Enter) para criar a próxima. Cada etiqueta é uma palavra-chave.';
const KW=(path,v,ph)=>`<div class="kwi" data-kw="${path}">${kwL(v).map((w,i)=>`<span class="kwc">${esc(w)}<button type="button" data-kwx="${i}" aria-label="Remover ${esc(w)}" title="Remover">×</button></span>`).join('')}<input type="text" placeholder="${kwL(v).length?'mais uma…':esc(ph)}" aria-label="Nova palavra-chave"></div>`;
function kwSet(box,list){const n=N(sel);if(!n)return;const path=box.dataset.kw;touch();setP(n.d,path,[...new Set(list.map(x=>x.trim()).filter(Boolean))].join(', '));refresh(true);
 const ni=$(`#side .kwi[data-kw="${path}"] input`);ni?.focus();}
const kwGet=box=>kwL(getP(N(sel).d,box.dataset.kw));
function kwField(path,v){return F('Palavras-chave <small>opcional</small>',KW(path,v,'ex.: atendente'),'Se o cliente escrever uma destas palavras, segue por este caminho. '+KW_H);}
function fieldsEditor(n,list,valuesFor){const d=n.d;return d.fields.map((f,i)=>{const vals=valuesFor?.(f.field);return `<div class="box sub2"><div class="row" style="margin-bottom:6px">${SEL(`fields.${i}.field`,f.field,list,true,'Escolha o campo')}${DEL('fields',i)}</div>${vals?SEL(`fields.${i}.value`,f.value,vals,false,'Escolha o valor'):`<div class="row">${T(`fields.${i}.value`,f.value,'Valor, ou use Inserir dado do cliente',true)}${VB(`fields.${i}.value`)}</div>`}</div>`;}).join('')+ADD('fields','Adicionar campo');}
function cfg(n){const d=n.d;switch(n.t){
 case 'start':return flowSettings(true);
 case 'send_text_message':return F('Mensagem',TA('text',d.text,'Escreva a mensagem. Use “Inserir dado do cliente” para colocar o nome dele, por exemplo.',1024),'',VB('text')+CNT(d.text,1024))+prevWA(n);
 case 'send_media_message':return F('Tipo',SEG('type',d.type,[['image','Imagem'],['video','Vídeo'],['document','Documento'],['sticker','Figurinha']]))
  +F('Arquivo',SEG('src',d.src,[['link','Link'],['upload','Enviar arquivo']])+'<div style="height:8px"></div>'+(d.src==='upload'?`<button type="button" class="addb" id="fakeUp">${d.link?'✓ '+esc(d.link.split('/').pop()):'Clique para enviar ou arraste um arquivo'}</button>`:T('link',d.link,'https://')),d.type==='sticker'?'A figurinha deve ter 512 × 512 pixels.':'')
  +(d.type!=='sticker'?F('Legenda <small>opcional</small>',TA('caption',d.caption,'Texto que acompanha o arquivo',1024),'',VB('caption')+CNT(d.caption,1024)):'')
  +(d.type==='document'?F('Nome do arquivo <small>opcional</small>',T('filename',d.filename,'ex.: boleto-dezembro.pdf',false,240)):'')+prevWA(n);
 case 'send_interactive_message':return F('Formato',SEG('mode',d.mode,[['button','Botões'],['list','Lista'],['link','Link']]),{button:'Até 3 botões. Cada botão vira um caminho.',list:'Até 10 opções, organizadas em seções. Cada opção vira um caminho.',link:'Um botão que abre um site. Segue por um caminho só.'}[d.mode])
  +(d.mode!=='link'?F('Cabeçalho <small>opcional</small>',SEL('header.type',d.header.type,d.mode==='list'?[['none','Nenhum'],['text','Texto']]:[['none','Nenhum'],['text','Texto'],['image','Imagem'],['video','Vídeo'],['document','Documento']]))+(d.header.type==='text'?F('Texto do cabeçalho',T('header.text',d.header.text,'',true,60)):['image','video','document'].includes(d.header.type)?F('Link da mídia',T('header.link',d.header.link,'https://')):''):'')
  +F('Texto do corpo',TA('body',d.body,'Digite o texto da mensagem',1024),'',VB('body')+CNT(d.body,1024))
  +(d.mode==='button'?`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Botões</div>`+d.buttons.map((b,i)=>`<div class="box"><div class="bh"><b>Botão ${i+1}</b>${MV('buttons',i,d.buttons.length)}${DEL('buttons',i)}</div>${F('Título do botão '+CNT(b.title,20),T(`buttons.${i}.title`,b.title,'ex.: Quero comprar',false,20))}${F('Identificador <small>opcional</small>',T(`buttons.${i}.idf`,b.idf,'ex.: comprar'))}${kwField(`buttons.${i}.kw`,b.kw)}</div>`).join('')+(d.buttons.length<3?ADD('buttons','Adicionar botão'):'<p class="h" style="font-size:12px;color:var(--muted)">O WhatsApp aceita até 3 botões. Para mais opções, use Lista.</p>'):'')
  +(d.mode==='list'?F('Texto do botão da lista '+CNT(d.list.button,20),T('list.button',d.list.button,'Ex.: Ver opções',false,20))+d.list.sections.map((s,i)=>`<div class="box"><div class="bh"><b>Seção ${i+1}</b>${MV('list.sections',i,d.list.sections.length)}${DEL('list.sections',i)}</div>${F('Título da seção',T(`list.sections.${i}.title`,s.title,'ex.: Assuntos',false,24))}${s.options.map((o,j)=>`<div class="box sub2"><div class="bh"><b>Opção ${j+1}</b>${MV(`list.sections.${i}.options`,j,s.options.length)}${DEL(`list.sections.${i}.options`,j)}</div>${F('Título '+CNT(o.title,24),T(`list.sections.${i}.options.${j}.title`,o.title,'',false,24))}${F('Descrição <small>opcional</small>',T(`list.sections.${i}.options.${j}.desc`,o.desc,'',false,72))}${F('Identificador <small>opcional</small>',T(`list.sections.${i}.options.${j}.idf`,o.idf))}${kwField(`list.sections.${i}.options.${j}.kw`,o.kw)}</div>`).join('')}${ADD(`list.sections.${i}.options`,'Adicionar opção')}</div>`).join('')+ADD('list.sections','Adicionar seção'):'')
  +(d.mode==='link'?F('Texto do botão',T('link.text',d.link.text,'ex.: Ver catálogo',false,20))+F('Link',T('link.url',d.link.url,'https://')):'')
  +(d.mode!=='link'?F('Rodapé <small>opcional</small>',T('footer',d.footer,'',true,60)):'')+prevWA(n);
 case 'send_template':{const t=TEMPLATES.find(x=>x.id===d.template);return F('Modelo aprovado',SEL('template',d.template,TEMPLATES.map(x=>[x.id,`${x.id} · ${x.cat}`]),true,'Escolha o modelo'),'Só aparecem modelos aprovados pela Meta. Crie modelos em CRM › Templates.')
  +(t?t.vars.map((v,i)=>F(`Valor de ${esc(v)}`,`<div class="row">${T(`params.v${i}`,d.params['v'+i]||'','ex.: Maria, ou use Inserir dado do cliente',true)}${VB(`params.v${i}`)}</div>`)).join('')+(t.cards?`<div class="lb" style="font-size:13px;font-weight:600;margin:4px 0 6px">Valores dos cartões</div><p class="h" style="font-size:12px;color:var(--muted);margin:0 0 8px">Preencha os campos de cada cartão. Dá para usar dados do cliente, como o nome.</p>`+Array.from({length:t.cards},(_,c)=>`<div class="box sub2"><b style="font-size:13px">Cartão ${c+1}</b>${F('Produto',T(`params.card${c}`,d.params['card'+c]||'','',true))}</div>`).join(''):'')+prevWA(n):'');}
 case 'send_typing':return `<div class="alert i">Não tem configuração. Mostra “digitando…” para o cliente antes do próximo bloco, deixando a conversa mais natural.</div>`+prevWA(n);
 case 'read_input':return `<div class="alert i">Use para <b>perguntar algo e guardar a resposta</b>. Ex.: perguntar o e-mail do cliente e depois usar esse e-mail numa mensagem, no cadastro ou para enviar a proposta.</div>`
  +F('1. O que o bot pergunta',TA('question',d.question,'ex.: Qual é o seu e-mail?',1024),'Deixe vazio se a pergunta já foi feita num bloco anterior.',VB('question'))
  +F('2. Que resposta você espera',SEL('mode',d.mode,[['text','Qualquer texto (nome, cidade, comentário)'],['number','Número inteiro (quantidade, idade)'],['decimal','Valor com centavos (preço)'],['email','E-mail'],['pattern','Formato específico (CPF, CEP, telefone…)']]),'Se o cliente responder em outro formato, a conversa segue por “Resposta fora do formato”. Dica: ligue essa saída numa mensagem pedindo de novo.')
  +(d.mode==='pattern'?F('Qual formato',`<div class="tags">${[['CPF','^\\d{3}\\.?\\d{3}\\.?\\d{3}-?\\d{2}$'],['CEP','^\\d{5}-?\\d{3}$'],['Telefone com DDD','^\\(?\\d{2}\\)?\\s?9?\\d{4}-?\\d{4}$'],['CNPJ','^\\d{2}\\.?\\d{3}\\.?\\d{3}/?\\d{4}-?\\d{2}$']].map(([l,r])=>`<button type="button" data-rx="${esc(r)}" aria-pressed="${d.regex===r}">${l}</button>`).join('')}</div><details class="adv"><summary>Outro formato (avançado)</summary>${T('regex',d.regex,'Expressão regular')}</details>`):'')
  +F('3. Guardar a resposta como',T('name',d.name,{email:'ex.: email',number:'ex.: quantidade',decimal:'ex.: valor',pattern:'ex.: cpf'}[d.mode]||'ex.: nome'),d.name?`Depois, use <b>Inserir dado do cliente</b> em outra mensagem e escolha “${esc(d.name)}” para colocar a resposta no texto.`:'Um nome curto, sem espaços, ex.: email. Ele aparece em “Inserir dado do cliente” nos próximos blocos.')
  +F('4. Esperar a resposta por',`<div class="row">${NUM('timeout',d.timeout,1,300)}<span style="flex:none;color:var(--muted);font-size:14px">segundos</span></div>`,'De 1 a 300 segundos. Se o cliente não responder nesse tempo, a conversa segue por “Não respondeu a tempo”.')
  +prevWA(n);
 case 'wait_for_reply':return `<p class="h" style="font-size:13px;color:var(--muted);margin:0 0 12px">O fluxo para até o cliente escrever. Cada rota tem suas palavras-chave e vira um caminho. Útil para quem digita em vez de tocar no botão.</p>`+d.routes.map((r,i)=>`<div class="box"><div class="bh"><b>Rota ${i+1}</b>${DEL('routes',i)}</div>${F('Palavras-chave',KW(`routes.${i}.kw`,r.kw,'ex.: boleto'),KW_H)}</div>`).join('')+ADD('routes','Adicionar nova rota');
 case 'request_contact_info':return `<div class="alert i">Somente WhatsApp. O cliente toca em “Compartilhar número” e o bot confere se já existe um contato com esse telefone.</div>`+F('Mensagem',TA('text',d.text,'',1024),'Se o cliente escrever outra coisa em vez de compartilhar, o texto fica guardado como <b>Outra resposta ao pedido de telefone</b>.',VB('text')+CNT(d.text,1024))+prevWA(n);
 case 'condition':return `<p class="h" style="font-size:13px;color:var(--muted);margin:0 0 12px">Os caminhos são testados de cima para baixo. A conversa segue pelo primeiro verdadeiro; se nenhum for, vai por <b>Senão</b>.</p>`+d.conds.map((c,i)=>`<div class="box"><div class="bh"><input type="text" data-k="conds.${i}.label" value="${esc(c.label)}" placeholder="Caminho ${i+1} (nome opcional)" aria-label="Nome do caminho">${MV('conds',i,d.conds.length)}${d.conds.length>1?DEL('conds',i):''}</div>${c.filters.map((f,j)=>`${j?'<div style="text-align:center;font-size:11px;font-weight:700;color:var(--muted);margin:4px 0">E</div>':''}<div class="box sub2">${filterRow(`conds.${i}.filters.${j}`,f,c.filters.length>1?DEL(`conds.${i}.filters`,j):'')}</div>`).join('')}${ADD(`conds.${i}.filters`,'Adicionar filtro (E)')}</div>`).join('')+ADD('conds','Adicionar outro caminho (OU)')+`<div class="olist"><div class="o"><span>Senão</span><span style="color:var(--muted)">quando nenhum caminho acima é verdadeiro</span></div></div>`;
 case 'goto':return F('Continuar no fluxo',SEL('flow',d.flow,FLOWS.filter(f=>f!==S.name),true,'Selecione um fluxo'),'A conversa sai deste fluxo e segue no outro. Use para separar triagem e setores.');
 case 'delay':return F('Esperar',`<div class="row">${NUM('seconds',d.seconds,1)}<span style="flex:none;color:var(--muted);font-size:14px">segundos</span></div>`,'Ex.: 3 segundos entre duas mensagens longas.');
 case 'loop':return F('Lista a percorrer',`<div class="row">${T('source',d.source,'Ex.: api.json.data',false)}${VB('source')}</div>`,'Caminho para a lista no contexto da conversa, normalmente a resposta de uma API ou de “Ver atendimentos anteriores”.')
  +F('Nome do item atual',T('item',d.item,'Dê um nome, ex.: nota'),'Nome do dado guardado que guarda o item da vez em cada repetição.')+F('Máximo de repetições',NUM('max',d.max,1,1000),'Evita repetição infinita. Padrão 100.');
 case 'handoff':return `<div class="alert i">A conversa sai do robô e vai para uma pessoa da equipe. Coloque antes uma mensagem avisando o cliente.</div>`
  +`<div class="f">${SW('pick',d.pick,'Escolher a equipe ou o atendente')}<div class="h">${d.pick?'A conversa vai para quem você escolher aqui.':'Desligado: as automações (Configurações › Automação) escolhem a equipe e o atendente.'}</div></div>`
  +(d.pick?F('Equipe',SEL('team',d.team||'',Object.keys(HTEAMS),true,'Selecione a equipe'))+(d.team?F('Atendente <small>opcional</small>',SEL('agent',d.agent||'',HTEAMS[d.team]||[],true,'Qualquer atendente da equipe'),'Se escolher uma pessoa e ela estiver offline, a conversa espera na fila da equipe.'):''):'');
 case 'end_conversation':return `<div class="alert i">Encerra a conversa. Se existir um fluxo com gatilho “Conversa encerrada”, ele roda em seguida (ex.: pesquisa de satisfação).</div>`
  +`<div class="f">${SW('msg',d.msg,'Enviar uma mensagem de encerramento ao cliente')}</div>`
  +(d.msg?F('Mensagem de encerramento',TA('text',d.text||'','ex.: Obrigado pelo contato! Se precisar, é só chamar por aqui.',1024),'Só é enviada se a conversa ainda estiver dentro da janela de 24 h do WhatsApp (até 24 h depois da última mensagem do cliente). Fora dela, a conversa encerra sem enviar.',VB('text')+CNT(d.text||'',1024))+prevWA(n):'');
 case 'set_tags':return F('Adicionar tags',T('add',d.add,'ex.: Lead quente, Cliente')+`<div class="tags">${TAGS.map(t=>`<button type="button" data-tagadd="add" data-t="${esc(t)}">+ ${esc(t)}</button>`).join('')}</div>`)
  +F('Remover tags',T('remove',d.remove,'ex.: Suporte')+`<div class="tags">${TAGS.map(t=>`<button type="button" data-tagadd="remove" data-t="${esc(t)}">− ${esc(t)}</button>`).join('')}</div>`);
 case 'update_ticket':return SW('routing',d.routing,'Encaminhar ao fluxo do responsável')+(d.routing?`<p class="h" style="font-size:12px;color:var(--muted);margin:-4px 0 12px 27px">Passa o atendimento para o workflow da equipe. Não pode também mudar status ou etapa.</p>`:'')+`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Campos do atendimento</div>`+fieldsEditor(n,TICKET_F,f=>TICKET_V[f]);
 case 'list_tickets':return F('Consulta <small>opcional</small>',`<div class="row">${T('query',d.query,'ex.: status aberto, assunto boleto',true)}${VB('query')}</div>`)+`<div class="row">${F('Período (dias)',NUM('days',d.days,0,90),'0 a 90')}${F('Resultados',NUM('limit',d.limit,1,10),'1 a 10')}</div>`+F('Guardar em',T('variable',d.variable,'Dê um nome, ex.: nota'));
 case 'run_automation':return F('Automação',SEL('automation',d.automation,AUTOS,true,'Escolha a automação'),'Só aparecem automações com gatilho Manual. Crie em Configurações › Automação.');
 case 'save_survey_answer':return F('Pesquisa',SEL('survey',d.survey,SURVEYS,true,'Selecione uma pesquisa'),'CSAT vai de 1 a 5; NPS de 0 a 10. Fora disso, segue por “Avaliação inválida”.')+F('Guardar a nota como',T('rating',d.rating,'Dê um nome, ex.: nota'))+F('Guardar o comentário como <small>opcional</small>',T('comment',d.comment,'Dê um nome, ex.: nota'));
 case 'set_variable':return F('Nome do dado guardado',T('name',d.name,'Dê um nome, ex.: nota'),'Letras minúsculas, números e _. Não use company, contact, ticket, now, today nem timezone.')+F('Valor',`<div class="row">${T('value',d.value,'Insira o valor',true)}${VB('value')}</div>`);
 case 'update_contact':return `<p class="h" style="font-size:13px;color:var(--muted);margin:0 0 12px">Grava no cadastro do contato da conversa.</p>`+fieldsEditor(n,CONTACT_F);
 case 'update_company':return `<div class="alert i">Atualiza a empresa ligada ao contato da conversa, não a do chamado. Valores vazios são ignorados e não apagam dados.</div>`+fieldsEditor(n,COMPANY_F)+F('Guardar resultado em',T('variable',d.variable,''));
 case 'search_contact':case 'search_company':return F('Procurar pelo campo',SEL('field',d.field,SEARCH_F[n.t]))+F('Consulta',`<div class="row">${T('query',d.query,n.t==='search_contact'?'{{cpf}}':'{{cnpj}}',true)}${VB('query')}</div>`)+SW('normalize',d.normalize,'Normalizar dígitos (ignora pontos, traços e espaços)')+F('Guardar resultado em',T('variable',d.variable,'Dê um nome, ex.: nota'));
 case 'create_company':return F('Nome da empresa',`<div class="row">${T('name',d.name,'{{empresa_nome}}',true)}${VB('name')}</div>`)+F('Site <small>opcional</small>',T('url',d.url,'https://'))
  +`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Campos customizados <small style="font-weight:500;color:var(--muted)">aplicados só quando a empresa é criada</small></div>`+d.fields.map((f,i)=>`<div class="box sub2"><div class="row" style="margin-bottom:6px">${SEL(`fields.${i}.field`,f.field,COMPANY_F.slice(2),true,'Escolha o campo')}${DEL('fields',i)}</div><div class="row">${T(`fields.${i}.value`,f.value,'Valor',true)}${VB(`fields.${i}.value`)}</div></div>`).join('')+ADD('fields','Adicionar campo')
  +SW('associate',d.associate,'Vincular o contato à empresa')+(d.associate?SW('replace',d.replace,'Substituir a empresa atual do contato'):'')+F('Guardar resultado em',T('variable',d.variable,''));
 case 'integration_action':{const a=IA_BY[d.action];return F('Integração',SEL('provider',d.provider,Object.entries(INTEG).map(([k,v])=>[k,v.n]),true,'Selecione uma integração'),'Conecte a loja em Configurações › Integrações.')
  +(d.provider?F('Ação',SEL('action',d.action,IACT.map(x=>[x.id,x.n]),true,'Selecione uma ação')):'')
  +(a?a.inputs.map(i=>{if(i.hideIf&&d.inputs[i.hideIf[0]]===i.hideIf[1])return '';const p='inputs.'+i.k;const v=d.inputs[i.k]??(i.type==='select'?i.opts[0][0]:i.type==='number'?3:'');
    if(i.type==='select')return F(i.l,SEL(p,v,i.opts));if(i.type==='number')return F(i.l,NUM(p,v,i.min,i.max),`${i.min} a ${i.max}`);
    if(i.type==='status')return F(i.l+' <small>opcional</small>',d.provider==='nuvemshop'?SEL(p,v||'any',[['any','Qualquer'],['open','Aberto'],['closed','Fechado'],['cancelled','Cancelado']]):T(p,v,'ex.: aprovado, enviado'),d.provider==='nuvemshop'?'':'Opcional. Separe múltiplos status por vírgula.');
    return F(i.l,`<div class="row">${T(p,v,i.ph,true)}${VB(p)}</div>`,i.h||'');}).join('')+F('Guardar resultado em',T('variable',d.variable,'Dê um nome, ex.: nota')):'');}
 case 'call_api':return F('Método',SEG('verb',d.verb,[['GET','GET'],['POST','POST'],['PUT','PUT'],['PATCH','PATCH'],['DELETE','DELETE']]))+F('Endereço do sistema (URL)',`<div class="row">${T('endpoint',d.endpoint,'https://api.exemplo.com/clientes/{{cpf}}',true)}${VB('endpoint')}</div>`)
  +`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Parâmetros</div>`+d.params.map((p,i)=>`<div class="row" style="margin-bottom:6px">${T(`params.${i}.k`,p.k,'Chave')}${T(`params.${i}.v`,p.v,'Valor',true)}${DEL('params',i)}</div>`).join('')+ADD('params','Adicionar parâmetro')
  +`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Cabeçalhos HTTP</div>`+d.headers.map((p,i)=>`<div class="row" style="margin-bottom:6px">${T(`headers.${i}.k`,p.k,'Chave')}${T(`headers.${i}.v`,p.v,'Valor',true)}${DEL('headers',i)}</div>`).join('')+ADD('headers','Adicionar cabeçalho')
  +(['POST','PUT','PATCH'].includes(d.verb)?F('Corpo (JSON)',`<textarea data-k="body" data-vt class="json" style="min-height:120px" placeholder='{"email": "…"}'>${esc(d.body)}</textarea>`):'')
  +`<div class="lb" style="font-size:13px;font-weight:600;margin-bottom:6px">Caminhos pela resposta</div>`+d.rules.map((r,i)=>`<div class="row" style="margin-bottom:6px"><span style="flex:none;font-size:13px">Status</span>${SEL(`rules.${i}.op`,r.op,OPS.slice(0,6).map(o=>[o[0],o[1]]))}${NUM(`rules.${i}.code`,r.code,100,599)}${d.rules.length>1?DEL('rules',i):''}</div>`).join('')+ADD('rules','Adicionar caminho')
  +`<p class="h" style="font-size:12px;color:var(--muted)">A resposta do sistema fica guardada como <b>Resposta da API</b> e o código de retorno como <b>Status da API</b>. O que não bater com nenhum caminho segue por “Outra resposta”.</p><button class="btn runb" id="tryApi">Enviar requisição de teste</button>`;
 case 'ai_agent':{const a=AGENTS.find(x=>x[0]===d.agent);return F('Agente de IA',SEL('agent',d.agent,AGENTS.map(x=>x[0]),true,'Nenhum agente selecionado'),'O bloco usa sempre a última versão publicada do agente. <a href="#" onclick="return false">Gerenciar agentes</a>')
  +(a?`<div class="alert i">Este agente entrega ao fluxo: ${a[1].map(x=>`<span class="var">${esc(x.replace(/_/g,' '))}</span>`).join(' ')}</div>`:'')+`<div class="olist">${aiOuts(d).map(o=>`<div class="o"><b>${o.l}</b><span style="color:var(--muted)">${o.h}</span></div>`).join('')}</div><p class="h" style="font-size:12px;color:var(--muted)">Ligue as ${aiOuts(d).length===4?'quatro':'três'} saídas.</p>`;}
 case 'split':return F('Caminho A (%)',NUM('a',d.a,0,100),'O caminho B recebe o restante.');
 case 'marketing':return `<div class="alert">Proposta: não existe na Atendo hoje.</div>`+F('Ação no Dinamize Marketing',SEL('acao',d.acao,['Adicionar marcador','Remover marcador','Colocar no fluxo de automação','Alterar estágio','Somar score'],false))+F('Destino',T('valor',d.valor,'ex.: lead-whatsapp'),'O contato é procurado pelo e-mail ou telefone da conversa.');
 case 'note':return F('Texto da nota',`<textarea data-k="text">${esc(d.text)}</textarea>`);}}
function filterRow(p,f,del){const opSel=f.s==='biz'?SEL(p+'.val',f.val||'Sim',[['Sim','está dentro do horário'],['Não','está fora do horário']],true):
 `${SEL(p+'.op',f.op,OPS.map(o=>[o[0],o[1]]))}${['null','notnull'].includes(f.op)?'':`<div class="row" style="margin-top:6px">${T(p+'.val',f.val,f.op==='in'?'valor1, valor2':'valor',true)}${VB(p+'.val')}</div>`}`;
 return `<div class="row" style="margin-bottom:6px">${SEL(p+'.s',f.s,SUBJ)}${del}</div>${f.s==='var'?`<div style="margin-bottom:6px">${SEL(p+'.v',f.v,varOpts(),true,'Escolha o dado')}</div>`:''}${opSel}${f.s==='biz'?'<div class="h" style="font-size:12px;color:var(--muted);margin-top:5px">Usa o expediente e os feriados de Configurações › Horários.</div>':''}`;}
function flowSettings(){const t=TR[S.trigger];
 return `<div class="f"><label for="trgSel">Quando este fluxo roda</label><select id="trgSel" class="fsel">${TRIG.map(x=>`<option value="${x.k}"${x.k===S.trigger?' selected':''}>${esc(x.n)}</option>`).join('')}</select><div class="trgd">${esc(t.d)}</div></div>`
 +(S.trigger==='inactive'?`<div class="f"><label for="inactMin">Período sem resposta</label><div class="row"><input type="number" id="inactMin" value="${S.inact}" min="1"><span class="h" style="margin:0">minutos</span></div></div>`:'')
 +`<p class="h">${S.trigger==='start'?'Este é o fluxo padrão. Só um fluxo por conta fica no Início da conversa.':'Fluxos sem gatilho rodam quando outro fluxo usa “Ir para outro fluxo”.'}</p>`;}
const XBTN='<button class="btn icon quiet mclose" id="mclose" aria-label="Fechar painel" title="Fechar">✕</button>';
const IC_COPY='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>';
const IC_EDIT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/></svg>';
const IC_DEL='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
function side(){const s=$('#side');if(testing)return;const wasN=s.classList.contains('ndv'),hasN=!!(sel&&N(sel));s.classList.toggle('ndv',hasN);if(wasN&&!hasN)s.classList.remove('mob');
 if(!sel||!N(sel)){const PR=validate();const e=PR.filter(x=>x.lv==='e').length;
  s.innerHTML=`<div class="sc empty"><div class="sh"><h2 style="flex:1">Configurações do fluxo</h2>${XBTN}</div><p>Clique num bloco para editar.</p>
   <div class="stat"><div><b>${S.nodes.filter(n=>n.t!=='note').length}</b><span>blocos</span></div><div><b style="color:${e?'var(--err)':'var(--ok)'}">${e}</b><span>erros</span></div><div><b>${S.edges.length}</b><span>conexões</span></div></div>
   ${flowSettings()}
   <div class="f" style="margin-top:24px"><div class="lb">Atalhos</div><div class="kp"><kbd>Tab</kbd><span>Buscar e inserir bloco</span><kbd>{{</kbd><span>Inserir dado do cliente num texto</span><kbd>Arrastar</kbd><span>Da bolinha de uma saída até outro bloco</span><kbd>Del</kbd><span>Excluir bloco</span><kbd>Ctrl D</kbd><span>Duplicar bloco</span><kbd>Ctrl Z</kbd><span>Desfazer</span></div></div></div>`;return;}
 const n=N(sel);const it=ITEM[n.t];const o=outs(n);const PR=shownP(validate()).filter(x=>x.n===n.id);const js=stab==='json';const nt=n.t==='note';
 s.innerHTML=`<div class="ndvh">${nt?'':ic(it.i,it.c)}<div class="ndvt"><input id="nName" value="${esc(n.name)}" aria-label="Nome do bloco"><span class="at" title="${esc(it.d)}">${esc(it.d)}</span></div>
  ${XBTN}</div>
  <div class="ndvb one">
  <section class="c2 sc">${nt?'':lbFieldHTML(n)}${PR.length?`<div style="margin-bottom:12px">${sumProb(PR)}</div>`:''}<div id="stBody">${false?`<p class="h" style="margin:0 0 8px">Configuração deste bloco em JSON. Somente leitura.</p><textarea class="json" readonly>${esc(JSON.stringify({type:n.t,data:n.d},null,2))}</textarea>`:cfg(n)}</div>${outColorsHTML(n)}</section>
</div>
  <div class="sfoot">${n.t!=='note'?`<button class="btn" id="runFrom" data-ann="12"><svg class="i" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>Testar a partir daqui</button>`:'<span style="flex:1"></span>'}${n.t!=='start'?`<button class="btn icon danger" id="delN" title="Excluir (Del)" aria-label="Excluir">${IC_DEL}</button>`:''}${hasN?'<button class="btn pri" id="okN">OK</button>':''}</div>`;}
function textPrev(){$$('#side [data-vt]').forEach(ta=>{if(ta.classList.contains('json'))return;let pv=ta.parentElement.querySelector(':scope > .tprev');const has=/\{\{/.test(ta.value);
 if(!has){pv?.remove();return;}if(!pv){pv=document.createElement('div');pv.className='tprev';(ta._rte||ta).after(pv);}pv.innerHTML='<b>O cliente vai ver:</b> '+esc(fill(ta.value).replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,x)=>'['+vlabel(x)+']'));});}
function sumProb(PR){const e=PR.filter(p=>p.lv==='e'),w=PR.filter(p=>p.lv==='w');const ow=w.filter(p=>/^(Saída|Se der)/.test(p.m)),rw=w.filter(p=>!ow.includes(p));
 return e.map(p=>`<div class="alert e">${esc(p.m)}</div>`).join('')+rw.map(p=>`<div class="alert">${esc(p.m)}</div>`).join('')+(ow.length?`<div class="alert">${ow.length===1?esc(ow[0].m):`${ow.length} saídas sem próximo passo. No mapa, puxe a bolinha de cada saída até o bloco seguinte.`}</div>`:'');}
function outsTab(n){const o=outs(n);
 return `<div class="olist">${o.map(x=>{const e=S.edges.find(y=>y.f===n.id&&y.o===x.k);return `<div class="o"><span style="${x.x?'color:#b45309':''}">${esc(x.l)}</span><select data-route="${x.k}" aria-label="Destino de ${esc(x.l)}"><option value="">— sem destino —</option>${S.nodes.filter(y=>y.id!==n.id&&y.t!=='start'&&y.t!=='note').map(y=>`<option value="${y.id}"${e&&e.t===y.id?' selected':''}>${esc(y.name)}</option>`).join('')}</select></div>`;}).join('')}</div><p class="h" style="font-size:12px;color:var(--muted)">Linhas tracejadas são exceções (resposta inválida, tempo esgotado, erro). Toda saída deveria terminar num atendente ou no fim da conversa.</p>`;}
function datTab(){const v=vars();let g='';return `<p style="font-size:13px;color:var(--muted);margin:0 0 4px">Clique para copiar o código. ${Object.keys(VAL).length?'Valores do último teste em verde.':'Rode um teste para ver valores reais.'}</p>
 <table class="vt">${v.map(x=>{const hd=x.g!==g?(g=x.g,`<tr><th colspan="2">${esc(x.g)}</th></tr>`):'';return hd+`<tr><td>${esc(x.l)}<br><code>{{${esc(x.t)}}}</code></td><td style="text-align:right"><button class="mini" data-copy="{{${esc(x.t)}}}">Copiar</button>${VAL[x.t]?`<br><span class="sv">${esc(VAL[x.t])}</span>`:x.ex?`<br><span style="font-size:12px;color:var(--muted)">ex.: ${esc(x.ex)}</span>`:''}</td></tr>`;}).join('')}</table>
 <p class="h" style="font-size:12px;color:var(--muted)">Campos customizados de contato, empresa e atendimento viram variável pelo identificador (ex.: <code>{{cpf}}</code>). Cadastre em Configurações › Dados.</p>`;}

/* Seleção de vários blocos: Shift + clique soma ou tira um bloco; Shift + arrastar no fundo desenha um retângulo. */
let msel=new Set();
function paintSel(){$$('#nodes .nd').forEach(e=>e.classList.toggle('sel',e.id===sel||msel.has(e.id)));const b=$('#mselBar');const k=msel.size;
 if(b){b.classList.toggle('on',k>1);b.querySelector('b').textContent=`${k} blocos selecionados`;}plusVis();}
function clearMsel(){if(!msel.size)return;msel.clear();paintSel();}
async function delMany(){const ids=[...msel].filter(id=>N(id)&&N(id).t!=='start');if(!ids.length)return toast('O Início não pode ser excluído');
 const k=S.edges.filter(e=>ids.includes(e.f)||ids.includes(e.t)).length;
 if(!await ask(`Excluir ${ids.length} bloco${ids.length>1?'s':''}?`,`${ids.map(id=>'“'+N(id).name+'”').slice(0,4).join(', ')}${ids.length>4?' e outros':''}${k?` e ${k} ligaç${k>1?'ões':'ão'}`:''} serão removidos. Dá para desfazer com Ctrl+Z.`))return;
 commit();S.nodes=S.nodes.filter(n=>!ids.includes(n.id));S.edges=S.edges.filter(e=>!ids.includes(e.f)&&!ids.includes(e.t));msel.clear();sel=null;render();side();paintSel();toast(`${ids.length} blocos excluídos · Ctrl+Z desfaz`);}
function select(id){if(testing)return;if(id&&selE)selE=null;if(msel.size){msel.clear();queueMicrotask(paintSel);}const ch=sel!==id;if(ch&&sel&&N(sel))saveNow();sel=id;if(ch)stab='cfg';$$('#nodes .nd').forEach(e=>e.classList.toggle('sel',e.id===id));plusVis();side();}
new MutationObserver(()=>{const s=$('#side');$('#ndvBg').classList.toggle('on',s.classList.contains('mob')&&s.classList.contains('ndv'));}).observe($('#side'),{attributes:true,attributeFilter:['class']});
$('#ndvBg').onclick=()=>$('#side').classList.remove('mob');
$('#side').addEventListener('input',e=>{if(e.target.matches('[data-vt]'))textPrev();});
new MutationObserver(()=>{if($('#side').classList.contains('ndv'))textPrev();}).observe($('#side'),{childList:true});
new MutationObserver(m=>{const s=$('#side');m.forEach(r=>{const was=(r.oldValue||'').split(' ');if(was.includes('mob')&&was.includes('ndv')&&!s.classList.contains('mob'))saveNow();});}).observe($('#side'),{attributes:true,attributeFilter:['class'],attributeOldValue:true});
$('#side').addEventListener('click',e=>{if(e.target.closest('#okN'))$('#side').classList.remove('mob');});
{const sb=document.createElement('div');sb.id='mselBar';sb.innerHTML='<b></b><button class="btn danger" id="mselDel">Excluir</button><button class="btn quiet" id="mselClr">Limpar seleção</button><small>Arraste qualquer um para mover todos</small>';cv.appendChild(sb);$('#mselDel').onclick=()=>delMany();$('#mselClr').onclick=()=>clearMsel();}
{const mb=document.createElement('div');mb.className='mkbar';mb.setAttribute('role','toolbar');mb.setAttribute('aria-label','Ferramentas do fluxo');cv.appendChild(mb);const rb=$('#testBtn');rb.parentElement.remove();mb.append(rb,$('.tbar'),$('.zbar'));
 const isMac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);const MOD=isMac?'⌘':'Ctrl';
 const K=t=>`<kbd class="k">${t}</kbd>`;
 const kw=document.createElement('div');kw.className='kbar';kw.innerHTML=`<button class="btn icon quiet" id="keysBtn" title="Atalhos do teclado e do mouse" aria-label="Atalhos do teclado e do mouse" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg></button>
  <div class="pop keys" id="keysPop" role="dialog" aria-label="Atalhos"><h4>Atalhos</h4><dl>
  <dt>${K('Espaço')} + arrastar</dt><dd>Mover o mapa (aparece a mãozinha)</dd>
  <dt>Arrastar no fundo</dt><dd>Selecionar vários blocos</dd>
  <dt>${K('Shift')} ou ${K(MOD)} + clique</dt><dd>Somar ou tirar um bloco da seleção</dd>
  <dt>Rolar</dt><dd>Mover o mapa (${K('Shift')} vai para os lados)</dd>
  <dt>Pinçar ou ${K(MOD)} + rolar</dt><dd>Zoom</dd>
  <dt>${K(MOD)} ${K('C')} · ${K(MOD)} ${K('V')}</dt><dd>Copiar e colar blocos</dd>
  <dt>${K(MOD)} ${K('D')}</dt><dd>Duplicar bloco</dd>
  <dt>${K('Delete')}</dt><dd>Excluir o bloco ou a linha selecionada</dd>
  <dt>${K(MOD)} ${K('Z')}</dt><dd>Desfazer</dd>
  <dt>${K('Tab')}</dt><dd>Adicionar bloco</dd>
  <dt>${K('Esc')}</dt><dd>Fechar ou limpar a seleção</dd></dl></div>`;
 mb.appendChild(kw);$('#keysBtn').onclick=e=>{e.stopPropagation();const p=$('#keysPop');p.classList.toggle('on');$('#keysBtn').setAttribute('aria-expanded',p.classList.contains('on'));};
 addEventListener('click',e=>{if(!e.target.closest('#keysPop,#keysBtn'))$('#keysPop')?.classList.remove('on');});
 const hint=document.createElement('div');hint.className='cvhint';hint.innerHTML=`Segure ${K('Espaço')} e arraste para mover o mapa`;cv.appendChild(hint);}
function openNode(id){if(testing)return;select(id);$('#side').classList.add('mob');}

function lbFieldHTML(n){
 const tag='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>';
 if(!n.lb)return `<div class="lbf off"><button type="button" class="lbadd" id="lbAdd">${tag}Adicionar etiqueta de destaque</button></div>`;
 const c=n.lb.c;
 return `<div class="f lbf"><div class="lb">${tag}Etiqueta de destaque</div><div class="lbrow">
  <input type="text" id="nLbl" maxlength="24" value="${esc(n.lb.t||'')}" placeholder="ex.: Revisar, Importante, Vendas" aria-label="Texto da etiqueta">
  <div class="lbcwrap"><button type="button" class="lbcbtn" id="lbCol" aria-haspopup="listbox" aria-expanded="false" title="Cor da etiqueta"><i style="background:${c}"></i><span>${lbName(c)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="m6 9 6 6 6-6"/></svg></button>
   <div class="lbpop" id="lbPop" role="listbox" aria-label="Cor da etiqueta">${LBG.map(([g,cs])=>`<div class="lbg"><small>${g}</small><div class="lbgs">${cs.map(([cc,l])=>`<button type="button" role="option" data-lbc="${cc}" style="background:${cc}" title="${l}" aria-label="${l}" aria-selected="${cc===c}"></button>`).join('')}</div></div>`).join('')}</div></div>
  <button type="button" class="btn icon quiet lbrm" id="lbRm" title="Remover etiqueta" aria-label="Remover etiqueta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div></div>`;}
function lbRefresh(){const n=N(sel);const w=$('#side .lbf');if(!n||!w)return;w.outerHTML=lbFieldHTML(n);}
/* ---------- edição ---------- */
let edT;
function touch(){if(!edT)commit();clearTimeout(edT);edT=setTimeout(()=>edT=null,900);saving();}
function cleanEdges(){S.edges=S.edges.filter(e=>{const n=N(e.f),t=N(e.t);return n&&t&&outs(n).some(o=>o.k===e.o);});}
function refresh(full){cleanEdges();render();if(full){const sc=$('#side .sc')?.scrollTop;side();if(sc&&$('#side .sc'))$('#side .sc').scrollTop=sc;}}
$('#side').addEventListener('input',e=>{const t=e.target;const n=N(sel);
 if(t.id==='trgSel'){commit();S.trigger=t.value;if(S.trigger==='start')S.isDefault=true;setChip();refresh(true);return;}
 if(t.id==='inactMin'){touch();S.inact=Math.max(1,+t.value||1);setChip();render();return;}
 if(!n)return;
 if(t.id==='nName'){n.name=t.value;touch();render();return;}
 if(t.id==='nLbl'){const v=t.value.trim();n.lb={t:v,c:n.lb?.c||LBC[0][0]};touch();render();return;}
 if(t.dataset.k){touch();let v=t.type==='checkbox'?t.checked:t.dataset.num!==undefined?(t.value===''?'':+t.value):t.value;setP(n.d,t.dataset.k,v);
  if(t.dataset.k==='provider'){n.d.action='';n.d.inputs={};}if(t.dataset.k==='action'){n.d.inputs={};}
  if(t.dataset.k==='template'){n.d.params={};}
  if(/\.s$/.test(t.dataset.k)){const f=getP(n.d,t.dataset.k.slice(0,-2));f.v='';f.op='eq';f.val=f.s==='biz'?'Sim':'';}
  const cnt=t.closest('.f')?.querySelector('[data-cnt]');if(cnt&&t.maxLength>0)cnt.textContent=`${t.value.length}/${t.maxLength}`;
  const pv=$('#side .prev');if(pv&&!t.dataset.re){const np=document.createElement('div');np.innerHTML=prevWA(n);pv.closest('.f')?.replaceWith(np.firstElementChild);}
  if(t.dataset.vt!==undefined)acCheck(t);
  refresh(t.dataset.re!==undefined);return;}
 if(t.dataset.route!==undefined){commit();S.edges=S.edges.filter(x=>!(x.f===n.id&&x.o===t.dataset.route));if(t.value)S.edges.push({f:n.id,o:t.dataset.route,t:t.value});render();return;}});
$('#side').addEventListener('keydown',e=>{const inp=e.target.closest?.('.kwi input');if(!inp)return;const box=inp.closest('.kwi');const v=inp.value.replace(/,/g,'').trim();
 if((e.key==='Tab'&&!e.shiftKey&&v)||e.key==='Enter'||e.key===','){e.preventDefault();e.stopPropagation();if(v)kwSet(box,[...kwGet(box),v]);return;}
 if(e.key==='Backspace'&&!inp.value){const l=kwGet(box);if(l.length){e.preventDefault();e.stopPropagation();kwSet(box,l.slice(0,-1));}}},true);
$('#side').addEventListener('input',e=>{const inp=e.target.closest?.('.kwi input');if(!inp||!inp.value.includes(','))return;e.stopImmediatePropagation();const parts=inp.value.split(',');const last=parts.pop();
 kwSet(inp.closest('.kwi'),[...kwGet(inp.closest('.kwi')),...parts]);const ni=document.activeElement;if(ni&&ni.closest?.('.kwi'))ni.value=last.trimStart();},true);
$('#side').addEventListener('focusout',e=>{const inp=e.target.closest?.('.kwi input');if(!inp||!inp.value.trim())return;const box=inp.closest('.kwi');const v=inp.value.trim();inp.value='';setTimeout(()=>{const nb=$(`#side .kwi[data-kw="${box.dataset.kw}"]`);if(nb){const keep=document.activeElement;kwSet(nb,[...kwGet(nb),v]);if(keep&&keep!==document.body&&!keep.closest('.kwi'))keep.focus?.();}},0);});
$('#side').addEventListener('click',e=>{const x=e.target.closest('[data-kwx]');if(x){const box=x.closest('.kwi');const l=kwGet(box);l.splice(+x.dataset.kwx,1);kwSet(box,l);return;}const box=e.target.closest('.kwi');if(box)box.querySelector('input').focus();});
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-rx]');if(!b)return;const n=N(sel);if(!n)return;commit();n.d.regex=b.dataset.rx;refresh(true);saving();});
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-oc]');if(!b)return;const n=N(sel);if(!n)return;commit();const k=b.dataset.oc,c=b.dataset.c;n.oc=n.oc||{};if(c)n.oc[k]=c;else delete n.oc[k];if(!Object.keys(n.oc).length)delete n.oc;
 const row=b.closest('.ocr');row.querySelectorAll('[data-oc]').forEach(x=>x.setAttribute('aria-checked',x===b));row.querySelector('.ocd').style.background=eColor(n,k);render();saving();});
$('#side').addEventListener('click',e=>{const n=N(sel);if(!n)return;
 if(e.target.closest('#lbAdd')){commit();n.lb={t:'',c:LBC[0][0]};lbRefresh();$('#nLbl')?.focus();saving();return;}
 if(e.target.closest('#lbRm')){commit();delete n.lb;lbRefresh();render();saving();toast('Etiqueta removida · Ctrl+Z desfaz');return;}
 if(e.target.closest('#lbCol')){const p=$('#lbPop'),on=!p.classList.contains('on');p.classList.toggle('on',on);$('#lbCol').setAttribute('aria-expanded',on);if(on)p.querySelector('[aria-selected=true]')?.focus();return;}
 const b=e.target.closest('[data-lbc]');if(b&&n.lb){commit();n.lb.c=b.dataset.lbc;lbRefresh();render();saving();$('#lbCol')?.focus();return;}
 if(!e.target.closest('#lbPop'))$('#lbPop')?.classList.remove('on');});
$('#side').addEventListener('keydown',e=>{const p=$('#lbPop');if(!p||!p.classList.contains('on'))return;
 if(e.key==='Escape'){e.stopPropagation();e.preventDefault();p.classList.remove('on');$('#lbCol').focus();return;}
 const bs=[...p.querySelectorAll('[data-lbc]')];const i=bs.indexOf(document.activeElement);if(i<0)return;
 const mv={ArrowRight:1,ArrowLeft:-1,ArrowDown:8,ArrowUp:-8}[e.key];if(mv){e.preventDefault();bs[Math.max(0,Math.min(bs.length-1,i+mv))].focus();}},true);
$('#side').addEventListener('click',e=>{const t=e.target;const n=N(sel);
 if(t.id==='mclose'){$('#side').classList.remove('mob');sel=null;render();side();return;}
 if(!n)return;
 const st=t.closest('[data-st]');if(st){stab=st.dataset.st;side();return;}
 const sg=t.closest('[data-seg]');if(sg){commit();setP(n.d,sg.dataset.seg,sg.dataset.v);refresh(true);return;}
 const ad=t.closest('[data-add]');if(ad){commit();const arr=getP(n.d,ad.dataset.add);arr.push(newItem(ad.dataset.add.split('.').pop()));refresh(true);return;}
 const dl=t.closest('[data-del]');if(dl){commit();getP(n.d,dl.dataset.del).splice(+dl.dataset.i,1);refresh(true);saving();toast('Removido · Ctrl+Z desfaz');return;}
 const mv=t.closest('[data-mv]');if(mv){commit();const a=getP(n.d,mv.dataset.mv),i=+mv.dataset.i,j=i+ +mv.dataset.dir;[a[i],a[j]]=[a[j],a[i]];refresh(true);return;}
 const ta=t.closest('[data-tagadd]');if(ta){commit();const k=ta.dataset.tagadd;const l=kwL(n.d[k]);if(!l.includes(ta.dataset.t))l.push(ta.dataset.t);n.d[k]=l.join(', ');refresh(true);return;}
 const vp=t.closest('[data-vp]');if(vp){const inp=$('#side').querySelector(`[data-k="${CSS.escape(vp.dataset.vp)}"]`);if(inp)openPicker(inp,vp);return;}
 const cp=t.closest('[data-copy]');if(cp){try{navigator.clipboard.writeText(cp.dataset.copy).then(()=>toast('Copiado: '+cp.dataset.copy),()=>toast(cp.dataset.copy));}catch(_){toast(cp.dataset.copy);}return;}
 if(t.id==='fakeUp'){commit();n.d.link='https://arquivos.atendo.cloud/uploads/'+({image:'foto.jpg',video:'video.mp4',document:'catalogo.pdf',sticker:'figurinha.webp'}[n.d.type]);refresh(true);toast('Arquivo enviado (simulado)');return;}
 if(t.id==='delN')return delNode(n.id);
 if(t.id==='dupN')return dupNode(n.id);
 if(t.id==='runFrom')return startTest(n.id);
 if(t.id==='tryApi'){toast(n.d.endpoint?`${n.d.verb} ${n.d.endpoint} → 200 OK em 182 ms. Resposta em {{api.json}}`:'Informe o endpoint para testar');return;}});
/* Toda ação que apaga ou substitui algo passa por aqui antes. */
function ask(title,msg,ok='Excluir'){return new Promise(res=>{const m=$('#cfMod');$('#cfT').textContent=title;$('#cfM').textContent=msg;$('#cfOk').textContent=ok;m.classList.add('on');
 const prev=document.activeElement;const done=v=>{m.classList.remove('on');removeEventListener('keydown',kd,true);$('#cfOk').onclick=$('#cfNo').onclick=m.onclick=null;prev?.focus?.();res(v);};
 const kd=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done(false);}else if(e.key==='Tab'){e.preventDefault();(document.activeElement===$('#cfOk')?$('#cfNo'):$('#cfOk')).focus();}else if(e.key==='Delete'||e.key==='Backspace'){e.stopPropagation();}};
 addEventListener('keydown',kd,true);$('#cfOk').onclick=()=>done(true);$('#cfNo').onclick=()=>done(false);m.onclick=e=>{if(e.target===m)done(false);};setTimeout(()=>$('#cfNo').focus(),0);});}
const flowHasWork=()=>S.nodes.filter(n=>n.t!=='start'&&n.t!=='note').length>0;
async function delNode(id){const n=N(id);if(!n)return;if(n.t==='start')return toast('O Início não pode ser excluído');
 const k=S.edges.filter(e=>e.f===id||e.t===id).length;
 if(!await ask(`Excluir o bloco “${n.name}”?`,k?`As ${k} ligaç${k>1?'ões':'ão'} dele também ser${k>1?'ão':'á'} removida${k>1?'s':''}. Dá para desfazer com Ctrl+Z.`:'Dá para desfazer com Ctrl+Z.'))return;
 doDelNode(id);}
function doDelNode(id){if(N(id).t==='start')return toast('O Início não pode ser excluído');commit();S.nodes=S.nodes.filter(n=>n.id!==id);S.edges=S.edges.filter(e=>e.f!==id&&e.t!==id);sel=null;render();side();toast('Bloco excluído · Ctrl+Z desfaz');}
/* Ctrl+C / Ctrl+V: copia o bloco selecionado (ou vários) com as ligações entre eles; colar cria cópias ao lado. */
let clip=null,pasteN=0;
function copyNodes(){const ids=(msel.size>1?[...msel]:sel?[sel]:[]).filter(id=>N(id)&&N(id).t!=='start');if(!ids.length)return toast(sel&&N(sel)?.t==='start'?'O Início não pode ser copiado':'Selecione um bloco para copiar');
 clip={nodes:clone(ids.map(N)),edges:clone(S.edges.filter(e=>ids.includes(e.f)&&ids.includes(e.t)))};pasteN=0;toast(ids.length>1?`${ids.length} blocos copiados`:`“${N(ids[0]).name}” copiado`);}
function pasteNodes(){if(!clip)return toast('Nada copiado ainda. Selecione um bloco e use Ctrl+C');commit();pasteN++;const idm={},km={};
 const re=o=>{if(Array.isArray(o))o.forEach(re);else if(o&&typeof o==='object'){if(o.id){const nw=oid();km[o.id]=nw;o.id=nw;}Object.values(o).forEach(re);}};
 const add=clip.nodes.map(n=>{const c=clone(n);idm[n.id]=c.id=nid();c.x+=40*pasteN;c.y+=40*pasteN;if(clip.nodes.length===1)c.name+=' (cópia)';re(c.d);if(c.oc)c.oc=Object.fromEntries(Object.entries(c.oc).map(([k,v])=>[km[k]||k,v]));S.nodes.push(c);return c.id;});
 clip.edges.forEach(e=>S.edges.push({f:idm[e.f],o:km[e.o]||e.o,t:idm[e.t]}));render();
 if(add.length>1){sel=null;side();msel=new Set(add);paintSel();}else select(add[0]);toast(add.length>1?`${add.length} blocos colados`:'Bloco colado');}
function dupNode(id){const n=N(id);if(n.t==='start')return toast('Só pode haver um Início');commit();const c=clone(n);c.id=nid();c.x+=30;c.y+=40;c.name+=' (cópia)';
 const re=o=>{if(Array.isArray(o))o.forEach(re);else if(o&&typeof o==='object'){if(o.id)o.id=oid();Object.values(o).forEach(re);}};re(c.d);S.nodes.push(c);render();select(c.id);}

/* variáveis: seletor e autocompletar {{ */
let acTa=null,acI=0,acMode='ac',acPos=null;
function acRender(q){const ac=$('#ac');const it=vars().filter(v=>!q||(v.l+' '+v.t).toLowerCase().includes(q.toLowerCase()));let g='';
 const list=it.map((v,i)=>{const hd=v.g!==g?(g=v.g,`<div class="g">${esc(v.g)}</div>`):'';return hd+`<button data-v="${esc(v.t)}" class="${i===acI?'act':''}"><span>${esc(v.l)}</span><small>${v.ex?'ex.: '+esc(v.ex):''}</small></button>`;}).join('')||'<div class="g">Nada encontrado</div>';
 if(acMode==='pick'){const qq=ac.querySelector('input');if(qq){ac.querySelector('.ls2').innerHTML=list;return;}ac.innerHTML=`<input placeholder="Buscar: nome, telefone, e-mail…" aria-label="Buscar dado do cliente"><div class="ls2">${list}</div>`;}else ac.innerHTML=list;}
function place(el){const r=el.getBoundingClientRect();const ac=$('#ac');ac.style.left=Math.max(8,Math.min(r.left,innerWidth-310))+'px';ac.style.top=(r.bottom+4+360>innerHeight?Math.max(8,r.top-364):r.bottom+4)+'px';ac.classList.add('on');}
function acCheck(ta){if(ta._rte)return;acPos=null;const before=ta.value.slice(0,ta.selectionStart);const m=before.match(/\{\{([\w.]*)$/);if(!m){if(acMode==='ac')$('#ac').classList.remove('on');return;}acMode='ac';acTa=ta;acI=0;acRender(m[1]);place(ta);}
function openPicker(inp,btn){acMode='pick';acTa=inp;acPos=document.activeElement===inp?inp.selectionStart:inp.value.length;acI=0;$('#ac').innerHTML='';acRender('');place(btn);setTimeout(()=>$('#ac input')?.focus(),0);}
$('#ac').addEventListener('input',e=>{if(e.target.tagName==='INPUT'){acI=0;acRender(e.target.value);}});
/* Campos de texto com etiquetas: o cliente vê “Nome do contato” em vez de {{user.first_name}}.
   O campo original continua escondido por trás e guarda o texto com os códigos. */
function varLabel(t){const v=vars().find(x=>x.t===t);return v?v.l:t.replace(/[_.]/g,' ');}
const chipHTML=t=>`<span class="vchip" contenteditable="false" data-t="${esc(t)}" title="Muda em cada conversa">${esc(varLabel(t))}</span>`;
function rteHTML(v){let h=esc(v).replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,t)=>chipHTML(t)).replace(/\n/g,'<br>');if(v.endsWith('\n'))h+='<br>';return h;}
function rteSer(el){if(!el.textContent.replace(/[\u200B\s]/g,'')&&!el.querySelector('.vchip'))return '';let o='';const w=n=>{if(n.nodeType===3)o+=n.data.replace(/​/g,'');else if(n.classList&&n.classList.contains('vchip'))o+='{{'+n.dataset.t+'}}';else if(n.nodeName==='BR')o+='\n';
  else{if(/^(DIV|P)$/.test(n.nodeName)&&o&&!o.endsWith('\n'))o+='\n';n.childNodes.forEach(w);}};el.childNodes.forEach(w);
 if(el.lastChild&&el.lastChild.nodeName==='BR'&&o.endsWith('\n\n'))o=o.slice(0,-1);return o;}
function rteSync(r){const ta=r._ta,v=rteSer(r);ta.value=v;r._busy=true;ta.dispatchEvent(new Event('input',{bubbles:true}));r._busy=false;r.classList.toggle('empty',!v);}
function rteSave(r){const s=getSelection();if(s.rangeCount&&r.contains(s.anchorNode))r._rng=s.getRangeAt(0).cloneRange();}
function rteAc(r){const s=getSelection();const n=s.anchorNode;if(!n||n.nodeType!==3||!r.contains(n)){if(acMode==='ac')$('#ac').classList.remove('on');return;}
 const m=n.data.slice(0,s.anchorOffset).match(/\{\{([\w.]*)$/);if(!m){if(acMode==='ac')$('#ac').classList.remove('on');return;}acMode='ac';acTa=r._ta;acI=0;acRender(m[1]);place(r);}
function rteInsert(r,t,typed){r.focus();const s=getSelection();let g=r._rng&&r.contains(r._rng.startContainer)?r._rng:null;if(!g){g=document.createRange();g.selectNodeContents(r);g.collapse(false);}
 s.removeAllRanges();s.addRange(g);
 if(typed){const n=g.startContainer;if(n.nodeType===3){const m=n.data.slice(0,g.startOffset).match(/\{\{([\w.]*)$/);if(m){const st=g.startOffset-m[0].length;n.deleteData(st,m[0].length);g.setStart(n,st);g.collapse(true);}}}
 const tmp=document.createElement('span');tmp.innerHTML=chipHTML(t);const chip=tmp.firstChild,after=document.createTextNode('​');
 g.insertNode(after);g.insertNode(chip);g.setStart(after,1);g.collapse(true);s.removeAllRanges();s.addRange(g);rteSave(r);rteSync(r);}
function enhanceRte(){$$('#side textarea[data-vt]:not([data-rte]):not(.json),#side input[data-vt]:not([data-rte])').forEach(ta=>{if(ta.dataset.k==='source')return;ta.dataset.rte='1';
 const one=ta.tagName==='INPUT',r=document.createElement('div');r.className='rte'+(one?' one':'')+(ta.value?'':' empty');r.contentEditable='true';r.setAttribute('role','textbox');r.setAttribute('aria-multiline',String(!one));
 const lb=ta.closest('.f')?.querySelector('.lb');if(lb)r.setAttribute('aria-label',lb.textContent.trim());r.dataset.ph=ta.placeholder||'';r.innerHTML=rteHTML(ta.value);ta._rte=r;r._ta=ta;ta.classList.add('ss-hid');ta.after(r);
 ['keyup','mouseup','focus'].forEach(ev=>r.addEventListener(ev,()=>rteSave(r)));
 r.addEventListener('input',()=>{rteSave(r);rteSync(r);rteAc(r);});
 r.addEventListener('keydown',e=>{if(e.key==='Enter'){if($('#ac').classList.contains('on'))return;e.preventDefault();if(!one)document.execCommand('insertLineBreak');}});
 r.addEventListener('paste',e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,one?t.replace(/\s*\n\s*/g,' '):t);});});}
$('#side').addEventListener('input',e=>{const t=e.target;if(t._rte&&!t._rte._busy){t._rte.innerHTML=rteHTML(t.value);t._rte.classList.toggle('empty',!t.value);}},true);
function insVar(ta,v,fromAc){if(ta._rte&&ta.dataset.k!=='source'){$('#ac').classList.remove('on');rteInsert(ta._rte,v,fromAc);return;}const isSrc=['source'].includes(ta.dataset.k);const pos=(!fromAc&&acPos!=null)?acPos:(ta.selectionStart??ta.value.length);let b=ta.value.slice(0,pos),a=ta.value.slice(pos);if(fromAc)b=b.replace(/\{\{([\w.]*)$/,'');const ins=isSrc?v:'{{'+v+'}}';ta.value=isSrc?ins:b+ins+a;ta.focus();try{ta.selectionStart=ta.selectionEnd=(isSrc?ins:b+ins).length;}catch(_){}
 $('#ac').classList.remove('on');ta.dispatchEvent(new Event('input',{bubbles:true}));}
$('#ac').addEventListener('mousedown',e=>{const b=e.target.closest('[data-v]');if(b&&acTa){e.preventDefault();insVar(acTa,b.dataset.v,acMode==='ac');}});
document.addEventListener('keydown',e=>{const ac=$('#ac');if(!ac.classList.contains('on'))return;const bs=[...ac.querySelectorAll('button')];if(!bs.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();acI=(acI+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,i)=>b.classList.toggle('act',i===acI));bs[acI].scrollIntoView({block:'nearest'});}
 else if(e.key==='Enter'||(e.key==='Tab'&&acMode==='ac')){e.preventDefault();e.stopPropagation();insVar(acTa,bs[acI].dataset.v,acMode==='ac');}else if(e.key==='Escape'){ac.classList.remove('on');}},true);

/* ---------- tema ---------- */
function setTheme(p){localStorage.setItem('construtor-tema',p);window.__applyTheme();syncTheme();}
function syncTheme(){const d=document.documentElement,dark=d.dataset.theme==='dark',p=d.dataset.themePref;
 const b=$('#themeBtn');if(b){b.title=dark?'Modo claro':'Modo escuro';b.setAttribute('aria-label',dark?'Mudar para o modo claro':'Mudar para o modo escuro');}
 $$('[data-thm]').forEach(x=>x.setAttribute('aria-checked',x.dataset.thm===p));}
$('#themeBtn').onclick=()=>{const dark=document.documentElement.dataset.theme==='dark';setTheme(dark?'light':'dark');toast(dark?'Modo claro':'Modo escuro');};
$('#morePop').addEventListener('click',e=>{const b=e.target.closest('[data-thm]');if(!b)return;e.stopPropagation();setTheme(b.dataset.thm);});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncTheme);syncTheme();
/* ---------- teclado ---------- */
/* Segurar a barra de espaço liga a “mãozinha”: arrastar move o mapa. Soltar volta ao cursor normal. */
let spaceDown=false;
const typingEl=t=>t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
addEventListener('keydown',e=>{if(e.code!=='Space'||typingEl(e.target)||$('#side').classList.contains('ndv')&&$('#side').classList.contains('mob')||$('.mod.on'))return;e.preventDefault();if(!spaceDown){spaceDown=true;cv.classList.add('space');}},true);
addEventListener('keyup',e=>{if(e.code!=='Space')return;spaceDown=false;cv.classList.remove('space');});
const modSync=e=>cv.classList.toggle('addsel',!testing&&(e.shiftKey||e.metaKey||e.ctrlKey));
addEventListener('keydown',modSync,true);addEventListener('keyup',modSync,true);cv.addEventListener('pointermove',modSync);
addEventListener('blur',()=>{spaceDown=false;cv.classList.remove('space','addsel');});
addEventListener('keydown',e=>{const tg=e.target.tagName;const typing=tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||e.target.isContentEditable;if($('#cfMod').classList.contains('on'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!typing){e.preventDefault();e.shiftKey?redo():undo();return;}
 if(e.key==='Escape'&&!testing){if($('.pal').classList.contains('on')){closePal();return;}if($('#side').classList.contains('mob')){$('#side').classList.remove('mob');return;}}
 if(typing||$('#proto').style.display==='none')return;
 if(e.key==='Enter'&&sel&&!testing){e.preventDefault();openNode(sel);return;}
 if(e.key==='Tab'&&!$('#aiMod').classList.contains('on')&&(document.activeElement===document.body||cv.contains(document.activeElement))){e.preventDefault();const s=sel&&N(sel);
  if(s&&s.t!=='note'){const fo=outs(s).find(o=>!S.edges.some(x=>x.f===s.id&&x.o===o.k));if(fo){const r=document.getElementById(s.id).getBoundingClientRect();openQA({mode:'out',n:s.id,o:fo.k},r.right+20,r.top,`Continuar a partir de “${fo.l}”`);return;}}
  const r=cv.getBoundingClientRect();const p=toW(r.left+r.width/2,r.top+r.height/2);openQA(freeSpot(p.x-135,p.y-60),0,0,'Novo bloco solto no canvas');}
 if((e.key==='Delete'||e.key==='Backspace')&&selE&&!testing){e.preventDefault();delEdge(selE);return;}
 if(e.key==='Escape'&&selE){selE=null;edgeVis();}
 if((e.key==='Delete'||e.key==='Backspace')&&msel.size>1){e.preventDefault();delMany();return;}
 if((e.key==='Delete'||e.key==='Backspace')&&sel&&!testing){e.preventDefault();delNode(sel);return;}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'&&sel){e.preventDefault();dupNode(sel);}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'&&!getSelection().toString()){e.preventDefault();copyNodes();return;}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='v'){e.preventDefault();pasteNodes();return;}
 if(e.key==='Escape'){closeQA();if(sel&&N(sel))saveNow();sel=null;render();side();}});
$('#flowBtn').onclick=()=>{sel=null;stab='cfg';render();side();$('#side').classList.add('mob');};

/* ---------- topo ---------- */
$('#undo').onclick=undo;$('#redo').onclick=redo;
$('#botName').addEventListener('input',e=>{S.name=e.target.value;saving();});
$('#trgChip').onclick=()=>{sel=null;stab='cfg';render();side();$('#side').classList.add('mob');};
$('#probBtn').onclick=()=>$('#probPop').classList.toggle('on');
$('#probPop').addEventListener('input',e=>{if(e.target.id!=='probQ')return;const q=e.target.value.toLowerCase();$$('#probPop .pgrp').forEach(p=>p.style.display=p.dataset.q.includes(q)?'':'none');});
$('#probPop').addEventListener('click',e=>{const p=e.target.closest('[data-go]');if(p){$('#probPop').classList.remove('on');showProblem(p.dataset.go,p.dataset.m);}});
$('#ioBtn').onclick=()=>{$('#morePop').classList.remove('on');$('#ioTxt').value=JSON.stringify(S,null,2);$('#ioErr').textContent='';$('#ioMod').classList.add('on');};
$('#ioClose').onclick=()=>$('#ioMod').classList.remove('on');
$('#ioMod').addEventListener('click',e=>{if(e.target.id==='ioMod')$('#ioMod').classList.remove('on');});
$('#ioCopy').onclick=()=>{const v=$('#ioTxt').value;try{navigator.clipboard.writeText(v).then(()=>toast('JSON copiado'),()=>{$('#ioTxt').select();toast('Selecionado: use Ctrl+C para copiar');});}catch(_){$('#ioTxt').select();toast('Selecionado: use Ctrl+C para copiar');}};
$('#ioImp').onclick=()=>{let o;try{o=JSON.parse($('#ioTxt').value);}catch(_){$('#ioErr').textContent='Não é um JSON válido.';return;}
 if(!validFlow(o)){$('#ioErr').textContent='Este JSON não parece um fluxo exportado daqui: precisa de nodes, edges, trigger e um bloco Início.';return;}
 ask('Substituir pelo fluxo importado?','O fluxo atual será trocado pelo que você colou. Dá para desfazer com Ctrl+Z.','Importar').then(ok=>{if(!ok)return;commit();adopt(o);sel=null;runCount={};ranEdges.clear();$('#ioMod').classList.remove('on');setChip();render();side();homeView();toast('Fluxo importado');});};
$('#addBtn').onclick=()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab'}));
$('#moreBtn').onclick=()=>$('#morePop').classList.toggle('on');
cv.addEventListener('mouseover',e=>{if(e.target.closest('.plus'))return;const nd=e.target.closest('.nd');const h=nd?nd.id:null;const ro=e.target.closest('.out');const o=ro?ro.dataset.o:null;if(h!==hov||o!==hovO){hov=h;hovO=o;plusVis();}});
cv.addEventListener('mouseleave',()=>{hov=null;hovO=null;plusVis();});
$('#pubBtn').onclick=async()=>{if(published)return toast('Esta versão já está publicada. Ao editar, o botão volta a ficar cinza.');showAll=true;render();const e=validate().filter(x=>x.lv==='e');if(e.length){$('#probPop').classList.add('on');toast(`Corrija ${e.length} erro${e.length>1?'s':''} para publicar. Clique no item para ir até o bloco.`);return;}
 const pb=$('#pubBtn');pb.setAttribute('aria-busy','true');try{clearTimeout(svT);await App.publish(S);published=true;setChip();toast('Fluxo publicado. Conversas novas seguem esta versão.');}catch(err){toast(err.message||'Não foi possível publicar. Tente de novo.');}finally{pb.removeAttribute('aria-busy');}};
$('#testBtn').onclick=()=>testing?stopTest():startTest();
$('#aiBtn').onclick=()=>{$('#morePop').classList.remove('on');$('#aiMod').classList.add('on');};
$('#aiClose').onclick=()=>$('#aiMod').classList.remove('on');
$('#aiMod').addEventListener('click',e=>{if(e.target.id==='aiMod')$('#aiMod').classList.remove('on');const t=e.target.closest('[data-t]');if(t){const go=()=>loadTpl(t.dataset.t);if(!flowHasWork())return go();ask('Trocar o fluxo atual?','O fluxo que está no mapa será substituído por este modelo. Dá para desfazer com Ctrl+Z.','Usar modelo').then(ok=>{if(ok)go();});}});
function loadTpl(t,save=true){showAll=false;tried.clear();if(save)commit();{const nm=S.name;S={triagem:tplTriagem,pedido:tplPedido,csat:tplCsat,blank:tplBlank}[t]();if(nm)S.name=nm;}sel=null;runCount={};ranEdges.clear();$('#aiMod').classList.remove('on');setChip();render();side();requestAnimationFrame(()=>{if(t!=='blank')tidy('h',false);else homeView();});}

/* ---------- simulador ---------- */
let runTok=0,waitFor=null,VAL={};
function startTest(from){{const P=validate();if(!showAll&&P.length){showAll=true;setTimeout(()=>toast(`${P.length} pendência${P.length>1?'s':''} marcada${P.length>1?'s':''} nos blocos. O teste roda mesmo assim.`),400);}showAll=true;}testing=true;runTok++;runCount={};ranEdges.clear();VAL={};curNode=null;$('#testBtn').querySelector('.lbl').textContent='Parar teste';
 $('#side').innerHTML=`<div class="sim"><div class="simh"><div><b>Testar fluxo</b><small>Sem publicar. Nada é enviado a contatos.</small></div><button class="btn sm" id="simR">Reiniciar</button><button class="btn icon quiet" id="simX" aria-label="Fechar teste" title="Fechar teste">✕</button></div>
  <div class="simo"><label title="Simula o horário comercial"><input type="checkbox" id="optH" checked> Em horário comercial</label><label title="APIs e lojas respondem"><input type="checkbox" id="optA" checked> APIs respondem</label><label title="Buscas encontram o cadastro"><input type="checkbox" id="optF" checked> Buscas acham cadastro</label><label title="Cliente tem chamados anteriores"><input type="checkbox" id="optT"> Tem chamados antigos</label></div>
  <div class="wap"><div class="wah"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="22" height="22"><path d="M15 5l-7 7 7 7"/></svg><span class="wav"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"/></svg></span><div class="wan"><b>Sua empresa</b><small id="waSt">online</small></div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="2.5" y="6.5" width="13" height="11" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></div>
  <div class="chat" id="chat" aria-live="polite"><div class="wdate">Hoje</div></div>
  <form class="simi" id="simF"><div class="wain"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="22" height="22"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="15" cy="10" r=".8" fill="currentColor"/></svg><input id="simIn" placeholder="Mensagem" title="Escreva como se fosse o cliente" aria-label="Mensagem do cliente" autocomplete="off"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="21" height="21"><path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.2 17.2a1.7 1.7 0 0 1-2.4-2.4L14.5 7"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="21" height="21"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></div><button aria-label="Enviar"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg></button></form></div></div>`;
 $('#side').classList.remove('ndv');$('#side').classList.add('mob');
 $('#simR').onclick=()=>startTest(from);$('#simX').onclick=stopTest;
 $('#simF').addEventListener('submit',e=>{e.preventDefault();const v=$('#simIn').value.trim();if(!v)return;$('#simIn').value='';userSays(v);});
 render();const st=from||S.nodes.find(n=>n.t==='start')?.id;sys(from?`Teste a partir de “${N(from).name}”`:`Gatilho: ${TR[S.trigger].n}`);
 run(st,runTok);}
function stopTest(){testing=false;runTok++;curNode=null;waitFor=null;$('#testBtn').querySelector('.lbl').textContent='Testar fluxo';$('#side').classList.remove('mob');render();side();}
const chat=()=>$('#chat');
function add(h){const c=chat();if(!c)return null;c.insertAdjacentHTML('beforeend',h);const el=c.lastElementChild;if(el.matches('.m.bot,.m.me')&&!el.querySelector('.wt'))el.insertAdjacentHTML('beforeend',WT(el.classList.contains('me')));c.scrollTop=c.scrollHeight;return el;}
const typingOn=()=>{const s=$('#waSt');if(s)s.textContent='digitando…';return add('<div class="typing"><i></i><i></i><i></i></div>');};
const typingOff=ty=>{ty?.remove();const s=$('#waSt');if(s)s.textContent='online';};
const sys=(t,c='')=>add(`<div class="m sys ${c}">${esc(t)}</div>`);
const EX=Object.fromEntries(SYSV.map(v=>[v[0],v[3]]));
const fill=t=>String(t||'').replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,a)=>VAL[a]??EX[a]??({'pedidos.0.number':'#1234','pedidos.0.status':'Enviado','cliente.id':'8812'}[a])??m);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function botSay(t,tok,typing=true,html){if(typing){const ty=typingOn();await sleep(500);typingOff(ty);}if(tok!==runTok)return;add(`<div class="m bot">${html??esc(fill(t))}</div>`);}
function follow(id,k,tok){const e=S.edges.find(x=>x.f===id&&x.o===k);ranEdges.add(id+'|'+k);if(!e){const o=outs(N(id)).find(x=>x.k===k);sys(`Saída “${o?.l||k}” sem destino. A conversa parou aqui.`,'e');curNode=null;render();return;}
 setTimeout(()=>run(e.t,tok),320);}
function keepVisible(id){const el=document.getElementById(id);if(!el)return;const r=el.getBoundingClientRect(),c=cv.getBoundingClientRect();if(r.left>c.left+20&&r.right<c.right-20&&r.top>c.top+20&&r.bottom<c.bottom-20)return;const n=N(id);view.x=c.width*0.35-(n.x+135)*view.k;view.y=c.height/2-(n.y+70)*view.k;$('#world').style.transition='transform .4s';applyView();setTimeout(()=>$('#world').style.transition='',420);}
const opt=id=>$('#'+id)?.checked;
function choose(id,tok,items,kind){const box=add(`<div class="opts">${items.map(o=>`<button data-c="${o.k}"><svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></svg>${esc(o.l)}</button>`).join('')}</div>`);waitFor={id,kind,tok,items};
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!waitFor||waitFor.id!==id)return;const o=items.find(x=>x.k===b.dataset.c);pick(o);});}
/* Lista do WhatsApp: as opções só aparecem ao tocar em “Ver opções”, numa janela que sobe de baixo. */
function chooseList(id,tok,d,items){waitFor={id,kind:'menu',tok,items};const lb=[...chat().querySelectorAll('.m.bot .wlb')].pop();if(!lb)return choose(id,tok,items,'menu');
 lb.classList.add('act');lb.setAttribute('role','button');lb.tabIndex=0;
 const open=()=>{if(!waitFor||waitFor.id!==id)return;let cur=null;const sh=document.createElement('div');sh.className='wsheet';
  sh.innerHTML=`<div class="wsb" role="dialog" aria-label="${esc(d.list.button||'Ver opções')}"><div class="wsh"><button class="wsx" aria-label="Fechar">✕</button><b>${esc(d.list.button||'Ver opções')}</b></div><div class="wsl">${d.list.sections.map(s=>`${s.title?`<div class="wst">${esc(s.title)}</div>`:''}${s.options.map(o=>`<label class="wso"><div><b>${esc(o.title)}</b>${o.desc?`<small>${esc(o.desc)}</small>`:''}</div><input type="radio" name="wso" value="${esc(o.id)}"></label>`).join('')}`).join('')}</div><div class="wsf"><button class="wss" disabled aria-label="Enviar"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg></button></div></div>`;
  $('.wap').appendChild(sh);sh.onclick=e=>{if(e.target===sh||e.target.closest('.wsx'))sh.remove();};
  sh.querySelectorAll('input').forEach(i=>i.onchange=()=>{cur=i.value;sh.querySelector('.wss').disabled=false;});
  sh.querySelector('.wss').onclick=()=>{const o=items.find(x=>x.k===cur);sh.remove();lb.classList.remove('act');lb.onclick=lb.onkeydown=null;if(o)pick(o);};};
 lb.onclick=open;lb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};}
function pick(o){const w=waitFor;chat().querySelectorAll('.opts button').forEach(x=>x.disabled=true);add(`<div class="m me">${esc(o.l)}</div>`);done();if(o.set)Object.assign(VAL,o.set);follow(w.id,o.to||o.k,w.tok);}
function cmp(a,op,b){a=String(a??'');b=String(b??'');const na=parseFloat(a.replace(',','.')),nb=parseFloat(b.replace(',','.'));const num=!isNaN(na)&&!isNaN(nb);const A=a.toLowerCase(),B=b.toLowerCase();
 return {eq:A===B,ne:A!==B,gt:num&&na>nb,lt:num&&na<nb,gte:num&&na>=nb,lte:num&&na<=nb,notnull:!!a,null:!a,in:kwL(B).includes(A),contains:A.includes(B),startswith:A.startsWith(B),endswith:A.endsWith(B)}[op];}
async function run(id,tok){if(tok!==runTok)return;const n=N(id);if(!n)return;curNode=id;runCount[id]=(runCount[id]||0)+1;render();keepVisible(id);const d=n.d;
 switch(n.t){
 case 'start':return follow(id,'next',tok);
 case 'send_text_message':await botSay(d.text,tok);return follow(id,'next',tok);
 case 'send_media_message':add(d.type==='sticker'?`<div class="m bot stkb">${waMedia(d)}</div>`:`<div class="m bot med">${waMedia(d)}${d.caption?`<div class="cap">${esc(fill(d.caption))}</div>`:''}</div>`);return follow(id,'next',tok);
 case 'send_template':{const t=TEMPLATES.find(x=>x.id===d.template);add(`<div class="m bot">${esc(t?t.body.replace(/\{\{(\d)\}\}/g,(m,i)=>fill(d.params['v'+(i-1)]||m)):'[modelo]')}</div>`);return follow(id,'next',tok);}
 case 'send_typing':{const ty=typingOn();await sleep(900);typingOff(ty);return follow(id,'next',tok);}
 case 'send_interactive_message':await botSay('',tok,true,`${d.header.type==='text'&&d.header.text?`<b class="wh">${esc(fill(d.header.text))}</b>`:['image','video','document'].includes(d.header.type)?waMedia({type:d.header.type}):''}${esc(fill(d.body))}${d.footer?`<small class="ft">${esc(fill(d.footer))}</small>`:''}${d.mode==='list'?`<span class="wlb">☰ ${esc(d.list.button||'Ver opções')}</span>`:''}`);if(tok!==runTok)return;
  if(d.mode==='link'){add(`<div class="opts"><button disabled>↗ ${esc(d.link.text)}</button></div>`);return follow(id,'next',tok);}
  {const items=(d.mode==='list'?d.list.sections.flatMap(s=>s.options):d.buttons).map(o=>({k:o.id,l:o.title,kw:kwL(o.kw)}));d.mode==='list'?chooseList(id,tok,d,items):choose(id,tok,items,'menu');}return;
 case 'read_input':if(d.question)await botSay(d.question,tok);if(tok!==runTok)return;waitFor={id,kind:'input',tok};toLink(n,`Simular: cliente não respondeu em ${d.timeout} s`,'timeout');return;
 case 'wait_for_reply':sys('Esperando o cliente escrever. Palavras-chave: '+d.routes.map(r=>kwL(r.kw).join(', ')).join(' | '));waitFor={id,kind:'kw',tok};return;
 case 'request_contact_info':await botSay(d.text,tok);if(tok!==runTok)return;choose(id,tok,[{k:'share',l:'Compartilhar número',to:opt('optF')?'matched':'unmatched'},{k:'declined',l:'Agora não'}],'phone');return;
 case 'condition':{let hit=null;for(const c of d.conds){const ok=c.filters.every(f=>{if(f.s==='biz')return (f.val||'Sim')==='Sim'?opt('optH'):!opt('optH');const v=f.s==='var'?(VAL[f.v]??EX[f.v]??''):EX[SUBTOK[f.s]];return cmp(v,f.op,f.val);});if(ok){hit=c;break;}}
  const lbl=hit?outs(n).find(o=>o.k===hit.id).l:'Senão';sys(`${n.name} → ${lbl}`,'okk');return follow(id,hit?hit.id:'else',tok);}
 case 'goto':sys(`Indo para o fluxo “${d.flow}”`,'okk');curNode=null;render();return;
 case 'delay':sys(`Pausa de ${d.seconds} s (acelerada no teste)`);await sleep(500);return follow(id,'next',tok);
 case 'loop':{const src=VAL[d.source];const qt=Array.isArray(src)?src.length:3;sys(`Repetição: “Para cada item” roda ${Math.min(qt,d.max)} vez(es) com “${d.item}”`,'okk');return follow(id,'done',tok);}
 case 'handoff':sys(d.pick&&d.team?`Transferido para a equipe ${d.team}${d.agent?` · ${d.agent}`:''}.`:'Transferido para atendimento humano. As automações escolhem a equipe e o atendente.','okk');curNode=null;render();return;
 case 'end_conversation':if(d.msg&&String(d.text||'').trim()){if(S.trigger==='expired')sys('Fora da janela de 24 h: a mensagem de encerramento não foi enviada','e');else{await botSay(d.text,tok);if(tok!==runTok)return;}}sys('Conversa encerrada','okk');curNode=null;render();return;
 case 'set_tags':sys(`Tags: ${[...kwL(d.add).map(x=>'+'+x),...kwL(d.remove).map(x=>'−'+x)].join(', ')}`,'okk');return follow(id,'next',tok);
 case 'update_ticket':sys('Atendimento: '+[d.routing?'encaminhado ao fluxo do responsável':'',...d.fields.filter(f=>f.field).map(f=>`${lab(TICKET_F,f.field)} = ${lab(TICKET_V[f.field]||[],f.value)||fill(f.value)}`)].filter(Boolean).join(', '),'okk');return follow(id,'next',tok);
 case 'update_contact':d.fields.forEach(f=>{if(f.field){VAL['contact.'+f.field]=fill(f.value);}});sys('Contato: '+d.fields.filter(f=>f.field).map(f=>`${lab(CONTACT_F,f.field)} = ${fill(f.value)}`).join(', '),'okk');return follow(id,'next',tok);
 case 'update_company':{const ok=opt('optF');sys(ok?'Empresa atualizada':'Contato sem empresa',ok?'okk':'e');return follow(id,ok?'updated':'no_company',tok);}
 case 'create_company':sys(`Empresa “${fill(d.name)}” criada${d.associate?' e ligada ao contato':''}`,'okk');VAL[d.variable]=fill(d.name);return follow(id,'created',tok);
 case 'list_tickets':{const ok=opt('optT');if(ok)VAL[d.variable]='#1080, #1066';sys(ok?`2 chamados encontrados e guardados em “${d.variable}”`:'Nenhum chamado encontrado',ok?'okk':'e');return follow(id,ok?'found':'none',tok);}
 case 'run_automation':sys(`Automação “${d.automation}” executada`,'okk');return follow(id,'next',tok);
 case 'save_survey_answer':{const v=parseFloat(VAL[d.rating]);const max=d.survey==='nps'?10:5,min=d.survey==='nps'?0:1;const ok=!isNaN(v)&&v>=min&&v<=max;sys(ok?`Avaliação ${v} salva`:`Avaliação inválida (${VAL[d.rating]??'vazia'})`,ok?'okk':'e');return follow(id,ok?'saved':'invalid',tok);}
 case 'set_variable':VAL[d.name]=fill(d.value);sys(`${d.name} = ${VAL[d.name]}`,'okk');return follow(id,'next',tok);
 case 'search_contact':case 'search_company':{const ok=opt('optF');if(ok)VAL[d.variable]=n.t==='search_contact'?'Rafael (C-1029)':'Dinamize';sys(ok?`Encontrado: ${VAL[d.variable]}`:'Nada encontrado',ok?'okk':'e');return follow(id,ok?'found':'not_found',tok);}
 case 'integration_action':{if(!opt('optA')){sys(`${INTEG[d.provider]?.n||'Integração'} não respondeu`,'e');return follow(id,'error',tok);}const ok=opt('optF');
  if(ok){if(d.action==='find_customer'){VAL[d.variable+'.id']='8812';VAL[d.variable]='Cliente 8812';}else if(d.action==='list_orders'){VAL[d.variable+'.0.number']='#1234';VAL[d.variable+'.0.status']='Enviado';VAL[d.variable]='3 pedidos';}else{VAL[d.variable]='Pedido #1234 · Enviado';}}
  sys(ok?`${INTEG[d.provider]?.n}: ${IA_BY[d.action]?.n} → sucesso`:`${INTEG[d.provider]?.n}: não encontrado`,ok?'okk':'e');return follow(id,ok?'found':'not_found',tok);}
 case 'call_api':{const code=opt('optA')?200:500;VAL['api.status']=String(code);const r=d.rules.find(r=>cmp(code,r.op,r.code));sys(`${d.verb} ${d.endpoint||'(sem endereço)'} → ${code}`,r?'okk':'e');return follow(id,r?r.id:'other',tok);}
 case 'ai_agent':if(d.agent==='Qualificação comercial'){await botSay(`(${d.agent}) Para indicar a melhor solução: qual o tamanho da sua equipe e qual orçamento mensal vocês têm para isso?`,tok);if(tok!==runTok)return;
   choose(id,tok,[{k:'goal',l:'Somos 20 pessoas, até R$ 2 mil/mês'},{k:'unq',l:'Só estou pesquisando, sem orçamento'},{k:'human',l:'Quero falar com uma pessoa'},{k:'end',l:'Tchau'}],'ai');return;}
  await botSay(`(${d.agent||'agente'}) Consultei a base de conhecimento: para conectar o WhatsApp, vá em Configurações › Canais › WhatsApp e leia o QR Code. Isso resolveu?`,tok);if(tok!==runTok)return;
  choose(id,tok,[{k:'goal',l:'Resolveu, obrigado'},{k:'human',l:'Quero falar com uma pessoa'},{k:'end',l:'Tchau'}],'ai');return;
 case 'split':{const a=Math.random()*100<d.a;sys(`Sorteio: caminho ${a?'A':'B'}`,'okk');return follow(id,a?'a':'b',tok);}
 case 'marketing':sys(`Dinamize Marketing: ${d.acao} “${d.valor}”`,'okk');return follow(id,'next',tok);
 case 'note':return;}}
function toLink(n,l,k){const b=add(`<button class="tolink">${esc(l)}</button>`);b.onclick=()=>{if(!waitFor||waitFor.id!==n.id)return;sys('Tempo esgotado sem resposta','e');const tok=waitFor.tok;done();follow(n.id,k,tok);};}
function done(){waitFor=null;chat()?.querySelectorAll('.tolink').forEach(x=>x.remove());}
function userSays(v){if(!waitFor){add(`<div class="m me">${esc(v)}</div>`);sys('O bot não está esperando resposta agora');return;}const w=waitFor,n=N(w.id),d=n.d;
 if(w.kind==='menu'){const lv=v.toLowerCase();const o=w.items.find(o=>o.l.toLowerCase()===lv||String(w.items.indexOf(o)+1)===v)||w.items.find(o=>(o.kw||[]).some(k=>lv.includes(k.toLowerCase())));if(!o){add(`<div class="m me">${esc(v)}</div>`);sys('Nenhum botão ou palavra-chave reconhecido. O bot continua esperando.','e');return;}return pick(o);}
 if(w.kind==='ai'){add(`<div class="m me">${esc(v)}</div>`);chat().querySelectorAll('.opts button').forEach(x=>x.disabled=true);done();return follow(w.id,/pessoa|humano|atendente/i.test(v)?'human':/tchau|obrigad|encerr/i.test(v)?'end':(n.d.agent==='Qualificação comercial'&&/sem or|não tenho|nao tenho|pesquis|não sei|nao sei|caro/i.test(v))?'unq':'goal',w.tok);}
 add(`<div class="m me">${esc(v)}</div>`);
 if(w.kind==='phone'){VAL.contact_info_reply=v;sys('Guardado como “Outra resposta ao pedido de telefone”','e');chat().querySelectorAll('.opts button').forEach(x=>x.disabled=true);done();return follow(w.id,'declined',w.tok);}
 if(w.kind==='kw'){const lv=v.toLowerCase();const r=d.routes.find(r=>kwL(r.kw).some(k=>lv.includes(k.toLowerCase())));if(!r){sys('Nenhuma palavra-chave reconhecida. O bot continua esperando.','e');return;}done();sys(`Rota: ${kwL(r.kw).join(', ')}`,'okk');return follow(w.id,r.id,w.tok);}
 let ok=true;try{ok={text:()=>true,number:()=>/^-?\d+$/.test(v),decimal:()=>/^-?\d+([.,]\d+)?$/.test(v),email:()=>/^\S+@\S+\.\S+$/.test(v),pattern:()=>new RegExp(d.regex).test(v)}[d.mode]();}catch(_){ok=false;}
 if(!ok){sys(`Resposta inválida para ${({number:'número inteiro',decimal:'número decimal',email:'e-mail',pattern:'o formato pedido'}[d.mode])}`,'e');done();return follow(w.id,'invalid',w.tok);}
 VAL[d.name]=v;sys(`Guardado: ${d.name} = ${v}`,'okk');done();follow(w.id,'valid',w.tok);}

let tT;function toast(t){const x=$('#toast');x.textContent=t;x.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>x.classList.remove('on'),3400);}

/* ---------- início ---------- */
let restored=false;
function home(){requestAnimationFrame(()=>{if(restored){render();homeView();}else tidy('h',false);fitted=true;});}
addEventListener('resize',()=>{mini();});
App.boot().then(r=>{
 if(r.flow&&validFlow(r.flow)){adopt(r.flow);restored=true;}else{S=tplBlank();S.name=r.name||S.name;}
 published=!!r.published;
 palette();setChip();render();side();
 $('#proto').style.display='flex';
 (document.fonts?.ready||Promise.resolve()).then(()=>{render();home();});
 if(!restored)$('#aiMod').classList.add('on');
 document.getElementById('boot')?.remove();
});
}
