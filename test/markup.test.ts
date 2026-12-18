import { describe, expect, it } from "bun:test";
import { parseWikilinks } from "../src/markup";

describe("parseWikilinks", () => {
  it("parses an implicit label", () => {
    expect(parseWikilinks("[[Events/Example-Fire]]")).toEqual([
      { kind: "link", slug: "Events/Example-Fire" },
    ]);
  });

  it("parses an explicit label", () => {
    expect(parseWikilinks("[[Places/Example-Temple|the Example Temple]]")).toEqual([
      {
        kind: "link",
        slug: "Places/Example-Temple",
        label: "the Example Temple",
      },
    ]);
  });

  it("parses an anchor and drops it from the page slug", () => {
    expect(parseWikilinks("[[People/Example-Wizard#Spellcraft]]")).toEqual([
      { kind: "link", slug: "People/Example-Wizard", anchor: "Spellcraft" },
    ]);
  });

  it("parses an anchor with an explicit label", () => {
    expect(parseWikilinks("[[People/Example-Wizard#Spellcraft|The Wizard]]")).toEqual([
      {
        kind: "link",
        slug: "People/Example-Wizard",
        anchor: "Spellcraft",
        label: "The Wizard",
      },
    ]);
  });

  it("keeps surrounding text as separate segments", () => {
    expect(parseWikilinks("A [[One]] B [[Two|Two Label]] C")).toEqual([
      { kind: "text", value: "A " },
      { kind: "link", slug: "One" },
      { kind: "text", value: " B " },
      { kind: "link", slug: "Two", label: "Two Label" },
      { kind: "text", value: " C" },
    ]);
  });

  it("returns adjacent links without an empty text segment", () => {
    expect(parseWikilinks("[[A]][[B]]")).toEqual([
      { kind: "link", slug: "A" },
      { kind: "link", slug: "B" },
    ]);
  });

  it("treats an unclosed wikilink as plain text", () => {
    expect(parseWikilinks("here [[broken")).toEqual([{ kind: "text", value: "here [[broken" }]);
  });

  it("treats empty targets as plain text", () => {
    expect(parseWikilinks("a [[]] b [[#heading]] c")).toEqual([
      { kind: "text", value: "a [[]] b [[#heading]] c" },
    ]);
  });

  it("treats an empty label as implicit", () => {
    expect(parseWikilinks("[[slug|]]")).toEqual([{ kind: "link", slug: "slug" }]);
  });

  it("treats an empty anchor as absent", () => {
    expect(parseWikilinks("[[slug#]]")).toEqual([{ kind: "link", slug: "slug" }]);
  });

  it("does not treat a hash after the label as an anchor", () => {
    expect(parseWikilinks("[[slug|label#x]]")).toEqual([
      { kind: "link", slug: "slug", label: "label#x" },
    ]);
  });

  it("returns no segments for an empty string", () => {
    expect(parseWikilinks("")).toEqual([]);
  });

  it("leaves square brackets that are not wikilinks as text", () => {
    expect(parseWikilinks("array [1] and (paren) and brace {x}")).toEqual([
      { kind: "text", value: "array [1] and (paren) and brace {x}" },
    ]);
  });
});
