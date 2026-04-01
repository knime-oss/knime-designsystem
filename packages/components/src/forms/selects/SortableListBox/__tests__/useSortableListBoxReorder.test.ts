import { describe, expect, it } from "vitest";
import { ref } from "vue";

import type { KdsSortableListBoxOption } from "../types";
import { useSortableListBoxReorder } from "../useSortableListBoxReorder";

const createSetup = (
  ids: string[],
  selectedIds: string[] = [],
  disabled = false,
) => {
  const orderedIds = ref(ids);
  const selection = ref(selectedIds);
  return {
    orderedIds,
    selection,
    ...useSortableListBoxReorder({
      orderedIds,
      selection,
      disabled: ref(disabled),
    }),
  };
};

describe("useSortableListBoxReorder", () => {
  describe("selectedIndices", () => {
    it("returns indices of selected items", () => {
      const { selectedIndices } = createSetup(["a", "b", "c", "d"], ["b", "d"]);
      expect(selectedIndices.value).toEqual([1, 3]);
    });

    it("returns empty array when nothing is selected", () => {
      const { selectedIndices } = createSetup(["a", "b", "c"], []);
      expect(selectedIndices.value).toEqual([]);
    });

    it("preserves order of ids, not selection", () => {
      const { selectedIndices } = createSetup(["a", "b", "c"], ["c", "a"]);
      expect(selectedIndices.value).toEqual([0, 2]);
    });
  });

  describe("canMoveUp", () => {
    it("is false when nothing is selected", () => {
      const { canMoveUp } = createSetup(["a", "b", "c"], []);
      expect(canMoveUp.value).toBe(false);
    });

    it("is false when the first item is selected", () => {
      const { canMoveUp } = createSetup(["a", "b", "c"], ["a"]);
      expect(canMoveUp.value).toBe(false);
    });

    it("is true when a non-first item is selected", () => {
      const { canMoveUp } = createSetup(["a", "b", "c"], ["b"]);
      expect(canMoveUp.value).toBe(true);
    });

    it("is false when disabled", () => {
      const { canMoveUp } = createSetup(["a", "b", "c"], ["b"], true);
      expect(canMoveUp.value).toBe(false);
    });
  });

  describe("canMoveDown", () => {
    it("is false when nothing is selected", () => {
      const { canMoveDown } = createSetup(["a", "b", "c"], []);
      expect(canMoveDown.value).toBe(false);
    });

    it("is false when the last item is selected", () => {
      const { canMoveDown } = createSetup(["a", "b", "c"], ["c"]);
      expect(canMoveDown.value).toBe(false);
    });

    it("is true when a non-last item is selected", () => {
      const { canMoveDown } = createSetup(["a", "b", "c"], ["b"]);
      expect(canMoveDown.value).toBe(true);
    });

    it("is false when disabled", () => {
      const { canMoveDown } = createSetup(["a", "b", "c"], ["b"], true);
      expect(canMoveDown.value).toBe(false);
    });
  });

  describe("reorder", () => {
    it("returns unchanged ids when selection is empty", () => {
      const { reorder } = createSetup(["a", "b", "c"], []);
      expect(reorder("up")).toEqual(["a", "b", "c"]);
      expect(reorder("down")).toEqual(["a", "b", "c"]);
      expect(reorder("top")).toEqual(["a", "b", "c"]);
      expect(reorder("bottom")).toEqual(["a", "b", "c"]);
    });

    describe("single selection", () => {
      it("moves item up by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["c"]);
        expect(reorder("up")).toEqual(["a", "c", "b", "d"]);
      });

      it("moves item down by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["b"]);
        expect(reorder("down")).toEqual(["a", "c", "b", "d"]);
      });

      it("moves item to top", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["c"]);
        expect(reorder("top")).toEqual(["c", "a", "b", "d"]);
      });

      it("moves item to bottom", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["b"]);
        expect(reorder("bottom")).toEqual(["a", "c", "d", "b"]);
      });

      it("clamps move up at the top", () => {
        const { reorder } = createSetup(["a", "b", "c"], ["a"]);
        expect(reorder("up")).toEqual(["a", "b", "c"]);
      });

      it("clamps move down at the bottom", () => {
        const { reorder } = createSetup(["a", "b", "c"], ["c"]);
        expect(reorder("down")).toEqual(["a", "b", "c"]);
      });
    });

    describe("multi selection", () => {
      it("moves multiple items up by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["c", "d"]);
        expect(reorder("up")).toEqual(["a", "c", "d", "b", "e"]);
      });

      it("moves multiple items down by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["b", "c"]);
        expect(reorder("down")).toEqual(["a", "d", "b", "c", "e"]);
      });

      it("moves multiple items to top", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["c", "e"]);
        expect(reorder("top")).toEqual(["c", "e", "a", "b", "d"]);
      });

      it("moves multiple items to bottom", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["a", "c"]);
        expect(reorder("bottom")).toEqual(["b", "d", "e", "a", "c"]);
      });

      it("clamps multi-move up at the top", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["a", "b"]);
        expect(reorder("up")).toEqual(["a", "b", "c", "d"]);
      });

      it("clamps multi-move down at the bottom", () => {
        const { reorder } = createSetup(["a", "b", "c", "d"], ["c", "d"]);
        expect(reorder("down")).toEqual(["a", "b", "c", "d"]);
      });

      it("moves non-contiguous selection up by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["b", "d"]);
        expect(reorder("up")).toEqual(["b", "d", "a", "c", "e"]);
      });

      it("moves non-contiguous selection down by one", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["b", "d"]);
        expect(reorder("down")).toEqual(["a", "c", "e", "b", "d"]);
      });

      it("moves non-contiguous selection to top", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["b", "d"]);
        expect(reorder("top")).toEqual(["b", "d", "a", "c", "e"]);
      });

      it("moves non-contiguous selection to bottom", () => {
        const { reorder } = createSetup(["a", "b", "c", "d", "e"], ["b", "d"]);
        expect(reorder("bottom")).toEqual(["a", "c", "e", "b", "d"]);
      });
    });
  });

  describe("sortByText", () => {
    const optionLookup = new Map<string, KdsSortableListBoxOption>([
      ["1", { id: "1", text: "Cherry" }],
      ["2", { id: "2", text: "Apple" }],
      ["3", { id: "3", text: "Banana" }],
    ]);

    it("sorts ascending by text", () => {
      const { sortByText } = createSetup(["1", "2", "3"]);
      expect(sortByText(true, optionLookup)).toEqual(["2", "3", "1"]);
    });

    it("sorts descending by text", () => {
      const { sortByText } = createSetup(["1", "2", "3"]);
      expect(sortByText(false, optionLookup)).toEqual(["1", "3", "2"]);
    });

    it("falls back to id when option is not in lookup", () => {
      const partial = new Map<string, KdsSortableListBoxOption>([
        ["1", { id: "1", text: "Banana" }],
      ]);
      const { sortByText } = createSetup(["1", "2", "3"]);
      // "2" and "3" use their ids as text fallback
      expect(sortByText(true, partial)).toEqual(["2", "3", "1"]);
    });
  });
});
