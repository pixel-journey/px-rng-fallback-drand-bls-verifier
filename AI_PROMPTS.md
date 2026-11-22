# AI handoff — drand post-bet time gate

## Agent tooling

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

| Source | Role |
| --- | --- |
| [drand](https://drand.love/) | League of Entropy |
| [drand BLS docs](https://docs.drand.love/docs/cryptography) | What a real verifier checks |
| [wax-orng](https://github.com/worldwide-asset-exchange/wax-orng) | **Preferred** native RNG on WAX |

## Non-negotiables

1. `publishedTs` must be **strictly greater** than `betTs`. Same-second publication is refused.
2. This lab does **not** verify a BLS signature — only the time gate is locked by tests.
3. Educational fallback. Prefer `orng.wax` on WAX mainnet.
4. Do **not** tag this lab `orng`.
5. No live HTTP to drand from the pure tests.

## Prompt seeds

- "publishedTs === betTs — accept or refuse?"
- "What would a production BLS verifier add that this lab omits?"
- "When is drand justified if orng is available on WAX?"
- "Contrast with TAPOS future-block delay."

## Do not

- Claim this lab verifies BLS.
- Allow same-second publication.
- Ship as primary WAX RNG without documenting orng skip.
