# Checking the running site without disabling browser sandboxing

**v3.11.0 checks:** `node test-help-guide.js --dom` covers filtered tasks, walkthrough return, inspection and practice from both guide surfaces, including unchanged workspace data and no saved practice notes. `browser_ui.py` checks atom picking and following a bond with the keyboard, the standalone SVG description, the filtered practice round and retry, focus return and the correct example download from filtered help. Local Chromium checks also traversed all 45 questions and the 83 atoms across 11 study models with the browser offline after loading. Downloaded workspace bytes matched before and after both workflows with two model rows and two plates. The guide now uses a separator in the bundled body font, avoiding a delayed font request during the disconnected walkthroughs.

**v3.10.0 checks:** `node test-help-guide.js --dom` exercises Model kit, study sheets and display settings from both guide surfaces with a populated workspace. `node test-model-stage.js` checks the three 3D sizes, selection, zoom and camera preservation with the renderer adapter. The `model_kit` check in `browser_ui.py` covers keyboard rotation, downloading and parsing the SVG, and the printed question/answer states. A separate headless Chromium run against the local server checked all 11 opening poses, drag rotation, the 2D fallback, print-to-PDF, workspace file round trips and reflow in six locales. Both route examples were opened from the wiki and walkthrough, then compared while disconnected with light and dark themes. All seven resonance examples passed the height check at five widths from 320 to 1200 px. The formal charges on bicarbonate and nitromethane were visually checked on a system lacking superscript sign glyphs.

WebGL was unavailable, so the actual WebGL appearance still needs visual verification on a capable device. In the disconnected browser, a lazy font subset could not load; the kit and help workflows still completed. On a busy host, if the optional OPSIN probe or live name input times out, run the Python suite and `browser-check/run-live-dom.py` separately before diagnosing a regression.

**Earlier host check:** The real Python server returned HTTP 200 for `/`, health reported `chemistryAvailable: true`, and submitting the lactic-acid enumeration through `/api/v1/jobs` returned **two molecules**. These were HTTP checks, not browser interactions. A fresh server listened on `127.0.0.1:18246` for this run and was stopped afterward.

The Playwright cache held Chromium but no Firefox or WebKit; no Firefox or WebKit browser executable was found on PATH. Chromium has no usable OS sandbox here. No visual browser was launched and no screenshot was produced. Instead, jsdom 31.0.1 was installed under `browser-check/` with install scripts disabled. The DOM driver passed against the loopback site: startup stereoisomers, six benzene builder atoms, Arabic/English switching, formula deduction, filtered versus total counts, and a systematic name round trip. Each test server was stopped afterward. No browser sandbox or host policy was changed.

**v3.9.0 checks:** The guide DOM test tried both download links on both help surfaces without changing a populated workspace. Offline checks opened the bromoethane fork, traced and compared both endpoints, restored the prior workspace with Undo, and exercised the seven linked readings and resonance reveal controls. The live DOM run matched the example to a fresh UI export; the Python suite checked the served bytes. Legacy workspace migration and the ethanol exercise still passed. Sandboxed Chromium stopped before navigation (`No usable sandbox!`), so native downloads and desktop/phone layout are not verified on this host. The CI `--plate-workspace` browser check now covers the new workflows at both widths.

**v3.8.0 checks:** The help DOM test exercised the download links in both the wiki and walkthrough without changing a populated workspace. The live DOM suite compared the shipped JSON with an export collected through the app; the offline file test opened it, traced P5, compared P5 with P4 in 2D, and undid the open. The backend test confirmed that the example URL serves the checked-in bytes. The guide checks also exercise subject search (including IR versus unrelated word fragments) and verify that reading and filtering never alter the rack, model inputs or undo state. The sandboxed Chromium run stopped before navigation (`No usable sandbox!`); native downloads and desktop/phone rendering were not verified on this host.

**v3.6.0 checks:** The live DOM suite passed for the two-step ethanol oxidation trace, a missing intermediate, file reopen and undo/redo. It also compared the distillation and reflux endpoints from both product cards, checked each caption against its plate and condition, and confirmed that inspecting either view left the workspace file unchanged. The sandboxed Chromium check stopped before navigation (`No usable sandbox!`); desktop and phone rendering were not verified on this host.

**v3.5.0 checks:** The live DOM suite collects ethanal and ethanoic acid from the same ethanol parents, compares both products, saves and reopens the workspace, and verifies combined undo/redo. It also compares a product after removing its parent. `browser_ui.py --plate-workspace` exercises a real download, page reload, keyboard controls and the 1280px and 390px layouts on a host with sandboxed Chromium. This host stopped before navigation with “No usable sandbox”; the visual and native-picker paths were not verified here.

