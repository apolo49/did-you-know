import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { Window } from "happy-dom";
import { renderFacts } from "../src/render";
import type { GraphData, PreparedFact } from "../src/types";

let window: Window;
let originalDocument: unknown;

const data: GraphData = {
  index: { slug: "index", title: "Home", links: [] },
  "notes/foo": { slug: "notes/foo", title: "Foo Page", links: [] },
  "notes/bar": { slug: "notes/bar", title: "Bar Page", links: [] },
};

const facts = (...texts: string[]): PreparedFact[] =>
  texts.map((text, index) => ({ id: `f${index}`, text }));

const container = (): HTMLElement => window.document.createElement("div") as unknown as HTMLElement;

beforeEach(() => {
  originalDocument = globalThis.document;
  window = new Window({ url: "https://example.test/repo/notes/foo" });
  globalThis.document = window.document as unknown as Document;
});

afterEach(() => {
  window.close();
  globalThis.document = originalDocument as Document;
});

describe("renderFacts", () => {
  it("renders a ul/li and resolves wikilinks to internal anchors", () => {
    const containerElement = container();
    const warnings: string[] = [];
    renderFacts(
      containerElement,
      facts("See [[Notes/Foo]] and [[Notes/Bar#Section|the bar]]."),
      data,
      "index",
      (slug) => warnings.push(slug),
    );

    const list = containerElement.querySelector("ul");
    expect(list).not.toBeNull();
    expect(list?.querySelectorAll("li")).toHaveLength(1);

    const anchors = list?.querySelectorAll("a") ?? [];
    expect(anchors).toHaveLength(2);
    expect(anchors[0]?.getAttribute("href")).toBe("./notes/foo");
    expect(anchors[0]?.getAttribute("data-slug")).toBe("notes/foo");
    expect(anchors[0]?.className).toContain("internal");
    expect(anchors[0]?.className).toContain("internal-link");
    expect(anchors[0]?.textContent).toBe("Foo Page");

    expect(anchors[1]?.getAttribute("href")).toBe("./notes/bar#Section");
    expect(anchors[1]?.getAttribute("data-slug")).toBe("notes/bar");
    expect(anchors[1]?.textContent).toBe("the bar");
    expect(warnings).toEqual([]);
  });

  it("renders unresolved targets as plain text and warns once per slug", () => {
    const containerElement = container();
    const warnings: string[] = [];
    renderFacts(containerElement, facts("Missing [[Nope/Nope]] here."), data, "index", (slug) =>
      warnings.push(slug),
    );

    const item = containerElement.querySelector("li");
    expect(item?.querySelectorAll("a")).toHaveLength(0);
    expect(item?.textContent).toBe("Missing Nope here.");
    expect(warnings).toEqual(["Nope/Nope"]);
  });

  it("uses an explicit label for an unresolved target", () => {
    const containerElement = container();
    const warnings: string[] = [];
    renderFacts(containerElement, facts("[[Nope/Nope|Custom label]]"), data, "index", (slug) =>
      warnings.push(slug),
    );

    const item = containerElement.querySelector("li");
    expect(item?.querySelectorAll("a")).toHaveLength(0);
    expect(item?.textContent).toBe("Custom label");
    expect(warnings).toEqual(["Nope/Nope"]);
  });

  it("renders fact text as text, never HTML", () => {
    const containerElement = container();
    renderFacts(
      containerElement,
      facts("Use <script>alert(1)</script> carefully."),
      data,
      "index",
      () => {},
    );

    const item = containerElement.querySelector("li");
    expect(item?.querySelectorAll("script")).toHaveLength(0);
    expect(item?.textContent).toBe("Use <script>alert(1)</script> carefully.");
  });

  it("replaces children on re-render instead of appending", () => {
    const containerElement = container();
    renderFacts(containerElement, facts("first"), data, "index", () => {});
    renderFacts(containerElement, facts("second", "third"), data, "index", () => {});

    expect(containerElement.querySelectorAll("li")).toHaveLength(2);
    expect(containerElement.textContent).toBe("secondthird");
  });

  it("clears the container when there are no facts", () => {
    const containerElement = container();
    renderFacts(containerElement, facts("first"), data, "index", () => {});
    renderFacts(containerElement, [], data, "index", () => {});

    expect(containerElement.children).toHaveLength(0);
  });
});
