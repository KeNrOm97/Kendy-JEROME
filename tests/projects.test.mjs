import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Les schémas sont en JSX, que Node ne sait pas lire : on les remplace par null.
const source = await readFile(new URL("../app/components/projectsData.js", import.meta.url), "utf8");
const data = source.replace(/^import (\w+) from .*$/gm, "const $1 = null;");
const { projects } = await import(`data:text/javascript,${encodeURIComponent(data)}`);

const byId = (id) => projects.find((p) => p.id === id);

for (const id of ["openwcc", "svi", "backup"]) {
  test(`${id} : dépôt privé, renvoie vers le formulaire de contact`, () => {
    assert.equal(byId(id).link, "#contact");
    assert.equal(byId(id).linkLabel, "Dépôt privé, démonstration sur demande");
  });
}

test("les liens qui marchent restent", () => {
  assert.equal(byId("mirustream").link, "https://kodi-v2.vercel.app/browse");
  assert.equal(byId("mirulist").link, "https://mywatchlist-ten.vercel.app/");
});
