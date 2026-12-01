<?php
// Contador de visitas sin cookies: no guarda IP ni identificadores, solo datos agregables.
header('Content-Type: text/plain; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$host = parse_url($_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? ''), PHP_URL_HOST);
if ($host && !preg_match('/(^|\.)nylandconsulting\.es$/', $host)) { http_response_code(403); exit; }
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/i', $ua)) { exit; }
$d = json_decode(file_get_contents('php://input', false, null, 0, 2000), true) ?: [];
$limpia = fn($v, $n) => mb_substr(preg_replace('/[^\p{L}\p{N}\/#._\-?=&: ]/u', '', (string)$v), 0, $n);
$ref = parse_url((string)($d['r'] ?? ''), PHP_URL_HOST) ?: '';
if (preg_match('/nylandconsulting\.es$/', $ref)) $ref = '';
date_default_timezone_set('Europe/Madrid');
$linea = json_encode([
  't' => date('Y-m-d H:i'),
  'p' => $limpia($d['p'] ?? '/', 80),
  'e' => $limpia($d['e'] ?? 'vista', 30),
  'r' => $limpia($ref, 60),
  'u' => $limpia($d['u'] ?? '', 40),
  'm' => preg_match('/Mobi|Android|iPhone/i', $ua) ? 'movil' : 'ordenador',
], JSON_UNESCAPED_UNICODE) . "\n";
file_put_contents(__DIR__ . '/datos/visitas-' . date('Y-m') . '.log', $linea, FILE_APPEND | LOCK_EX);
http_response_code(204);
