# Tactord Examples

<p><img src="https://raw.githubusercontent.com/tactordagents/Tactord/main/public/tactord.svg" width="42" alt="Tactord mark"></p>

[![CI](https://github.com/tactordagents/examples/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/tactordagents/examples/actions/workflows/test.yml)

[Website](https://tactord.com) · [Ecosystem](https://github.com/tactordagents) · [Changelog](CHANGELOG.md)

Runnable examples of local resource coordination with the pinned Tactord SDK.

```sh
npm install
npm run demo
npm test
```

The default example allocates 10,000 of 12,500 requested units and defers 2,500. Inspect the printed plan to see the processing order and each allocation.

No funds, wallets, network access or live agents are used during the simulation. For an agent-host integration, see [MCP setup](https://github.com/tactordagents/mcp).

MIT.

## Tactord token

Ticker: **$TAC**  
Token contract address (project-supplied): `0x781c51bbd1fa0363bf8502b9a9ca2f1c68603555`

For project information, see the [official profile](https://github.com/tactordagents).
