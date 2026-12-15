<?php
declare(strict_types=1);

const DATA_DIR  = __DIR__ . '/../data';
const FLOWS_DIR = DATA_DIR . '/flows';
const MAX_BODY  = 5 * 1024 * 1024; // 5 MB por fluxo

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if (!is_dir(FLOWS_DIR) && !@mkdir(FLOWS_DIR, 0750, true)) {
    fail(500, 'Não foi possível criar a pasta data/flows. Verifique as permissões no servidor.');
}

function ok(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $code, string $msg): void {
    ok(['error' => $msg], $code);
}

function now(): string {
    return gmdate('Y-m-d\TH:i:s\Z');
}

function body(): array {
    static $b = null;
    if ($b !== null) return $b;
    $raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
    if ($raw === false) $raw = '';
    if (strlen($raw) > MAX_BODY) fail(413, 'O fluxo passou do tamanho máximo (5 MB).');
    $b = $raw === '' ? [] : json_decode($raw, true);
    if (!is_array($b)) fail(400, 'JSON inválido.');
    return $b;
}

/* ---------- arquivos ---------- */
function read_json(string $file): ?array {
    if (!is_file($file)) return null;
    $fh = fopen($file, 'rb');
    if (!$fh) return null;
    flock($fh, LOCK_SH);
    $raw = stream_get_contents($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
    $d = json_decode((string)$raw, true);
    return is_array($d) ? $d : null;
}

/* grava num arquivo temporário e troca de uma vez, para nunca deixar um JSON pela metade */
function write_json(string $file, array $data): void {
    $tmp = $file . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false || file_put_contents($tmp, $json, LOCK_EX) === false || !rename($tmp, $file)) {
        @unlink($tmp);
        fail(500, 'Não foi possível salvar no servidor.');
    }
}

function new_id(): string {
    return bin2hex(random_bytes(8));
}

function flow_file(string $id): string {
    return FLOWS_DIR . '/' . $id . '.json';
}

function load_flow(): array {
    $id = (string)($_GET['id'] ?? '');
    if (!preg_match('/^[a-f0-9]{16}$/', $id)) fail(400, 'Fluxo inválido.');
    $d = read_json(flow_file($id));
    if (!$d) fail(404, 'Fluxo não encontrado. Ele pode ter sido excluído.');
    return $d;
}

function clean_name($n): string {
    $n = trim(preg_replace('/\s+/u', ' ', (string)$n) ?? '');
    if ($n === '') $n = 'Novo fluxo';
    return mb_substr($n, 0, 120);
}

/* mesma checagem básica do editor: blocos, ligações e um bloco Início */
function valid_flow($f): array {
    if (!is_array($f) || !isset($f['nodes'], $f['edges']) || !is_array($f['nodes']) || !is_array($f['edges'])) {
        fail(422, 'O fluxo enviado está incompleto.');
    }
    $hasStart = false;
    foreach ($f['nodes'] as $n) {
        if (!is_array($n) || !is_string($n['id'] ?? null) || !is_string($n['t'] ?? null)) fail(422, 'Há um bloco inválido no fluxo.');
        if ($n['t'] === 'start') $hasStart = true;
    }
    if (!$hasStart) fail(422, 'O fluxo precisa do bloco Início.');
    return $f;
}

function summary(array $d): array {
    $pub = $d['published_flow'] !== null
        && json_encode($d['published_flow']) === json_encode($d['flow']);
    return [
        'id' => $d['id'],
        'name' => $d['name'],
        'created_at' => $d['created_at'],
        'updated_at' => $d['updated_at'],
        'published_at' => $d['published_at'],
        'status' => $d['published_flow'] === null ? 'draft' : ($pub ? 'published' : 'changed'),
        'published' => $pub,
        'blocks' => is_array($d['flow']) ? count($d['flow']['nodes'] ?? []) : 0,
    ];
}

/* ---------- acesso ---------- */
function start_session(): void {
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('construtor');
    session_set_cookie_params([
        'lifetime' => 60 * 60 * 24 * 30,
        'path' => '/',
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.gc_maxlifetime', (string)(60 * 60 * 24 * 30));
    session_start();
}

function auth_hash(): ?string {
    $a = read_json(DATA_DIR . '/auth.json');
    return is_string($a['hash'] ?? null) ? $a['hash'] : null;
}

function authed(): bool {
    $h = auth_hash();
    // a sessão vale só para a senha atual: trocar a senha derruba as outras sessões
    return $h !== null && ($_SESSION['auth'] ?? '') === hash('sha256', $h);
}

function login_session(): void {
    session_regenerate_id(true);
    $_SESSION['auth'] = hash('sha256', (string)auth_hash());
}

function require_auth(): void {
    if (!authed()) fail(401, 'Entre com a senha para continuar.');
}

function check_new_password(string $pw): void {
    if (mb_strlen($pw) < 8) fail(422, 'Use pelo menos 8 caracteres.');
}
