import test from "node:test";
import assert from "node:assert/strict";
import { properties } from "../src/data.ts";
import { initialSearch, matchesFilters, readSearch, searchParams } from "../src/search.ts";
import { categories, subcategoriesFor, webTags } from "../src/taxonomy.ts";

test("free text is accent insensitive; buying includes new projects", () => {
  const f = { ...initialSearch, q: "antiguo cuscatlan" };
  const r = properties.filter((p) => matchesFilters(p, f));
  assert.ok(r.some((p) => p.op === "Proyecto nuevo"));
  assert.ok(r.every((p) => p.op !== "Alquiler"));
});
test("exact price bounds and parking operate on the same rental state", () => {
  const f = readSearch(
    new URLSearchParams("op=Alquilar&min=8499.99&max=8500.01&parking=10&type=Industrial"),
  );
  assert.deepEqual(
    properties.filter((p) => matchesFilters(p, f)).map((p) => p.id),
    ["bodega-sitio-nino"],
  );
  assert.equal(properties.filter((p) => matchesFilters(p, { ...f, min: "8500.02" })).length, 0);
});
test("all search criteria survive URL serialization; irrelevant rooms are cleared", () => {
  const f = {
    ...initialSearch,
    q: "Santa Tecla",
    min: "100000.25",
    max: "700000.55",
    beds: 3,
    baths: 2,
    parking: 2,
    area: "200",
    areaMax: "1000",
    tags: ["Destacado"],
    project: false,
  };
  assert.deepEqual(readSearch(searchParams(f)), f);
  assert.equal(readSearch(new URLSearchParams("type=Terreno&beds=4&baths=2")).beds, 0);
  assert.equal(readSearch(new URLSearchParams("type=Industrial&beds=4")).beds, 0);
});
test("ordered categories, dependent subcategories and tags filter the same catalogue", () => {
  const f = readSearch(new URLSearchParams("type=Residencial&subcategory=Casas&tags=Destacado"));
  assert.deepEqual(properties.filter((p) => matchesFilters(p, f)).map((p) => p.id), ["casa-palmira"]);
  assert.deepEqual(readSearch(searchParams(f)), f);
  assert.equal(readSearch(new URLSearchParams("type=Industrial&subcategory=Casas")).subcategory, "");
  assert.deepEqual(readSearch(new URLSearchParams("amen=Piscina")).tags, []);
  assert.deepEqual(categories.map((c) => c.name), [
    "Residencial", "Comercial", "Industrial", "Corporativo", "Recreativo y Turístico", "Desarrollo de Proyectos",
  ]);
  assert.deepEqual(categories.map((c) => c.subcategories.length), [3, 4, 3, 4, 6, 3]);
  properties.forEach((p) => {
    assert.ok(subcategoriesFor(p.type).includes(p.subcategory));
    assert.ok(p.tags.every((tag) => webTags.includes(tag)));
  });
  assert.equal(readSearch(new URLSearchParams("type=Residencial&subcategory=Terrenos%20Residenciales&beds=3&baths=2")).baths, 0);
});
test("gallery sources belong to a single property; no replacement images", () => {
  const owners = new Map(properties.map((p) => [p.img, p.id]));
  properties.forEach((p) =>
    p.gallery.forEach((src) => {
      assert.ok(!owners.has(src) || owners.get(src) === p.id);
    }),
  );
});
