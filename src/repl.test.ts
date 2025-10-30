import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  { input: "foo", expected: ["foo"] },
  { input: "   bar   baz   ", expected: ["bar", "baz"] },
  { input: "multiple   spaces", expected: ["multiple", "spaces"] },
  { input: "", expected: [] },
  { input: "   ", expected: [] },
  { input: "one  two  three", expected: ["one", "two", "three"] },
  { input: "a b c d", expected: ["a", "b", "c", "d"] },
  { input: "  spaced   out   words  ", expected: ["spaced", "out", "words"] },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    // TODO: call cleanInput with the input here
    const actual = cleanInput(input);
    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      // likewise, the `toBe` function will fail the test if the values are not equal
      expect(actual[i]).toBe(expected[i]);
    }
  });
});