const test = require("node:test");
const assert = require("node:assert/strict");
const {
  findContactDuplicates,
  normalizeEmail,
  normalizeMobile,
} = require("../src/middleware/preventDuplicateLead");

test("normalizes Indian phone formats and email case", () => {
  assert.equal(normalizeMobile("+91 98765-43210"), "9876543210");
  assert.equal(normalizeMobile("09876543210"), "9876543210");
  assert.equal(normalizeEmail("  User@Example.com "), "user@example.com");
});

test("matches stored phone and email values independent of formatting", () => {
  assert.deepEqual(
    findContactDuplicates(
      ["+91 98765-43210", "9123456789"],
      ["Person@Example.com"],
      "9876543210",
      "person@example.com",
    ),
    { mobile: true, email: true },
  );
});

test("does not treat blank stored contact cells as duplicates", () => {
  assert.deepEqual(findContactDuplicates([""], [""], "", ""), {
    mobile: false,
    email: false,
  });
});
