import { describe, expect, it } from "vitest";
import { sortByName } from "../utils/sort";

describe("sortByName", () => {
  it("deve ordenar itens por nome em ordem alfabética", () => {
    const input = [
      { name: "Morty Smith" },
      { name: "Beth Smith" },
      { name: "Rick Sanchez" },
    ];

    const output = sortByName(input);

    expect(output).toEqual([
      { name: "Beth Smith" },
      { name: "Morty Smith" },
      { name: "Rick Sanchez" },
    ]);
  });
});