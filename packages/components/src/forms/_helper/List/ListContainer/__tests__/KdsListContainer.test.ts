import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";

import KdsListContainer from "../KdsListContainer.vue";
import type { KdsListOption } from "../types";

const mountComponent = (possibleValues: KdsListOption[]) =>
  mount(KdsListContainer, {
    props: { possibleValues, ariaLabel: "Test list" },
  });

const getRenderedTexts = (wrapper: ReturnType<typeof mountComponent>) =>
  wrapper.findAll("[role='option']").map((el) => el.text());

describe("KdsListContainer deduplication", () => {
  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("removes items with duplicate ids, keeping the first occurrence", () => {
    const wrapper = mountComponent([
      { id: "a", text: "First A" },
      { id: "b", text: "B" },
      { id: "a", text: "Duplicate A" },
    ]);

    const texts = getRenderedTexts(wrapper);
    expect(texts).toEqual(["First A", "B"]);
  });

  it("warns when a duplicate id is detected", () => {
    mountComponent([
      { id: "a", text: "A" },
      { id: "a", text: "Dup" },
    ]);

    // eslint-disable-next-line no-console
    expect(console.warn).toHaveBeenCalledWith(
      '[KdsListContainer] Duplicate option id "a" detected. Only the first occurrence will be used.',
    );
  });

  it("removes multiple duplicates across the list", () => {
    const wrapper = mountComponent([
      { id: "a", text: "A" },
      { id: "b", text: "B" },
      { id: "a", text: "Dup A" },
      { id: "c", text: "C" },
      { id: "c", text: "Dup C" },
    ]);

    const texts = getRenderedTexts(wrapper);
    expect(texts).toEqual(["A", "B", "C"]);
  });

  it("renders all items when there are no duplicates", () => {
    const wrapper = mountComponent([
      { id: "a", text: "A" },
      { id: "b", text: "B" },
      { id: "c", text: "C" },
    ]);

    const texts = getRenderedTexts(wrapper);
    expect(texts).toEqual(["A", "B", "C"]);
  });
});
