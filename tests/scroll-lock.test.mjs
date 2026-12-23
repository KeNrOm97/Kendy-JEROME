import { test } from "node:test";
import assert from "node:assert/strict";
import { lockPageScroll } from "../app/components/scrollLock.js";

function fakeWindow({ innerWidth = 390, clientWidth = 390, overflow = "", paddingRight = "" } = {}) {
  return {
    innerWidth,
    document: {
      documentElement: { clientWidth, style: { overflow, paddingRight } },
      body: { style: { overflow: "" } },
    },
  };
}

test("le blocage est posé sur html, pas sur body", () => {
  const win = fakeWindow();
  lockPageScroll(win);
  assert.equal(win.document.documentElement.style.overflow, "hidden");
  assert.equal(win.document.body.style.overflow, "");
});

test("les anciennes valeurs sont remises à la fermeture", () => {
  const win = fakeWindow({ innerWidth: 1440, clientWidth: 1425, overflow: "clip", paddingRight: "4px" });
  const unlock = lockPageScroll(win);
  unlock();
  assert.deepEqual(win.document.documentElement.style, { overflow: "clip", paddingRight: "4px" });
});

test("la largeur de la barre de défilement est compensée", () => {
  const win = fakeWindow({ innerWidth: 1440, clientWidth: 1425 });
  lockPageScroll(win);
  assert.equal(win.document.documentElement.style.paddingRight, "15px");
});
