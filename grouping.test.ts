import distributeIntoGroups from "./grouping";

describe("distributeIntoGroups", () => {
  it("should distribute the items of the array one by one into a given number of groups", () => {
    expect(distributeIntoGroups(["a", "b", "c", "d"], 2)).toEqual([
      ["a", "c"],
      ["b", "d"]
    ]);

    expect(distributeIntoGroups(["a", "b", "c", "d", "e", "f"], 2)).toEqual([
      ["a", "c", "e"],
      ["b", "d", "f"]
    ]);

    expect(distributeIntoGroups(["a", "b", "c", "d", "e", "f"], 3)).toEqual([
      ["a", "d"],
      ["b", "e"],
      ["c", "f"]
    ]);

    expect(
      distributeIntoGroups(["a", "b", "c", "d", "e", "f", "g"], 4)
    ).toEqual([
      ["a", "e"],
      ["b", "f"],
      ["c", "g"],
      ["d"] // <- not always possible to distribute evenly across groups
    ]);

    expect(
      distributeIntoGroups(
        ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "o"],
        4
      )
    ).toEqual([
      ["a", "e", "i", "m"],
      ["b", "f", "j", "o"],
      ["c", "g", "k"],
      ["d", "h", "l"]
    ]);
  });


  it("should work with any type in the original array", () => {
    const result = distributeIntoGroups([1, 2, 3, 4, 5, 6, 7], 4)
    expect(result).toEqual([
      [1, 5],
      [2, 6],
      [3, 7],
      [4]
    ]);
  })

});
