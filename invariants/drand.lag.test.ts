import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { openBet, secondsAfterBet } from "./drand.ts";

const R64 = "a".repeat(64);
const S64 = "b".repeat(64);

describe("secondsAfterBet", () => {
  it("is 5 when published 5s after the bet, null when equal", () => {
    const bet = openBet({ id: 1, player: "alice", betTs: 1000 });
    assert.equal(
      secondsAfterBet(bet, {
        round: 1,
        publishedTs: 1005,
        randomness: R64,
        signature: S64,
      }),
      5,
    );
    assert.equal(
      secondsAfterBet(bet, {
        round: 1,
        publishedTs: 1000,
        randomness: R64,
        signature: S64,
      }),
      null,
    );
  });
});
