const assert = require("assert")

test("works", async () => {
  const {default: fetch} = await import("node-fetch")
  const result = await fetch("http://localhost:8080")

  assert.strictEqual(result.status, 200)
})
