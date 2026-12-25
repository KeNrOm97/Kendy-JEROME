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

test("MiruStream et MiruList : lien et texte à la nouvelle adresse", () => {
  assert.equal(byId("mirustream").link, "https://mirustream.vercel.app");
  assert.equal(byId("mirustream").linkLabel, "mirustream.vercel.app");
  assert.equal(byId("mirulist").link, "https://mirulist-ten.vercel.app");
  assert.equal(byId("mirulist").linkLabel, "mirulist-ten.vercel.app");
});

test("MiruList : la pile annoncée est la vraie", () => {
  assert.deepEqual(byId("mirulist").tags, ["Next.js", "TypeScript", "Supabase", "Vercel"]);
});