**v3.4.0 checks:** The live DOM driver opens each curated pair and checks the marked atoms, exports the mirror pair as a workspace file, reads it back, and undoes the replacement. `node browser-check/row-compare.mjs` separately exercises before-and-after sketch editing without a server. Both passed for this release. `browser_ui.py` also exercises the browser's download manager and file input. Without the optional library root, Chromium could not find `libglib-2.0.so.0`; with the libraries present, it stopped at “No usable sandbox”. No native file dialog, real WebGL output, or mobile layout was verified here.

For the cross-feature regression pass, run the following from the project root after installing the test dependencies. The live runner starts a fresh loopback-only server on an ephemeral port and shuts it down afterward (Linux/macOS):

```sh
node browser-check/import-interactions.mjs
node browser-check/row-compare.mjs
node test-workspace-file.js --desk
node test-model-input.js --rdkit
.venv/bin/python browser-check/run-live-dom.py
```

These cover delayed imports and file writes, row edits versus scratchpad history, missing conformers, mapped comparisons, locale changes with an empty filter, and generating Together coordinates without dropping the rest of a collection. File dialogs and graphics failures are simulated where a DOM implementation cannot provide the native behavior.

## If Chromium reports `No usable sandbox!`

On this managed Linux host, a user-namespace probe returned `Operation not permitted`; the cached Chrome helper is not a system-installed setuid helper. Both full Chromium and Headless Shell failed before navigation. Reinstalling Playwright or restarting the chemistry server does not change those host permissions. For a local sandboxed run, ask the environment owner for a browser-test environment with a supported Chromium sandbox.

Alternatively, the `browser` job in `.github/workflows/ci.yml` is configured to run `browser_ui.py --reaction-phone --capture` on its Ubuntu VM with Chromium sandboxing enabled. After the workflow change is in the repository, run **Actions > Local app verification > Run workflow**. The browser job log shows whether the assertions passed; its `chromium-reaction-phone` artifact contains screenshots if the browser got far enough to capture them. A workflow edit alone is not a passing browser result.

## Run the DOM check locally

Use a trusted checkout and its own loopback server. This requires the project's Python 3.13 environment (see `LOCAL_SETUP.md`) and Node compatible with jsdom (`^22.22.2`, `^24.15.0`, or `>=26`). Commands start at the project root. If an execution permission prompt is denied, stop there rather than rerouting the command.

1. Install the test-only dependencies from the lockfile. This step needs npm registry access; the check itself needs only the local site.

   ```sh
   npm --prefix browser-check ci --ignore-scripts --no-audit --no-fund
   ```

   On this host npm is installed outside PATH: use `node /opt/npm/bin/npm-cli.js` in place of `npm`. This tooling is separate from the app's dependencies.

2. In one terminal, start the normal server on a free loopback port. Leave its terminal open.

   ```sh
   .venv/bin/python serve.py --host 127.0.0.1 --port 18246
   ```

3. In another terminal, check readiness, then run the DOM driver. The only optional argument is a port (default `8000`). Stop your server with Ctrl+C afterward.

   ```sh
   node -e "fetch('http://127.0.0.1:18246/api/v1/health').then(r=>r.json()).then(console.log)"
   node browser-check/live-dom.mjs 18246
   ```

The driver is designed to wait for the two startup stereoisomer cards, open the molecule builder, select benzene and count six SVG atom nodes, then switch to Arabic and back and check labels plus document direction. A failed assertion, timeout, or uncaught DOM error causes a nonzero exit. A `PASS` line refers only to the step named; require exit code zero for the whole check.

## What this checks (and what it doesn't)

The DOM driver loads the **served HTML**, compares its scripts with this checkout, and runs the app-owned scripts in document order. jsdom does not load subresources automatically; the fetch adapter permits only same-origin loopback requests and rejects redirects. No remote browser or external chemistry service is used. Only run this with trusted app code: jsdom is a DOM implementation, **not** a security sandbox.

This exercises event handlers, DOM mutations and the real backend, not the native browser event pipeline. The driver leaves out the 3Dmol renderer, CSS and fonts; supplies inert media-query/resize hooks if absent; and supplies animation-frame timing, not real layout. It cannot verify pixels, responsive layout, WebGL, font shaping, or native accessibility behavior.

For visual verification, use a host where Playwright's Chromium dependencies and OS sandbox already work. With the same server running and `requirements-dev.txt` installed, use `.venv/bin/python -m playwright install chromium` then `.venv/bin/python browser_ui.py --url http://127.0.0.1:18246 --capture`. Retain the default browser sandbox. A DOM pass is not a substitute for that run.
