# Changelog

All notable changes to `cupertino-forge` are documented in this file.

## v2.3.3 — 2026-12-05 (SiteArk: macOS text field bezel and single focus ring)

- **macOS `TextField` bezel (K-43):** the kit's `inputFieldBorder` (black 5%) disappeared on a white grouped row; the field hairline now uses `--cf-separator` (the kit separator, 29%), so the field reads like AppKit's bezel.
- **One ring, not two:** the input's own global `:focus-visible` shadow drew a second box inside the wrapper's `focus-within` ring. The input drops it (`focus-visible:shadow-none`); the wrapper ring is the only focus indicator.
- **Invalid state:** `aria-invalid="true"` on the input turns the one hairline red (1px `--cf-red`), and the focus ring red while focused, instead of stacking an accent ring on a red border.

## v2.3.2 — 2026-12-04 (SiteArk: readable error text, macOS disabled default button)

- **`tokens/color.json :: errorText`** (R52, estimated): `#D70015` light (Apple's increased-contrast system red before the 27 kit), `#FF6165` dark (`system.red.darkHC`) → `--cf-error-text`, Tailwind `text-error-text`. System red light measures 3.57:1 on white, under the 4.5:1 small text needs; inline validation and error messages use `errorText`, glyphs and destructive labels keep system red. Resolved JSON includes it (G5 palette).
- **`MacButton` `variant="default"` disabled (K-29):** loses its accent like AppKit (bordered bezel `bg-control`, `text-label-3`) instead of a 40% accent capsule that read as enabled. `aria-disabled` (a button that explains why in a Tooltip) gets the same look and every variant dims with `aria-disabled` like `disabled`.

## v2.3.1 — 2026-12-04 (SiteArk: menu items clickable, context menu separators)

- **Fix (`menu.tsx` `MenuPanel`):** the panel set its own `style` after spreading Radix's props, so Radix's content style was lost. Under a modal menu (`ContextMenu`, `Menu`) Radix puts `pointer-events: none` on `body` and `pointer-events: auto` on the content; without it a mouse click on an item fell through and nothing ran (keyboard Enter still worked). The panel now merges Radix's style with its transform origin.
- **`MenuItemProps.separator`:** a `ContextMenu` item with `separator: true` draws a hairline group separator (the `MenuSection` separator metrics) instead of a row, so context menus can group items like Finder's.

## v2.3.0 — 2026-12-03 (SiteArk: macOS window-modal sheet, circular progress, Alert look)

- **Fix (`MacSheet` focus return):** `useReturnFocus(open)` gives focus back to the element that had it when the sheet opened (`onCloseAutoFocus`). Radix only returns focus to a `Dialog.Trigger`, and a sheet opened from a toolbar item, menu or shortcut has none; focus fell to `body`.
- **New primitive `MacSheet`** (`skills/apple-web/assets/components/apple/sheet-macos.tsx`, SiteArk R38, K-7): macOS window-modal sheet for components-macos/presentation.md. Slides down from under the toolbar with `spring('sheet')` (Reduced Motion: 200ms crossfade, `transitions.sheetPresent.reducedMotion`), scrim (`dimming.sheetScrim`) over the window below the toolbar, the toolbar and content behind are inert, outside clicks do nothing, `Esc` = Cancel, `Return` = default action (`onDefaultAction`, blocked by `defaultDisabled`), focus trap and focus return (Radix Dialog), title `headline` emphasized, bottom trailing footer. Radius `radiusMacOS.sheet` (16, kit).
- **`tokens/elevation.json :: levels.sheetMacos`** (measured, kit nodes `121:11423` / `4358:15436`): `0 18px 54px` + `0 0 1px` stack → `--cf-shadow-sheet-macos`, Tailwind `shadow-sheet-macos`. The macOS sheet shadow was only a `$kitReference`; the generic `levels.sheet` (upward, iOS bottom sheet) is unchanged.
- **`tokens/layout.json :: macos.sheet`** (`width 480`, `minWidth 400`, `maxWidth 600`, estimated) → `--cf-sheet-w` (macOS block).
- **`cupertino.base.css`: `.cf-glass[data-variant="sheet"]`**: large glass with the kit sheet shadow, used by `MacSheet` and the macOS `Alert`.
- **`Alert` (K-23):** on macOS it now matches the sheet: scrim starts below the toolbar (window-modal), `data-variant="sheet"` glass, bold title (`emphasized`), scrim and panel use `spring('sheet')` / `spring('popover')` with the Reduce Motion crossfade token (the hand-typed `0.15s` fades are gone), `Esc` runs the Cancel action. Upstreamed SiteArk patch 03: `AlertAction.keepOpen`, `busy` (ActivityIndicator in the button), `disabled`.
- **`ProgressCircle`** (`feedback.tsx`): circular determinate progress ring (accent over `fill-3`, 16 or 20), the Safari Downloads toolbar look; `value: null` falls back to the system `ActivityIndicator`. Value changes use `spring('smooth')`.
- **Icon map:** `play.circle` (CirclePlay / PlayCircle / play_circle), `xmark.circle` (CircleX / XCircle / xmark_circle), `exclamationmark.circle` (CircleAlert / WarningCircle / exclamationmark_circle). Names verified in lucide-react, @phosphor-icons/react and the Flutter SDK CupertinoIcons source.

## v2.2.4 — 2026-12-03 (SiteArk: link text color, outline indent)

- **`tokens/color.json :: linkText`** (`light #0066CC`, `dark #2997FF`, estimated; SiteArk R35) → CSS `--cf-link-text` on every platform, Tailwind `text-link-text`. For links in running text (document and reader bodies): `link` (system blue) measures 3.52:1 on white at body size, `linkText` 5.57:1. Accent, buttons, selection, toggles and progress stay system blue.
- **`tokens/layout.json :: macos.outline.indentPerLevel`** (`16`, estimated; SiteArk R37) → CSS `--cf-outline-indent` (macOS block). Outline rows offset their content by `indent × (level − 1)`, the row keeps `sidebar.rowInset` as its own padding (NSOutlineView model).

## v2.2.3 — 2026-12-03 (SiteArk Reader: overlay scroller, readable width, icons)

- **macOS overlay scroller in `skills/apple-web/assets/styles/cupertino.base.css` (SiteArk R30):** WebView2 and WKWebView now draw the `::-webkit-scrollbar` parts: no arrow buttons, transparent track and corner, capsule knob with a transparent inset border that narrows on hover and while dragging (knob 6 at rest, 8 on hover, track 12, minimum length 24). The standard `scrollbar-width` / `scrollbar-color` pair is kept only under `@supports not selector(::-webkit-scrollbar)` (Firefox), because in Chromium 121+ it replaces the custom parts with the system scrollbar and its arrows.
- **`tokens/layout.json :: macos.scroller`** (`trackWidth 12`, `knobInset 3`, `knobInsetHover 2`, `minKnobLength 24`, estimated) → CSS `--cf-scroller-w`, `--cf-scroller-inset`, `--cf-scroller-inset-hover`, `--cf-scroller-min` (macOS block).
- **`tokens/layout.json :: macos.readableContentWidth`** (`width 672`, estimated from UIKit `readableContentGuide` at the default text size; SiteArk R31) → CSS `--cf-readable-w`. For document and reader columns.
- **Icon map:** `arrow.up.right` (ArrowUpRight / ArrowUpRight / arrow_up_right), `play.rectangle` (SquarePlay / PlayCircle / play_rectangle), `lightbulb` (Lightbulb / Lightbulb / lightbulb), `exclamationmark.octagon` (OctagonAlert / WarningOctagon / exclamationmark_octagon), `doc.on.doc` (Copy / Copy / doc_on_doc), `arrow.up.to.line` (ArrowUpToLine / ArrowLineUp / arrow_up_to_line). Names verified in lucide-react 1.86.0, @phosphor-icons/react 2.1.10 and the Flutter 3.50.1 SDK CupertinoIcons source.
- Mono font: no change, `--cf-font-mono` (typography.json) already exists.

## v2.2.2 — 2026-12-03 (SiteArk icon map additions)

- **Added 14 SF Symbol mappings to `tokens/icons.json :: map`** (icon map only; no other token, rule or primitive changed): `books.vertical` (LibraryBig / Books / book), `book.closed` (Book / Book / book), `arrow.up.right.square` (SquareArrowOutUpRight / ArrowSquareOut / arrow_up_right_square), `pause.circle` (CirclePause / PauseCircle / pause_circle), `checkmark.circle` (CircleCheck / CheckCircle / checkmark_circle), `externaldrive` (HardDrive / HardDrive / tray_full, CupertinoIcons has no drive glyph), `shippingbox` (Package / Package / cube_box), `textformat` (Type / TextAa / textformat), `paintpalette` (Palette / Palette / paintbrush), `capsule` (Pill / Pill / capsule), `square.on.circle` (Shapes / Shapes / square_on_circle), `square.stack.3d.up` (Layers / Stack / square_stack_3d_up), `drop` (Droplet / Drop / drop), `wind` (Wind / Wind / wind). Order: lucide-react 1.86.0 / @phosphor-icons/react 2.1.10 / Flutter SDK CupertinoIcons; every name verified to exist in the installed package or SDK source.
- `folder.badge` was not added: SF Symbols has no bare `folder.badge` (only `folder.badge.plus` and similar); Reveal in Explorer uses the existing `folder` mapping, like Finder Show in Enclosing Folder.

## v2.2.1 — 2026-11-27 (Phase 8C: Fixed 26pt TextField, Kit iOS Menu Geometry, 3-Engine Keyboard UX & macOS Dark Contrast Parity)

- **Corrected `tokens/shape.json :: radiusIOS.textFieldRounded` (`"capsule"` → `26` fixed, `needs-device-verification`):** Both single-line `_Text-Field-Background` (`5469:8386`, `160×52`, `cr=26`) and multi-line `Text-Field-2` (`12616:832`, `272×104`, `cr=26`) use a fixed `26pt` corner radius (auto-clamping to a capsule at heights `<= 52pt` while staying `26pt` rounded-rect on multi-line fields). Removed `9999px` / `StadiumBorder()` from `build-tokens.mjs` and `CfTextField` (now `26px` CSS & `RoundedRectangleBorder(26)` Dart); `SearchField` remains `capsule` (`44/48pt`).
- **Fixed iOS Menu `r=34` Corner-Clipping Using ForgeKit Geometry (`_upgrade/03-merge/IOS-MENU-GEOMETRY.md`):** Added measured `tokens/layout.json :: ios.menu` (`width: 238`, `paddingVertical: 10`, `paddingHorizontal: 16`, `rowHeight: 40`, `rowHeightSubtitle: 60`, `rowPaddingLeading: 6`, `rowPaddingTrailing: 8`, `highlightRadius: "capsule"`, `separatorHeight: 21`, `separatorHorizontalInset: 8`; nodes `5908:6481`, `5908:6377`, `5908:6379`, `5908:6378`, `5856:13992`) and synced `menu.tsx` & `cf_menu.dart` to consume generated tokens — verified zero corner clipping in Light & Dark screenshots.
- **Installed Node Playwright WebKit (`webkit-2388`) & Firefox (`firefox-1572`) and Achieved 36/36 PASS Across All 3 Engines in `qa/ux-keyboard.mjs` (Light & Dark):** Fixed two `qa/ux-keyboard.mjs` harness false positives uncovered during 3-engine testing: (1) excluded WAI-ARIA roving-tabindex `tabindex="-1"` buttons from the expected Tab-stop count and stopped cleanly on end-of-document wrap (preventing a Firefox double-wrap false positive), and (2) activated focused modal triggers via keyboard `Enter` instead of mouse `click()` (avoiding WebKit's native mouse-on-button blur before `onClick`).
- **Harmonized macOS Dark System Blue (`#0091FF`, `3.23:1`) Advisory Rule (`qa/computed-style-audit.mjs`, `qa/ACCESSIBILITY-TRADEOFFS.md`):** Added Apple's measured `system.blue.light/dark` (`#0088FF` / `#0091FF`) to `isWhiteOnOfficialAccent` so white text on macOS Dark `#0091FF` (`3.23:1 >= 3.0:1`) obeys the exact same non-blocking advisory rule as Light `#0088FF` (`3.52:1`) while `< 3.0:1` remains a hard `FAIL`.

## v2.2.0 — 2026-11-27 (Phase 8B: ForgeKit Visible-Surface Token Sync & Liquid Glass Reference)

- **Corrected Phase 3c container-only `radiusMacOS` errors (`tokens/shape.json`):** Phase 3c read `cornerRadius: 10` from invisible `container-only` outer frames on macOS `Alert` (`121:11254`) and `Popover` (`4336:13305`). Applied the Visible-Surface Rule via ForgeKit `layout.json`:
  - `radiusMacOS.alert`: `10 → 34` (`I494:3080;4311:12662` `Fill + Shadow`, `needs-device-verification`)
  - `radiusMacOS.popover`: `10 → 20` (`I4336:13195;110:856` `Body`, `needs-device-verification`)
  - `radiusMacOS.menu`: confirmed `12` (`4353:2522`), `window`: `16` (`585:3372`), `sheet`: `16` (`121:11423`), `menuItemHighlight`: `8` (`685:23692`), **new `utilityPanel`: `15`** (`4374:54812`).
- **Updated `radiusIOS` visible-surface radii (`tokens/shape.json`, all `needs-device-verification`):**
  - `popover`: `26 → 38` (`513:95247` `Popovers-(iPad-Only) Background`)
  - `menu`: `26 → 34` (`I5908:6372;10411:18670` `Menu Fill + Shadow`)
  - `contextMenuPreview`: `22 → 30` (`548:48135` / `548:50347` `Context-Menu Content Area`)
  - `textFieldRounded`: `12 → "capsule"` (`$kitExample`: `_Text-Field-Background` `5469:8386` `160×52 cr=26`, so height changes never break capsule shape; `build-tokens.mjs` emits `9999px` / `9999`, Flutter `CfTextField` uses `StadiumBorder()`, and `cupertino.base.css` remaps shadcn `--radius` to `--cf-radius-thumbnail-medium`).
- **Promoted 3 `color.json` estimates (`70 → 67` in `tokens/ESTIMATES.md`) & logged 2 `$kitConflict` entries (`3 → 5`):**
  - `dimming.sheetScrim`: promoted to `measured` (`#000000@0.2` / `#000000@0.48`, `Overlays/Default` `13207:178` & `13207:240`).
  - `selection.unemphasizedSelectedBackground`: `#DCDCDC/#464646 → #000000@0.14 / #FFFFFF@0.18` (`measured`, `VariableID:4356:10110`), `selection` parent promoted to `measured`.
  - `labelIOS.secondary.dark` & `separatorIOS.nonOpaque.dark`: Sketch values preserved primary; Figma `@0.70` (`13207:204`) & `@0.17` (`13207:239`) logged under `$kitConflict` (`needs-device-verification`).
- **Added `tokens/materials.json :: figmaGlass` (reference-only), enriched `layout.json` & `elevation.json` `$kitReference` blocks, and added `qa/KIT-QUIRKS.md`:** Preserved `typography.json` 100% unchanged per Official Apple HIG while documenting all 14 Apple Figma kit Dynamic Type quirks; clarified blur calibration wording (`calibration: derived (Figma Dev Mode CSS export convention radius/2); not verified against Apple OS`, no official source found).

## v2.1.1 — 2026-11-27 (Hygiene, Honest Claims, Device-Verification Tagging & License/Trigger Audit)

- **Honest Claim Audit (`N = 70` estimates):** Replaced unverified parity/percentage/persona wording in `README.md`, `GUIDE.md`, `skills/apple-design-core/SKILL.md`, `templates/AGENTS.apple.md`, and `templates/CLAUDE.apple.md` with explicit honest framing (`encodes Apple's published HIG principles and Apple Design Resources kit measurements; closest parity on Apple platforms with native APIs; documented approximation elsewhere; 70 values remain estimates (see tokens/ESTIMATES.md)`).
- **Added "Where It Works" Table (`README.md`):** Documented exact support boundaries and `untested` status across Claude Code, Google Antigravity, and Claude.ai Chat / Cowork.
- **Device-Verification Tagging for Phase 3c `radiusMacOS` Measurements:** Added `"$verification": "needs-device-verification"` and `"$kitMeasurementNote"` to `tokens/shape.json :: radiusMacOS` (zero numeric value changes) and tagged all 5 kit-measured radii (`window` 16, `sheet` 16, `alert` 10, `popover` 10, `menuItemHighlight` 8) with `[measured-from-kit, device-unverified]` in `05-shape.md`, `15-version-diff.md`, `window-chrome.md`, and `presentation.md`.
- **License & Trigger Audit (`_upgrade/03-merge/PHASE-6-HYGIENE-REPORT.md`):** Documented `LICENSE-NOTES.md` status of `tokens/source/*`, inventoried raw Apple files in the ZIP, proposed non-implemented `tokens/source/*` removal, audited personal paths, tightened the global Antigravity trigger in `~/.gemini/GEMINI.md` to explicit requests only, and verified non-destructive `setup-project.mjs` execution across mock Next.js, Flutter, and Tauri projects.

## v2.1.0 — 2026-11-26 (Zero-Config Auto-Bootstrap & Global Antigravity Trigger)

Eliminates manual setup friction across both Claude Code and Google Antigravity with a single-command cross-platform project bootstrapper and safe non-destructive initialization.

- **Added Zero-Config Auto-Bootstrapper (`scripts/setup-project.mjs`):** Zero-dependency Node ESM CLI (`--target <dir> [--platform ios|macos|adaptive|auto] [--mode new|redesign|auto] [--ide antigravity|claude|both] [--force] [--dry-run] [--json]`) that auto-detects Web (Next.js/React/Vite), Flutter, or Tauri 2 stacks and `new` vs `redesign` modes, generates `.apple-design.json`, dynamically injects the live plugin path into `.agent/rules/cupertino-forge.md` (zero `<PLUGIN_PATH>` placeholders), safely appends `CLAUDE.md` without duplicating, builds tokens via `scripts/build-tokens.mjs`, copies adapter starter primitives without overwriting existing user files unless `--force` is specified, and prints Scenario A / Scenario B next steps.
- **Wired Commands to Auto-Bootstrapper:** Updated `commands/apple-init.md` and `commands/apple-redesign.md` so Step 1 executes `node "${CLAUDE_PLUGIN_ROOT}/scripts/setup-project.mjs" --target .` (with `--mode redesign` in `/apple-redesign`).
- **Updated Doctor & Regression Coverage:** Added `scripts/setup-project.mjs` to `scripts/verify-plugin.mjs` core runtime validation (`24/24` files) and added `tests/setup-project-regression.test.mjs` covering Web redesign, Flutter new, Tauri redesign, `--dry-run`, `--force`, non-overwrite safety, safe `CLAUDE.md` append, and empty-dir exit `2`.
- **Updated Documentation & Release Packaging (`v2.1.0`):** Updated `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `README.md`, and `GUIDE.md` (`Section 4.11`) for the 1-command auto-bootstrap workflow and rebuilt `cupertino-forge-v2.1.0.zip`.

## v2.0.0 — 2026-11-26 (`cupertino-forge` Apple DNA v2 Release)

Major cross-platform release unifying official Apple HIG DocC tables, Apple iOS 27 / macOS 27 Sketch & Figma kit measurements, deterministic Playwright/Flutter/Tauri verification harnesses, an Existing Project Redesign Engine, Canonical Master Use-Flow, Google Antigravity cross-IDE bridge, and clean release packaging.

### Phase 4 — Final Sync, Release v2.0.0 & Clean Packaging (2026-11-26)
- **Version bump to `2.0.0`:** Updated `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `README.md`, and `GUIDE.md`.
- **Synced all foundation, macOS component, Tauri, and command docs with Phase 3c/3e measurements:** Updated `01-layout.md`, `05-shape.md`, `06-elevation.md`, `15-version-diff.md`, `components-macos/{window-chrome,presentation,controls}.md`, `skills/apple-tauri/SKILL.md`, and `commands/{apple-screen,apple-component,apple-sync}.md`; regenerated `skills/apple-flutter/assets/lib/apple_ui/theme/apple_tokens.dart`.
- **Honest parity audit:** Audited all manifests, `SKILL.md` files, `README.md`, and `GUIDE.md` — removed overstated "indistinguishable" / "look and feel exactly like Apple" wording in favor of explicit native parity vs cross-platform documented visual approximation (further tightened in v2.1.1 Phase 6 hygiene to remove the unverified "100% psychology" phrasing).
- **Added clean cross-platform packager (`scripts/package-plugin.mjs`):** Zero-dependency Node ZIP builder emitting `cupertino-forge-v2.0.0.zip` containing only runtime plugin files (strictly excluding `_upgrade/`, `_upgrade00-inputs/`, `.git/`, `tests/`, `qa/node_modules/`, `qa/references/`, `qa/out/`, and `*.log`).
- **Closed Phase 4 Merge Closure (`_upgrade/03-merge/MERGE-REPORT.md`):** Recorded full final verification proofs across Node, Web (Chromium/WebKit/Firefox), Flutter, Tauri, and remaining 70 estimated token checklist for physical Mac/iPhone validation.
- **Phase 4b Documentation Overhaul (`README.md`, `GUIDE.md`) & v2.0.0 ZIP Rebuild:** Rewrote `README.md` into a high-signal dual-IDE landing & quickstart doc (honest parity matrix, repository map, Claude Code + Google Antigravity setup, 7-command cheat sheet, Mermaid Master Use-Flow, verified CLI flags) and `GUIDE.md` into a complete engineering reference manual (Mermaid pipeline, token provenance, 5-stage brownfield redesign, copy-paste Web/Flutter/Tauri integration code, all 10 CLI/QA script specs with exact flags & exit codes, Windows gotchas, FAQ); audited with EGM (`egm-structural`, `egm-codebase-details`) & static cross-check (`0` broken internal paths/links), and rebuilt `_upgrade/scratch/cupertino-forge-v2.0.0.zip`.

### Phase 0 — Runtime Verification, Compliance Integrity & Confirmed Bug Fixes
- **Added `/apple-doctor` (`commands/apple-doctor.md`) & `scripts/verify-plugin.mjs`**: Cross-platform runtime validator (Windows, macOS, Linux via `path.join` and `process.execPath`) checking manifest, `${CLAUDE_PLUGIN_ROOT}/...` resolution (`32` paths), `tokens/*.json`, `lint.mjs` hooks, `build-tokens.mjs`, sound WAVs, and optional Python/Playwright probing (`NOT RUN` when missing instead of false `OK`).
- **Added `NOT RUN (<reason>)` status**: Updated `skills/apple-design-core/SKILL.md`, `skills/apple-design-audit/SKILL.md`, `skills/apple-design-audit/references/scorecard.md`, and `commands/apple-audit.md` so unexecuted passes are excluded/flagged honestly instead of reported `OK`.
- **Fixed `hooks/scripts/lint.mjs`**: Eliminated regex backtracking in `css-shadow`, `font-family`, and `raw-backdrop` (moving `\b` inside keyword branches so `var(--cf-*)` passes), normalized Windows CRLF & quoted `git status --porcelain` paths, and ensured `--json` emits clean parseable JSON without trailing summary text.
- **Fixed `scripts/build-tokens.mjs`**:
  - Emitted previously missing `--cf-radius-device-display` (`55px`), `--cf-radius-sheet-floating` (`38px`), `--cf-radius-sheet`, `--cf-shadow-none: none`, and all elevation levels in CSS, Tailwind v4 `@theme inline`, and Dart.
  - Scoped `@media (prefers-contrast: more)` so light high-contrast rules no longer override `:root[data-theme="dark"]`, and completed `@media (prefers-reduced-transparency: reduce)` + `:root[data-transparency="reduce"]` across all four glass surfaces (`glass`, `glass-clear`, `glass-large`, `glass-menu`).
- **Fixed `scripts/contrast-check.mjs`**: Added 3-digit hex (`#fff`) parsing without `TypeError`, updated WCAG sRGB linearization threshold from `0.03928` to `0.04045`, implemented Apple HIG Accessibility contrast rules (`<= 17pt`: `4.5:1`; `>= 18pt` or `Bold` or glyph: `3.0:1`), and auto-paired Apple `#0088FF` with Dark `#0091FF` so `node scripts/contrast-check.mjs --accent #0088FF` passes cleanly with advisory small-text warning.
- **Fixed Windows Python compatibility & Chrome/Edge discovery**: Replaced direct `python3` invocations in `agents/apple-design-reviewer.md`, `skills/apple-design-audit/SKILL.md`, `scripts/capture.py`, and `scripts/synth-sounds.py` with `python` (with macOS/Linux `python3` note), avoiding Windows Store alias exit `9009`, and added `LOCALAPPDATA` / `Program Files (x86)` / `msedge.exe` fallback paths in `scripts/capture.py`.
- **Fixed Toggle simultaneous haptic + sound firing**: Updated `haptic()` in `skills/apple-web/assets/lib/haptics.ts` to return `boolean` and gated `controls.tsx` `playSound()` on `!haptic('selection')`; exposed `CfHaptics.supported` in `cf_haptics.dart` and gated `cf_controls.dart` sound playback cleanly.
- **Added regression test suite (`tests/*.test.mjs`)**: 5 zero-dependency `node --test` suites verifying all 6 Phase 0 fixes.

### Phase 1 — Token Reconciliation, Provenance Metadata & Foundations Merge
- **Source & Provenance Audit (`tokens/*.json`)**:
  - Added `$source`, `$class` (`official` / `measured` / `inferred` / `estimated` / `platform-dependent`), `$url`, and `$platform` provenance metadata across all 9 token JSON files.
  - **`color.json`**: Kept kit-measured colors (`measured`); tagged HIG PNG-swatch high-contrast colors `inferred`; added explicit `official` tag to `dimming.clearGlassOverBrightContent` (`#000000@0.35`); moved previously hardcoded `build-tokens.mjs` macOS grouped/bg2/bg3/separatorOpaque and HC label values into `color.json` (`estimated`).
  - **`typography.json`**: Tagged `iosDynamicType`, `macosTextStyles`, and `trackingTables` (`sfProIOS`, `sfProMacOS`, `sfProRounded`) as `official` (verified `0` diffs against Official Apple HIG DocC `typography.json`); preserved HIG macOS weights (`headline` 700/800, `caption1` 400/500, `caption2` 500/600) while recording Sketch kit disagreement (`900`/`600`/`400`) under `$kitConflict` with `needs-device-verification`; added `nonLatin` rules (`Kohinoor Bangla`, `SF Arabic`, `0em` tracking override).
  - **`shape.json` & `layout.json`** (Rule 1 conflict protection): Kept Apple primary `deviceDisplay` (`55pt` / `30pt`) and `topDynamicIsland` (`62pt`); stored community SPI reports (`ScreenCorners` `62pt`/`18pt` and `screens.guide` `59pt`) under `$alt` with `$class: "inferred/community"`; added official HIG hit-target minimums/padding (`28/20`, `12/24`), Widgets (`16pt`/`11pt`), Live Activities (`14pt`/`28pt`), macOS menuBar (`24pt`), and split-view thin divider (`1pt`).
  - **`materials.json`, `motion.json`, `elevation.json`, `feedback.json`, `icons.json`**: Added `officialSpec`, unified `intensityCurve` (`0.7 + 0.6 * intensity`), Safari-aware `reducedTransparency`, `perfBudget` (`maxSimultaneousBackdrop: 6`, `flutterRequireBackdropGroup`), explicit `interruptible` + `reducedMotion` crossfade alternatives on every transition, and `sliderKnob.dark` fallback.
- **Upgraded `scripts/build-tokens.mjs`**: Removed all hardcoded hex strings; added non-Latin `:lang(bn), :lang(ar), :lang(he) { letter-spacing: 0 !important; }` CSS rule; added `--targets rust,json,estimates` (`apple_tokens.rs`, `cupertino.tokens.resolved.json`) and `--write-estimates` to auto-generate `tokens/ESTIMATES.md` (`80` estimated groups/entries + `3` conflicts/alternates).
- **Updated Foundations (`skills/apple-design-core/references/foundations/`)**: Updated `00`–`15` with `[official]`/`[measured]`/`[inferred]`/`[estimate]` tags, fixed `03-color.md` contrast boundary (`18pt` / `Bold` `3:1`, `<= 17pt` `4.5:1`), added Glass vs Solid decision tree & Safari matrix in `04-liquid-glass.md` and `11-accessibility.md`, added Interaction->Motion & shared-element transitions in `08-motion.md`, separated Official Oct 2026 HIG deltas vs press reports in `15-version-diff.md`, and added `16-localization-rtl.md`.

### Phase 3b-lite — Estimate Resolution Promotion
- **Promoted `tokens/shape.json :: borders` (`0.5px` hairline, `1px` control) from `estimated` to `measured`**: Verified directly against Apple iOS 27 Sketch Kit (`Controls.Light.Knobs - Toggle.03 - Clicked - Glow.borders.1` = `0.5px`, `.borders.0` = `1px`) and macOS 27 Sketch Kit (`Panels.Dark.borders.0` = `1px`, `Global.Focus Ring.borders.1` = `1px`).
- **Preserved `tokens/elevation.json :: levels.knob` & `levels.popover` as `estimated`**: Recorded Apple Sketch kit values under `$kitReference` (`$class: "measured-kit-reference"`) without overwriting primary cross-platform values (different component for macOS Panels vs Popover; iOS kit toggle knob shadow `0 3px 36px rgba(0,0,0,0.05)` appears flat/invisible in light/dark CSS without Sketch's dropped layers).

### Phase 3c — Figma Kit Geometry Measurement (iOS 27 & macOS 27, 2026-11-25)
- **Promoted to `$class: "measured"` (confirmed values):**
  - `shape.json :: continuousCorner.smoothing`: `0.6` (from `inferred` -> `measured`; 178 nodes across iOS 27 & macOS 27 Figma kits, e.g. `585:3372`, `5473:20461`).
  - `layout.json :: ios.toggle`: `64×28`, knob `38×24`, inset `2` (iOS 27 nodes `10456:1252`, `I5433:20197;508:70021`).
  - `layout.json :: ios.slider`: `trackHeight: 6`, knob `38×24` (iOS 27 nodes `5428:5504`, `5437:1568`).
  - `layout.json :: ios.searchField`: `height: 44` (`48pt` bottom variant noted; iOS 27 nodes `5565:33301`, `5840:30472`, `5565:35246`).
  - `layout.json :: macos.controlSizes`: `mini: 16, small: 20, regular: 24, large: 28, extraLarge: 36` (macOS 27 nodes `4348:11337/11331/11313/11319/11321`, `4341:2332`).
- **Updated & promoted to `$class: "measured"` (contradicted values, `$previous` preserved):**
  - `layout.json :: ios.stepper.width`: `94` -> `92` (iOS 27 nodes `5415:17699`, `29:56851`).
  - `layout.json :: ios.textField.height`: `44` -> `52` (iOS 27 node `553:23061`; `horizontalPadding: 16` confirmed).
  - `layout.json :: ios.alert.padding`: `20` -> `14` (iOS 27 nodes `65:57149`, `61:67601`; `width: 300`, `buttonHeight: 48` confirmed on `5446:6658`).
  - `layout.json :: ios.sheet`: `grabber` `36×5 (topInset 5)` -> `60×4 (topInset 6)`, `floatingInsetAtMedium` `8` -> `6` (iOS 27 nodes `5827:57545`, `10525:1687`, `10525:1635`).
  - `layout.json :: macos.menu.separatorHeight`: `9` -> `11` (macOS 27 node `4353:3152`; `itemHeight: 24` on `240:7945`, `outerPadding: 5` on `483:8811`).
- **Updated 5 unambiguous subfields in `shape.json :: radiusMacOS` (outer group kept `estimated`):**
  - `window`: `12` -> `16` (macOS 27 nodes `585:3372`, `4363:18479`).
  - `sheet`: `12` -> `16` (macOS 27 nodes `121:11423`, `4358:15436`).
  - `alert`: `16` -> `10` (macOS 27 nodes `121:11254`, `121:11240`).
  - `popover`: `16` -> `10` (macOS 27 nodes `4336:13293`, `4336:13305`).
  - `menuItemHighlight`: `6` -> `8` (macOS 27 nodes `685:23691`, `685:23678`).
- **Updated `$kitReference` in `tokens/elevation.json`:** Added Figma node references for `levels.knob` (`I478:1094;475:568;4348:11314`, `5437:1568`) and `levels.popover` (`61:65449`); primary estimates preserved.

### Phase 3d — Existing Project Redesign Engine & Google Antigravity Bridge (2026-11-26)
- **Added Existing Project Redesign Playbook (`skills/apple-design-core/references/patterns/redesign-playbook.md`):** 5-section engineering guide covering Deconstruction & IA Audit, Psychology & Philosophy Mapping, iOS/macOS Pattern Translation Matrix, Motion & Micro-interaction Upgrade Checklist, and Platform-Specific Conversion Order (Web, Flutter, Tauri).
- **Added `/apple-redesign` command (`commands/apple-redesign.md`) & router entry (`skills/apple-design-core/SKILL.md`):** Workflow command for detecting stack/style, loading `redesign-playbook.md`, converting screens in order, and running static/runtime QA audits.
- **Added Google Antigravity & Cross-IDE Bridge (`templates/AGENTS.apple.md`):** Portable rule template for `.agent/rules/` or project-root `AGENTS.md` with `<PLUGIN_PATH>` routing and manual terminal verification commands (`build-tokens.mjs`, `lint.mjs`, `contrast-check.mjs`, `computed-style-audit.mjs`, `ux-keyboard.mjs`) replacing Claude Code hooks.
- **Updated `README.md`, `GUIDE.md`, and `scripts/verify-plugin.mjs`:** Documented Google Antigravity setup, `/apple-redesign`, honest cross-platform parity framing, and added the 3 new Phase 3d artifacts to `verify-plugin.mjs` core runtime validation (`21/21` files).

### Phase 3e — Canonical Master Use-Flow & Plugin Readiness Audit (2026-11-26)
- **Added Canonical Master Use-Flow (`skills/apple-design-core/references/workflows/use-flow.md`):** Unified 5-section execution workflow (Entry Decision Tree for Scenarios A–D, Step-by-Step Serial Execution Flow, Blocking Quality Gates with `NOT RUN (<reason>)` discipline, Claude Code vs. Google Antigravity Execution Mapping, and Best-Output Prompting & Anti-Shortcut Rules).
- **Synced IDE entrypoints & router:** Added `workflows/use-flow.md` as Step 0 and top router entry in `skills/apple-design-core/SKILL.md`, linked it at the start of `templates/CLAUDE.apple.md` and `templates/AGENTS.apple.md`, updated `commands/apple-init.md` next-command handoff (`/apple-screen` vs `/apple-redesign`), and documented the Master Use-Flow in `README.md` and `GUIDE.md`.
- **Updated `scripts/verify-plugin.mjs`:** Added `skills/apple-design-core/references/workflows/use-flow.md` to `requiredFiles` (`22/22` core runtime files verified).
