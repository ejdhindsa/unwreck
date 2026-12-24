import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { palettes, setPalette } from "@unwreck/core/theme";
import PalettePicker from "./PalettePicker.vue";

describe("PalettePicker", () => {
  beforeEach(() => {
    window.matchMedia = () => Object.assign(new EventTarget(), { matches: false }) as MediaQueryList;
    localStorage.clear();
  });

  afterEach(() => {
    delete document.documentElement.dataset.palette;
  });

  it("offers every palette and selects the active one", () => {
    const wrapper = mount(PalettePicker);
    const options = wrapper.findAll<HTMLInputElement>("input[type=radio]");

    expect(options.map((option) => option.element.value)).toEqual(palettes.map(({ name }) => name));
    expect(options.filter((option) => option.element.checked).map((option) => option.element.value)).toEqual([
      "unmown",
    ]);
    wrapper.unmount();
  });

  it("applies and stores the chosen palette", async () => {
    const wrapper = mount(PalettePicker);

    await wrapper.get("input[value=unlit]").setValue(true);

    expect(document.documentElement.dataset.palette).toBe("unlit");
    expect(localStorage.getItem("uw-palette")).toBe("unlit");
    wrapper.unmount();
  });

  it("follows a palette change made elsewhere", async () => {
    const wrapper = mount(PalettePicker);

    setPalette("unburnt");
    await wrapper.vm.$nextTick();

    expect(wrapper.get<HTMLInputElement>("input[value=unburnt]").element.checked).toBe(true);
    wrapper.unmount();
  });
});
