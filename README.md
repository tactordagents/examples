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

Ticker: **$TACTORD**  
Token contract address (project-supplied): `0x1d0c2ed0b02d2e6660b3ca6dd5f983e98d2681f4`

For project information, see the [official profile](https://github.com/tactordagents). The token address is not a deployment address for the CRE engine or reference contracts and is not required to run this repository.
