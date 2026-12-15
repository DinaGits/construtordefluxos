<?php
/*
 * API do Construtor de fluxos.
 * Guarda cada fluxo num arquivo JSON em ../data/flows. Não precisa de banco de dados.
 * Acesso aberto: não há senha. Quem tem o endereço pode ver e editar os fluxos.
 * Rotas (parâmetro r):
 *   GET  flows              lista os fluxos
 *   POST flows   {name}     cria um fluxo vazio
 *   GET  flow&id=           abre um fluxo
 *   PUT  flow&id= {flow}    salva o rascunho
 *   PATCH flow&id= {name}   renomeia
 *   DELETE flow&id=         exclui
 *   POST duplicate&id=      duplica
 *   POST publish&id= {flow} salva e publica
 *   GET  published&id=      versão publicada (para quem for executar o fluxo)
 */
declare(strict_types=1);

require __DIR__ . '/lib.php';

$r = $_GET['r'] ?? '';
$m = $_SERVER['REQUEST_METHOD'];

if ($m !== 'GET' && ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'fetch') {
    fail(403, 'Requisição recusada.');
}

switch ("$m $r") {
    case 'GET flows':
        $out = [];
        foreach (glob(FLOWS_DIR . '/*.json') ?: [] as $f) {
            $d = read_json($f);
            if (!$d) continue;
            $out[] = summary($d);
        }
        usort($out, fn($a, $b) => strcmp($b['updated_at'], $a['updated_at']));
        ok(['flows' => $out]);

    case 'POST flows':
        $name = clean_name(body()['name'] ?? '');
        $d = ['id' => new_id(), 'name' => $name, 'created_at' => now(), 'updated_at' => now(),
              'flow' => null, 'published_flow' => null, 'published_at' => null];
        write_json(flow_file($d['id']), $d);
        ok(summary($d), 201);

    case 'GET flow':
        $d = load_flow();
        ok(summary($d) + ['flow' => $d['flow']]);

    case 'PUT flow':
        $d = load_flow();
        $flow = valid_flow(body()['flow'] ?? null);
        $d['flow'] = $flow;
        $d['name'] = clean_name($flow['name'] ?? $d['name']);
        $d['updated_at'] = now();
        write_json(flow_file($d['id']), $d);
        ok(summary($d));

    case 'PATCH flow':
        $d = load_flow();
        $d['name'] = clean_name(body()['name'] ?? '');
        if (is_array($d['flow'])) $d['flow']['name'] = $d['name'];
        $d['updated_at'] = now();
        write_json(flow_file($d['id']), $d);
        ok(summary($d));

    case 'DELETE flow':
        $d = load_flow();
        @unlink(flow_file($d['id']));
        ok(['deleted' => true]);

    case 'POST duplicate':
        $d = load_flow();
        $d['id'] = new_id();
        $d['name'] = clean_name($d['name'] . ' (cópia)');
        if (is_array($d['flow'])) $d['flow']['name'] = $d['name'];
        $d['created_at'] = $d['updated_at'] = now();
        $d['published_flow'] = null;
        $d['published_at'] = null;
        write_json(flow_file($d['id']), $d);
        ok(summary($d), 201);

    case 'POST publish':
        $d = load_flow();
        $flow = valid_flow(body()['flow'] ?? null);
        $d['flow'] = $flow;
        $d['published_flow'] = $flow;
        $d['name'] = clean_name($flow['name'] ?? $d['name']);
        $d['updated_at'] = $d['published_at'] = now();
        write_json(flow_file($d['id']), $d);
        ok(summary($d));

    case 'GET published':
        $d = load_flow();
        if (!$d['published_flow']) fail(404, 'Este fluxo ainda não foi publicado.');
        ok(['id' => $d['id'], 'name' => $d['name'], 'published_at' => $d['published_at'], 'flow' => $d['published_flow']]);
}

fail(404, 'Rota não encontrada.');
