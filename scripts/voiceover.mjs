#!/usr/bin/env node
/*
  Generate ElevenLabs voiceover clips for the lesson films — once.

  Each caption's spoken text is sent to ElevenLabs a single time and saved as
  public/audio/vo/<key>.mp3 (served at audio/vo/<key>.mp3), listed in js/content/vo-manifest.json. The film player plays those saved files; watching a film
  never calls ElevenLabs. Re-running only generates clips whose text (or voice /
  model) changed, so credits are only spent on new or edited lines.

  Free local alternative: --engine=kokoro uses the Kokoro voice model on this PC (no key, no
  credits; setup in scripts/kokoro_tts.py). Voice from KOKORO_VOICE (default am_michael),
  KOKORO_WORKERS parallel processes (default 2).
    node scripts/voiceover.mjs --engine=kokoro --only=limits

  Usage (PowerShell):
    $env:ELEVENLABS_API_KEY = "<your key>"
    node scripts/voiceover.mjs --dry-run          # list what would be generated + character count, no API calls
    node scripts/voiceover.mjs                     # generate everything that's missing
    node scripts/voiceover.mjs --only=limits,ftc   # just these lessons
    node scripts/voiceover.mjs --prune             # also delete clips no caption uses any more

  Optional settings (environment variables):
    ELEVENLABS_VOICE_ID   voice to use (default JBFqnCBsd6RMkjVDRZzb, from the ElevenLabs docs examples)
    ELEVENLABS_MODEL      model id (default eleven_multilingual_v2)
    ELEVENLABS_CONCURRENCY  parallel requests (default 2; raise to your plan's limit)

  The API key is read from the environment only. It is never written to any file.
*/
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import readline from 'node:readline';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'audio', 'vo');
const MANIFEST = path.join(ROOT, 'js', 'content', 'vo-manifest.json');

