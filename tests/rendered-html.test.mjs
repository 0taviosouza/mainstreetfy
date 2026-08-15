import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Mainstreetfy experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Mainstreetfy/);
  assert.match(html, /Your Library/);
  assert.match(html, /What do you want to play\?/);
  assert.match(html, /Jump back in/);
  assert.match(html, /aria-label="Play"/);
  assert.match(html, /aria-label="Seek"/);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site|codex-preview/i);
});

test("ships the demo song with desktop, mobile, and playback fallback behavior", async () => {
  const [component, context, styles, layout, hosting, audio] = await Promise.all([
    readFile(new URL("../app/components/MainstreetfyApp.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/context/PlayerContext.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
    stat(new URL("../public/audio/demo-track.mp3", import.meta.url)),
  ]);

  assert.match(component, /DesktopPlayer/);
  assert.match(component, /MobileMiniPlayer/);
  assert.match(component, /MobileNowPlaying/);
  assert.match(context, /Playback is unavailable right now/);
  assert.match(context, /catch\{setPlaying\(false\);notify\(AUDIO_MESSAGE\);\}/);
  assert.ok(audio.size > 1_000_000, "the shipped demo song should not be an empty placeholder");
  assert.match(styles, /@media\(max-width:767px\)/);
  assert.match(layout, /Mainstreetfy — Music for the road ahead/);
  assert.match(hosting, /"project_id"\s*:\s*"appgprj_/);
});
