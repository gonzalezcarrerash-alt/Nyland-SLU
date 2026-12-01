<?php
// Panel privado de visitas. Acceso: /api/panel.php?clave=...
$ok = hash_equals('22cbce1cfb67ae78036af530abd4e8efbf9bb44ff3abb3ab0f9110d8d4a421f7', hash('sha256', (string)($_GET['clave'] ?? '')));
if (!$ok) { http_response_code(403); exit('Acceso restringido'); }
function carpeta_visitas() {
  $fuera = dirname(__DIR__, 2) . '/nyland-visitas';
  if (is_dir($fuera) || @mkdir($fuera, 0750, true)) { if (is_writable($fuera)) return $fuera; }
  return __DIR__ . '/datos';
}
header('X-Robots-Tag: noindex');
date_default_timezone_set('Europe/Madrid');
$filas = [];
foreach (array_merge(glob(carpeta_visitas() . '/visitas-*.log') ?: [], carpeta_visitas() === __DIR__ . '/datos' ? [] : (glob(__DIR__ . '/datos/visitas-*.log') ?: [])) as $f) foreach (file($f, FILE_IGNORE_NEW_LINES) as $l) { $x = json_decode($l, true); if ($x) $filas[] = $x; }
$dias = max(1, min(90, (int)($_GET['dias'] ?? 30)));
$desde = date('Y-m-d', strtotime("-" . ($dias - 1) . " days"));
$hoy = date('Y-m-d');
$v = array_filter($filas, fn($x) => substr($x['t'], 0, 10) >= $desde);
$vistas = array_filter($v, fn($x) => $x['e'] === 'vista');
$cuenta = function ($arr, $fn) { $c = []; foreach ($arr as $x) { $k = $fn($x); if ($k === '' ) $k = '(directo)'; $c[$k] = ($c[$k] ?? 0) + 1; } arsort($c); return $c; };
$porDia = $cuenta($vistas, fn($x) => substr($x['t'], 0, 10)); ksort($porDia);
$porHora = array_fill(0, 24, 0); foreach ($vistas as $x) $porHora[(int)substr($x['t'], 11, 2)]++;
$hoyN = count(array_filter($vistas, fn($x) => substr($x['t'], 0, 10) === $hoy));
$eventos = $cuenta(array_filter($v, fn($x) => $x['e'] !== 'vista'), fn($x) => $x['e']);
$origen = $cuenta($vistas, fn($x) => $x['u'] ?: $x['r']);
$paginas = $cuenta($vistas, fn($x) => $x['p']);
$disp = $cuenta($vistas, fn($x) => $x['m']);
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES);
$maxH = max(1, max($porHora)); $maxD = max(1, $porDia ? max($porDia) : 1);
$tabla = function ($t, $arr) use ($e) { $h = "<div class='c'><h3>$t</h3><table>"; foreach (array_slice($arr, 0, 10, true) as $k => $n) $h .= "<tr><td>" . $e($k) . "</td><td>$n</td></tr>"; return $h . ($arr ? '' : '<tr><td>Sin datos todavía</td></tr>') . "</table></div>"; };
?><!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Visitas · Nyland</title>
<style>body{margin:0;background:#0f241b;color:#F2F5F0;font:15px/1.5 system-ui,sans-serif;padding:20px}h1{font:500 30px Georgia,serif;margin:0 0 4px}h3{margin:0 0 10px;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:#96E1BE}
.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin:18px 0}.k div,.c{background:rgba(242,245,240,.06);border:1px solid rgba(214,178,108,.3);border-radius:14px;padding:14px}.k b{display:block;font-size:30px;color:#D6B26C}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}table{width:100%;border-collapse:collapse}td{padding:4px 0;border-bottom:1px solid rgba(242,245,240,.08)}td:last-child{text-align:right;color:#D6B26C}
.b{display:flex;align-items:flex-end;gap:3px;height:120px}.b i{flex:1;background:#96E1BE;border-radius:3px 3px 0 0;min-height:2px}.ej{display:flex;justify-content:space-between;font-size:11px;color:rgba(242,245,240,.6)}a{color:#D6B26C}</style></head><body>
<h1>Visitas a nylandconsulting.es</h1><div>Últimos <?= $dias ?> días · <a href="?clave=<?= $e($_GET['clave']) ?>&dias=7">7 días</a> · <a href="?clave=<?= $e($_GET['clave']) ?>&dias=30">30 días</a> · <a href="?clave=<?= $e($_GET['clave']) ?>&dias=90">90 días</a></div>
<div class="k"><div><b><?= $hoyN ?></b>Visitas hoy</div><div><b><?= count($vistas) ?></b>Visitas (<?= $dias ?> días)</div><div><b><?= $eventos['formulario'] ?? 0 ?></b>Formularios enviados</div><div><b><?= $eventos['identidad_completada'] ?? 0 ?></b>«Forja tu identidad» completados</div></div>
<div class="g"><div class="c"><h3>Visitas por hora del día</h3><div class="b"><?php foreach ($porHora as $n) echo "<i style='height:" . round($n / $maxH * 100) . "%' title='$n'></i>"; ?></div><div class="ej"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>23 h</span></div></div>
<div class="c"><h3>Visitas por día</h3><div class="b"><?php foreach ($porDia as $d => $n) echo "<i style='height:" . round($n / $maxD * 100) . "%' title='$d: $n'></i>"; ?></div><div class="ej"><span><?= $e(array_key_first($porDia) ?? '') ?></span><span><?= $e(array_key_last($porDia) ?? '') ?></span></div></div>
<?= $tabla('De dónde vienen', $origen) ?><?= $tabla('Páginas', $paginas) ?><?= $tabla('Dispositivo', $disp) ?><?= $tabla('Acciones', $eventos) ?></div>
<p style="font-size:12px;color:rgba(242,245,240,.5)">Contador propio sin cookies: no guarda direcciones IP ni datos personales. Excluye robots conocidos.</p></body></html>
