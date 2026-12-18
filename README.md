# ARA 1765 — Shooting Sports Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1765 logo" width="96">

**Log the session lane by lane: score, group size in MOA and safety first.**

## What it does

Target shooting positions, scoring and safety notebook. Log the session lane by lane: score, group size in MOA and safety first.
Interface: range target lanes — dark premium dashboard, accent `#34d399`, fully trilingual (English by default, Português, Español).

## Offline demo (real output)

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

## Interface

![Interface](assets/print.png)

## Chart

![Chart](assets/grafico.svg)

## How to run

Requires Node 22+ (native type stripping). Zero dependencies.

```console
$ make check
$ make serve
```

## Local API

| Route | Description |
|---|---|
| `GET /` | Trilingual web interface |
| `GET /api/health` | Health check |
| `GET /api/demo` | Deterministic offline demo as JSON |
| `POST /api/analyze` | Main calculation from a JSON body |

`GET /api/health` returns `{"ok":true,"agente":"ara1765","porta":17650}`.

## Tests

Trilingual UI (EN default, PT, ES; choice saved in localStorage), core logic, local API and deterministic chart are covered by the test suite.

```console
$ make test
$ make check
```

## Privacy

Runs only on `127.0.0.1:17650`. No account, no telemetry, no external network, zero dependencies — your data never leaves this machine.

## Honest limits & safety

Notebook only — it never makes shooting safe. Follow all range rules and local law, treat every firearm as loaded, keep the muzzle in a safe direction, finger off the trigger until on target, and use eye and ear protection. Train under qualified supervision.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
