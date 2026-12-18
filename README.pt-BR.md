# ARA 1765 — Shooting Sports Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1765 logo" width="96">

**Registre a sessão pista a pista: pontuação, agrupamento em MOA e segurança primeiro.**

## O que faz

Caderno de posições, pontuação e segurança do tiro esportivo. Registre a sessão pista a pista: pontuação, agrupamento em MOA e segurança primeiro.
Interface: range target lanes — dark premium dashboard, accent `#34d399`, fully trilingual (English by default, Português, Español).

## Demo offline (saída real)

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

## Gráfico

![Chart](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo). Zero dependências.

```console
$ make check
$ make serve
```

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Interface web trilíngue |
| `GET /api/health` | Verificação de saúde |
| `GET /api/demo` | Demo offline determinística em JSON |
| `POST /api/analyze` | Cálculo principal a partir de JSON |

`GET /api/health` returns `{"ok":true,"agente":"ara1765","porta":17650}`.

## Testes

Interface trilíngue (EN padrão, PT, ES; escolha salva em localStorage), núcleo, API local e gráfico determinístico são cobertos pelos testes.

```console
$ make test
$ make check
```

## Privacidade

Roda apenas em `127.0.0.1:17650`. Sem conta, sem telemetria, sem rede externa, zero dependências — seus dados nunca saem desta máquina.

## Limites honestos e segurança

Apenas caderno — ele nunca torna o tiro seguro. Siga todas as regras do estande e a lei local, trate toda arma como carregada, mantenha o cano em direção segura, dedo fora do gatilho até estar no alvo e use proteção de olhos e ouvidos. Treine com supervisão qualificada.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