const args = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const KEY = process.env.ELEVENLABS_API_KEY;
const KOKORO = args.engine === 'kokoro';
const VOICE = KOKORO ? 'kokoro:' + (process.env.KOKORO_VOICE || 'am_michael') : (process.env.ELEVENLABS_VOICE_ID || 'JBFqnCBsd6RMkjVDRZzb');
const MODEL = KOKORO ? 'kokoro-v1.0' + (process.env.KOKORO_SPEED && process.env.KOKORO_SPEED !== '1' ? '@' + process.env.KOKORO_SPEED : '') : (process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2');
const CONC = Math.max(1, +(process.env.ELEVENLABS_CONCURRENCY || 2));
const FORMAT = 'mp3_44100_128';

/* ---- load the film scripts + the shared speech reader: the same ES modules the browser runs ---- */
const load = f => import(pathToFileURL(path.join(ROOT, f)).href);
const { CJ } = await load('js/core.js');
for (const f of fs.readdirSync(path.join(ROOT, 'js/content')).filter(f => /^film-.*\.js$/.test(f)).sort()) await load('js/content/' + f);
const { speakable, clipKey } = await load('js/speech.js');

/* ---- collect every caption line ---- */
const only = args.only ? new Set(String(args.only).split(',')) : null;
const lines = [];
const variants = [];
for (const [lessonId, film] of Object.entries(CJ.films)) {
  variants.push([lessonId, film]);
  for (const t of CJ.filmTracks[lessonId] || []) variants.push([lessonId, CJ.filmWithTrack(lessonId, t.id)]);   // alternate narration tracks
}
for (const [lessonId, film] of variants) {
  if (only && !only.has(lessonId)) continue;
  film.scenes.forEach((s, si) => {
    const caps = (s.captions || []).map(([, html, say]) => speakable(html, say));
    caps.forEach((text, ci) => {
      if (!text) return;
      lines.push({ lessonId, si, ci, text, prev: caps[ci - 1] || '', next: caps[ci + 1] || '', key: clipKey(text, VOICE, MODEL) });
    });
  });
}

/* ---- existing manifest ---- */
fs.mkdirSync(OUT, { recursive: true });
let manifest = { voice: VOICE, model: MODEL, clips: {} };
if (fs.existsSync(MANIFEST)) {
  try { manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')); } catch (e) { console.warn('Could not read the existing manifest; starting a new one.'); }
}
manifest.clips = manifest.clips || {};
if (manifest.voice !== VOICE || manifest.model !== MODEL) console.log(`Voice/model differ from the manifest (${manifest.voice}/${manifest.model}); new clips will be generated for ${VOICE}/${MODEL}.`);

const unique = new Map(); lines.forEach(l => { if (!unique.has(l.key)) unique.set(l.key, l); });
const todo = [...unique.values()].filter(l => args.force || !(manifest.clips[l.key] && fs.existsSync(path.join(OUT, l.key + '.mp3'))));
const chars = todo.reduce((a, l) => a + l.text.length, 0);
console.log(`${Object.keys(CJ.films).length} films · ${lines.length} caption lines · ${unique.size} unique clips`);
console.log(`${todo.length} clips to generate · ${chars.toLocaleString()} characters` + (KOKORO ? ` · Kokoro voice ${VOICE.slice(7)} (local, free)` : ' (roughly the credits this run will use)'));

if (args['dry-run']) {
  todo.slice(0, 12).forEach(l => console.log(`  [${l.lessonId} ${l.si + 1}.${l.ci + 1}] ${l.text}`));
  if (todo.length > 12) console.log(`  … and ${todo.length - 12} more`);
  process.exit(0);
}
if (todo.length && !KEY && !KOKORO) { console.error('\nSet ELEVENLABS_API_KEY first, e.g.  $env:ELEVENLABS_API_KEY = "<your key>"'); process.exit(1); }

/* ---- generate ---- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
function writeManifest() {
  manifest.voice = VOICE; manifest.model = MODEL; manifest.generated = new Date().toISOString();
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest) + '\n');   // generated by scripts/voiceover.mjs: clip key → seconds
}
async function generate(l) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(VOICE)}/with-timestamps?output_format=${FORMAT}`;
  const body = { text: l.text, model_id: MODEL, previous_text: l.prev || undefined, next_text: l.next || undefined, voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0, use_speaker_boost: true } };
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
    if (res.ok) {
      const j = await res.json();
      const audio = Buffer.from(j.audio_base64, 'base64');
      const ends = (j.alignment && j.alignment.character_end_times_seconds) || [];
      fs.writeFileSync(path.join(OUT, l.key + '.mp3'), audio);
      manifest.clips[l.key] = +(ends.length ? ends[ends.length - 1] : 0).toFixed(2);
      return;
    }
    const txt = await res.text();
    const busy = res.status === 429 || res.status >= 500 || /too_many_concurrent_requests|rate/i.test(txt);
    if (res.status === 401 || res.status === 403) throw new Error(`ElevenLabs refused the key (${res.status}): ${txt.slice(0, 200)}`);
    if (!busy) throw new Error(`HTTP ${res.status}: ${txt.slice(0, 300)}`);
    const wait = 1500 * 2 ** attempt; console.log(`  busy (${res.status}), retrying in ${wait / 1000}s…`); await sleep(wait);
  }
  throw new Error('gave up after repeated rate-limit responses');
}

/* ---- Kokoro: persistent local Python workers ---- */
function kokoroWorker() {
  const py = path.join(ROOT, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
  const p = spawn(fs.existsSync(py) ? py : 'python', [path.join(ROOT, 'scripts', 'kokoro_tts.py')],
    { env: { ...process.env, KOKORO_VOICE: VOICE.slice(7) }, stdio: ['pipe', 'pipe', 'inherit'] });
  const waiting = new Map(); let ready;
  const isReady = new Promise(r => { ready = r; });
  readline.createInterface({ input: p.stdout }).on('line', ln => {
    let m; try { m = JSON.parse(ln); } catch (e) { return; }
    if (m.ready) return ready();
    const w = waiting.get(m.key); if (!w) return; waiting.delete(m.key);
    m.error ? w.reject(new Error(m.error)) : w.resolve(m.sec);
  });
  p.on('exit', code => { for (const w of waiting.values()) w.reject(new Error('Kokoro worker exited (' + code + ')')); });
  return {
    async run(l) {
      await isReady;
      const sec = await new Promise((resolve, reject) => { waiting.set(l.key, { resolve, reject }); p.stdin.write(JSON.stringify({ key: l.key, text: l.text, out: path.join(OUT, l.key + '.mp3') }) + '\n'); });
      manifest.clips[l.key] = sec;
    },
    close() { p.stdin.end(); },
  };
}
const KW = KOKORO ? Array.from({ length: Math.max(1, +(process.env.KOKORO_WORKERS || 2)) }, kokoroWorker) : [];
let wi = 0;

let done = 0, failed = 0, i = 0;
async function worker() {
  const kw = KOKORO ? KW[wi++ % KW.length] : null;
  while (i < todo.length) {
    const l = todo[i++];
    try { await (kw ? kw.run(l) : generate(l)); done++; if (done % 10 === 0) writeManifest(); process.stdout.write(`\r  ${done}/${todo.length} clips`); }
    catch (e) { failed++; console.error(`\n  ✗ [${l.lessonId} scene ${l.si + 1} line ${l.ci + 1}] ${e.message}`); if (/refused the key/.test(e.message)) process.exit(1); }
  }
}
const t0 = Date.now();
await Promise.all(Array.from({ length: Math.min(KOKORO ? KW.length : CONC, todo.length) }, worker));
KW.forEach(w => w.close());
if (todo.length) console.log(`\n  took ${Math.round((Date.now() - t0) / 1000)}s`);
if (todo.length) console.log('');

/* ---- prune unused clips ---- */
if (args.prune && !only) {
  const used = new Set(unique.keys()); let removed = 0;
  for (const k of Object.keys(manifest.clips)) if (!used.has(k)) { delete manifest.clips[k]; try { fs.unlinkSync(path.join(OUT, k + '.mp3')); } catch (e) { } removed++; }
  console.log(`Pruned ${removed} unused clips.`);
}
writeManifest();
console.log(`Done: ${done} generated, ${failed} failed. ${Object.keys(manifest.clips).length} clips saved in public/audio/vo/.`);
if (failed) process.exitCode = 1;
