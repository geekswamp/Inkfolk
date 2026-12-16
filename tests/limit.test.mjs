import test from "node:test";
import assert from "node:assert/strict";
import { clientAddress, makeLimiter } from "../server/limit.ts";

test("limits each client and resets after the window", () => {
  const take = makeLimiter(3, 1000);
  for (let i = 0; i < 3; i++) assert.equal(take("a", 1, 0), 0);
  assert.equal(take("a", 1, 400), 1);
  assert.equal(take("b", 1, 400), 0);
  assert.equal(take("a", 1, 1000), 0);
});

test("counts every call in a batch", () => {
  const take = makeLimiter(10, 1000);
  assert.equal(take("a", 11, 0), 1);
});

test("bounds the number of tracked clients", () => {
  const take = makeLimiter(1, 1000, 2);
  take("a", 1, 0);
  take("b", 1, 0);
  take("c", 1, 0);
  assert.equal(take("c", 1, 1), 1);
  assert.equal(take("a", 1, 1), 0);
});

test("reads the client address", () => {
  assert.equal(
    clientAddress(new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" })),
    "1.2.3.4",
  );
  assert.equal(clientAddress(new Headers()), "unknown");
});
