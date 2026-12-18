# ARA 1765 — Shooting Sports Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1765 logo" width="96">

**Registra la sesión calle a calle: puntuación, grupo en MOA y seguridad primero.**

## Qué hace

Cuaderno de posiciones, puntuación y seguridad de tiro deportivo. Registra la sesión calle a calle: puntuación, grupo en MOA y seguridad primero.
Interface: range target lanes — dark premium dashboard, accent `#34d399`, fully trilingual (English by default, Português, Español).

## Demo sin conexión (salida real)

```console
$ ./bin/ara1765 demo
ARA 1765 — Shooting Sports Notebook (demo, 2026-12-18)
pistol, standing, 25 m, group 64 mm
shots: 9 10 8 9 10 9 7 9 10 8
total 89/100 | average 8.90 | group 8.80 MOA | consistency 79/100
safety checklist 100% — notebook only, follow range rules and local law.
```

Example input: [`exemplo/session.json`](exemplo/session.json)

```console
$ ./bin/ara1765 analyze exemplo/session.json
$ ./bin/ara1765 grafico assets/grafico.svg
$ ./bin/ara1765 serve   # http://127.0.0.1:17650/
```

## Interfaz

![Interface](assets/print.png)

## Gráfico

![Chart](assets/grafico.svg)

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo). Cero dependencias.

```console
$ make check
$ make serve
```

## API local

| Ruta | Descripción |
|---|---|
| `GET /` | Interfaz web trilingüe |
| `GET /api/health` | Comprobación de salud |
| `GET /api/demo` | Demo determinista sin conexión en JSON |
| `POST /api/analyze` | Cálculo principal desde un cuerpo JSON |

`GET /api/health` returns `{"ok":true,"agente":"ara1765","porta":17650}`.

## Pruebas

La interfaz trilingüe (EN por defecto, PT, ES; elección guardada en localStorage), el núcleo, la API local y el gráfico determinista están cubiertos por las pruebas.

```console
$ make test
$ make check
```

## Privacidad

Corre solo en `127.0.0.1:17650`. Sin cuenta, sin telemetría, sin red externa, cero dependencias: tus datos nunca salen de esta máquina.

## Límites honestos y seguridad

Solo un cuaderno: nunca hace seguro el tiro. Sigue todas las reglas del campo y la ley local, trata toda arma como cargada, mantén la boca en dirección segura, dedo fuera del disparador hasta estar en el blanco y usa protección ocular y auditiva. Entrena con supervisión cualificada.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
