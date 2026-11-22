<script lang="ts">
  import { onMount, untrack } from "svelte";
  import { cubicOut } from "svelte/easing";
  import { fade, fly } from "svelte/transition";
  import ConsentDialog from "./lib/ConsentDialog.svelte";
  import Icon from "./lib/Icon.svelte";
  import LicencesDialog from "./lib/LicencesDialog.svelte";
  import OutputPanel from "./lib/OutputPanel.svelte";
  import AssemblyPanel from "./lib/AssemblyPanel.svelte";
  import BaseplatePanel from "./lib/BaseplatePanel.svelte";
  import BinsBar from "./lib/BinsBar.svelte";
  import BinPanel from "./lib/BinPanel.svelte";
  import ConnectorPanel from "./lib/ConnectorPanel.svelte";
  import LabelPanel from "./lib/LabelPanel.svelte";
  import ParamsPanel from "./lib/ParamsPanel.svelte";
  import PreviewStage from "./lib/PreviewStage.svelte";
  import Segmented from "./lib/Segmented.svelte";
  import { ISSUES_URL, PART_NAME, formatSize } from "./lib/parts";
  import { editor } from "./lib/store.svelte";
  import { theme } from "./lib/theme.svelte";

  const toggleTheme = () => theme.toggle();
  $effect(() => {
    document.documentElement.dataset.theme = theme.value;
  });

  // The editor fills the window and scrolls inside its panels: the page itself must not
  // move (no scrolling, no rubber band). The landing page scrolls as usual.
  $effect(() => {
    document.documentElement.classList.add("editor");
    return () => document.documentElement.classList.remove("editor");
  });

  // the lid and the label exist only for a bin that has them switched on
  $effect(() => editor.leaveSwitchedOffPart());

  let exportDialog: HTMLDialogElement;
  let openInput: HTMLInputElement;
  let dragging = $state(false);
  let renaming = $state(false);
  let now = $state(Date.now());

  // every change goes to the worker; the name follows the lid until it is renamed
  let touched = false;
  // A colour is not geometry: the preview paints the parts with it, no rebuild is needed (the
  // colour picker sends a change with every step of the drag). Only the set and a bin with its
  // label carry colours in the built model; they are rebuilt once the picker rests.
  // (the keys are skipped before they are read: reading one would make the effect depend on it)
  const withoutColours = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(withoutColours);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.keys(value)
          .filter((key) => !key.endsWith("_color"))
          .map((key) => [key, withoutColours((value as Record<string, unknown>)[key])]),
      );
    }
    return value;
  };
  const onlyColours = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(onlyColours);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.keys(value)
          .filter(
            (key) =>
              key.endsWith("_color") ||
              untrack(
                () => typeof (value as Record<string, unknown>)[key] === "object",
              ),
          )
          .map((key) => [key, onlyColours((value as Record<string, unknown>)[key])]),
      );
    }
    return value;
  };
  // Strings: an effect that reads one runs again only when the text changes, not each time the
  // objects it was made from are touched (a colour changes a bin, but not this text).
  const geometryKey = $derived(
    JSON.stringify(
      withoutColours([
        editor.part,
        editor.active,
        editor.maxTile,
        editor.drawerHeight,
        editor.showLabel,
        // a set: every bin, its place and its lid are part of what is built and saved
        editor.binsNow,
        editor.baseplate,
      ]),
    ),
  );
  const colourKey = $derived(
    JSON.stringify(onlyColours([editor.active, editor.binsNow, editor.baseplate])),
  );
  // a bin or the plate got another size: every bin goes where it fits
  const sizeKey = $derived(
    JSON.stringify([
      editor.baseplate.units_x,
      editor.baseplate.units_y,
      editor.binsNow.map((b) => [b.bin.units_x, b.bin.units_y, b.turned]),
    ]),
  );
  $effect(() => {
    void geometryKey;
    untrack(() => {
      editor.syncName();
      editor.requestBuild();
      if (touched) editor.autosave();
      touched = true;
    });
  });
  $effect(() => {
    void sizeKey;
    untrack(() => editor.settleBins());
  });
  let saveTimer: ReturnType<typeof setTimeout> | undefined;
  $effect(() => {
    void colourKey;
    untrack(() => {
      if (!touched) return;
      if (editor.bakesColours) editor.requestBuild(400);
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => editor.autosave(), 500);
    });
  });

  $effect(() => {
    if (!editor.slow) return;
    const timer = setInterval(() => (now = Date.now()), 200);
    return () => clearInterval(timer);
  });

  onMount(() => editor.requestBuild());

  /** The drawer from "Fit a drawer": width and depth of the plate, and its height if given. */
  const drawerBox = $derived(
    editor.baseplate.plate_min_x_mm > 0 &&
      editor.baseplate.plate_min_y_mm > 0 &&
      ["baseplate", "bin", "lid", "assembly"].includes(editor.part)
      ? {
          x: editor.baseplate.plate_min_x_mm,
          y: editor.baseplate.plate_min_y_mm,
          z: editor.drawerHeight,
        }
      : null,
  );

  // Errors and warnings slide in from the right edge, straight to the left (500 ms, none
  // with reduced motion).
  const slideTime = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 500;
  const slideIn = (node: Element) =>
    fly(node, {
      x: (node as HTMLElement).offsetWidth + 24,
      y: 0,
      duration: slideTime,
      easing: cubicOut,
      opacity: 1,
    });

  /** Only the first sentence of a warning; the numbers are in the panel, in red. */
  const firstSentence = (text: string) => {
    const first = text.split(/\.\s+(?=[A-Z])/)[0] ?? text;
    return first.endsWith(".") ? first : `${first}.`;
  };

  const elapsed = $derived(((now - editor.startedAt) / 1000).toFixed(1));

  const onDrop = async (event: DragEvent) => {
    event.preventDefault();
    dragging = false;
    const file = event.dataTransfer?.files[0];
    if (file?.name.endsWith(".json")) editor.open(await file.text(), file.name);
  };

  const onKey = (event: KeyboardEvent) => {
    if (!(event.ctrlKey || event.metaKey)) return;
    if (event.key === "e") {
      event.preventDefault();
      exportDialog.showModal();
    } else if (event.key === "o") {
      event.preventDefault();
      openInput.click();
    }
  };

  let licences = $state(false);
</script>

<svelte:window onkeydown={onKey} />

<a class="skip-link" href="#main">Skip to content</a>

<div
  class="app"
  role="presentation"
  ondragover={(event) => {
    event.preventDefault();
    dragging = true;
  }}
  ondragleave={() => (dragging = false)}
  ondrop={onDrop}
>
  <header class="topbar">
    <div class="brand">
      <a class="logo" href="#/" aria-label="Ultimate Gridfinity Generator, home">
        <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true" fill="none">
          <rect
            x="3"
            y="3"
            width="34"
            height="34"
            rx="8"
            stroke="currentColor"
            stroke-width="3"
          />
          <path d="M20 3v34M3 20h34" stroke="currentColor" stroke-width="3" />
          <path d="M23 6h6a5 5 0 0 1 5 5v6H23z" fill="var(--accent)" />
        </svg>
      </a>
      <div class="name">
        {#if renaming}
          <!-- svelte-ignore a11y_autofocus -->
          <input
            class="t-strong rename"
            aria-label="Model name"
            autofocus
            bind:value={editor.name}
            onblur={() => (renaming = false)}
            oninput={() => (editor.renamed = true)}
            onkeydown={(event) => event.key === "Enter" && (renaming = false)}
          />
        {:else}
          <button
            type="button"
            class="t-strong"
            onclick={() => (renaming = true)}
            title="Rename"
          >
            {editor.name}
          </button>
        {/if}
        <span class="t-caption">
          {editor.consent !== "yes" || editor.storageFailed
            ? "Not saved in this browser"
            : "Saved in this browser"}
        </span>
      </div>
    </div>

    <div class="switch">
      <Segmented
        label="Part type"
        hideLabel
        bind:value={editor.part}
        options={[
          { value: "baseplate", label: PART_NAME.baseplate },
          { value: "bin", label: PART_NAME.bin },
          ...(["label", "connector", "lid"] as const).map((value) => ({
            value,
            label: PART_NAME[value],
            ...editor.partLock(value),
          })),
          { value: "assembly", label: PART_NAME.assembly },
        ]}
      />
    </div>

    <div class="actions">
      <button
        type="button"
        class="ghost"
        onclick={toggleTheme}
        aria-label={theme.label}
        title={theme.label}
      >
        <Icon name={theme.icon} />
      </button>
      <button type="button" class="ghost" onclick={() => openInput.click()}>
        <Icon name="folder-open" /><span class="long">Open</span>
      </button>
      <a class="ghost" href={ISSUES_URL} target="_blank" rel="noopener">
        <Icon name="bug" /><span class="long">Report bug</span>
      </a>
      <button
        type="button"
        class="ghost export-btn"
        onclick={() => exportDialog.showModal()}
      >
        <Icon name="download" /><span class="long">Export</span>
      </button>
      <input
        bind:this={openInput}
        class="visually-hidden"
        type="file"
        accept=".json,application/json"
        tabindex="-1"
        aria-label="Open a saved model file"
        onchange={async (event) => {
          const file = event.currentTarget.files?.[0];
          if (file) editor.open(await file.text(), file.name);
          event.currentTarget.value = "";
        }}
      />
    </div>
  </header>

  <main id="main" class="main">
    <h1 class="visually-hidden">Ultimate Gridfinity Generator: {editor.noun} editor</h1>
    <aside class="params" aria-label="Parameters">
      <div class="panel-body">
        {#if editor.part === "bin" || editor.part === "label" || editor.part === "lid"}
          <BinsBar />
        {/if}
        {#if editor.part === "baseplate"}
          <BaseplatePanel />
        {:else if editor.part === "assembly"}
          <AssemblyPanel />
        {:else if editor.part === "bin"}
          <BinPanel />
        {:else if editor.part === "label"}
          <LabelPanel />
        {:else if editor.part === "connector"}
          <ConnectorPanel />
        {:else}
          <ParamsPanel />
        {/if}
      </div>
      <p class="version t-caption n-s">
        <span>Version {__APP_VERSION__}</span>
        <span class="links">
          <button type="button" class="link" onclick={() => (licences = true)}>
            Licenses
          </button>
          <a class="link" href="./privacy.html">Privacy</a>
          <a class="link" href="./imprint.html">Imprint</a>
        </span>
      </p>
    </aside>

    <section class="preview" aria-label="Preview">
      <PreviewStage
        model={editor.model}
        colours={editor.colours}
        labelArea={editor.model?.labelArea}
        bed={editor.bedCheck && (!editor.model?.tiles || editor.part === "assembly")
          ? {
              x: editor.bed[0],
              y: editor.bed[1],
              plate: editor.printerInfo.plate,
            }
          : undefined}
        bedFits={!editor.bedResult || editor.bedResult.fits}
        units={editor.units}
        drawer={drawerBox}
        dimmed={editor.slow && !!editor.model}
        theme={theme.value}
      />
      <div class="live" aria-live="polite">
        {#if editor.slow}
          <p class="pill status n-s">
            <Icon name="loader-circle" size={16} /> Computing… {elapsed} s
          </p>
        {/if}
      </div>
      {#if editor.status === "needs-fix"}
        <div
          class="alert top"
          role="alert"
          in:slideIn
          out:fade={{ duration: slideTime / 2 }}
        >
          <Icon name="triangle-alert" />
          <p>{firstSentence(editor.message)}</p>
        </div>
      {:else if editor.status === "worker-error"}
        <div
          class="alert centre"
          role="alert"
          in:slideIn
          out:fade={{ duration: slideTime / 2 }}
        >
          <Icon name="triangle-alert" />
          <div>
            <p>The preview stopped. {editor.message}</p>
            <p>
              Your settings are kept. Make the {editor.noun} smaller, then try again.
            </p>
            <button type="button" onclick={() => editor.retry()}>Try again</button>
          </div>
        </div>
      {:else if editor.bedCheck && editor.bedResult && !editor.bedResult.fits && editor.model}
        <div
          class="alert top"
          role="alert"
          in:slideIn
          out:fade={{ duration: slideTime / 2 }}
        >
          <Icon name="triangle-alert" />
          <div>
            {#if !editor.bedResult.footprintFits}
              <p>This {editor.noun} does not fit {editor.printer}.</p>
            {/if}
            {#if !editor.bedResult.heightFits}
              <p>
                Z check: this {editor.noun} is {formatSize([editor.model.size[2]])} mm tall,
                {editor.printer} is only {editor.bed[2]} mm high.
              </p>
            {/if}
            <div class="fixes">
              {#if editor.part === "baseplate" && !editor.baseplate.split_to_bed}
                <button
                  type="button"
                  onclick={() => (editor.baseplate.split_to_bed = true)}
                >
                  Split into pieces that fit
                </button>
              {/if}
              {#if editor.bedFixes.x}
                <button
                  type="button"
                  onclick={() => editor.setUnits("x", editor.bedFixes.x)}
                >
                  Set Width to {editor.bedFixes.x}
                </button>
              {/if}
              {#if editor.bedFixes.height}
                <button
                  type="button"
                  onclick={() => (editor.bin.height_units = editor.bedFixes.height)}
                >
                  Set Height to {editor.bedFixes.height}
                </button>
              {/if}
              {#if editor.bedFixes.y}
                <button
                  type="button"
                  onclick={() => editor.setUnits("y", editor.bedFixes.y)}
                >
                  Set Depth to {editor.bedFixes.y}
                </button>
              {/if}
            </div>
          </div>
        </div>
      {:else if editor.warnings.length > 0}
        <div
          class="alert top warn"
          role="status"
          in:slideIn
          out:fade={{ duration: slideTime / 2 }}
        >
          <Icon name="triangle-alert" />
          <div>
            {#each editor.warnings as warning (warning)}<p>
                {firstSentence(warning)}
              </p>{/each}
            {#if editor.drawer.on && !editor.drawer.fits && ((editor.part === "bin" && editor.drawer.binFitsAtAll) || (editor.part === "lid" && editor.drawer.lidFitsAtAll))}
              <div class="fixes">
                <button type="button" onclick={() => editor.fitHeightToDrawer()}>
                  {editor.part === "bin"
                    ? `Set Height to ${editor.drawer.binUnitsFit}`
                    : "Lower the lid to fit"}
                </button>
              </div>
            {/if}
          </div>
        </div>
      {/if}
      {#if editor.slow}<div class="sweep"></div>{/if}
    </section>

    <aside class="output" aria-label="Output">
      <OutputPanel />
    </aside>
  </main>

  {#if dragging}<div class="drop-overlay t-strong">
      Drop a saved model (.json) to open it
    </div>{/if}
</div>

<dialog bind:this={exportDialog} class="sheet" aria-label="Export and model file">
  <button
    type="button"
    class="ghost close"
    aria-label="Close"
    onclick={() => exportDialog.close()}
  >
    <Icon name="x" />
  </button>
  <OutputPanel />
</dialog>

<ConsentDialog />

<LicencesDialog bind:open={licences} />

<style>
  .app {
    overflow: hidden;
    display: grid;
    grid-template-rows: var(--size-header) minmax(0, 1fr);
    height: 100dvh;
  }
  .topbar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: var(--space-4);
    padding: 0 var(--space-4);
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    min-width: 0;
  }
  .logo {
    display: inline-flex;
    color: inherit;
  }
  .name {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .name button,
  .rename {
    border: 0;
    background: none;
    padding: 0;
    text-align: left;
    cursor: text;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-1);
  }
  .ghost {
    color: inherit;
    text-decoration: none;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: var(--size-control);
    min-width: var(--size-control);
    padding: 0 var(--space-2);
    border: 0;
    border-radius: var(--radius-control);
    background: none;
    cursor: pointer;
    justify-content: center;
  }
  .ghost:hover {
    background: var(--surface-2);
  }
  .link {
    border: 0;
    background: none;
    padding: 0;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }
  .export-btn {
    display: none;
  }
  .main {
    display: grid;
    grid-template-columns: var(--col-params) minmax(0, 1fr) var(--col-output);
    min-height: 0;
  }
  .params,
  .output {
    overscroll-behavior: contain;
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--surface);
  }
  .params {
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--line);
  }
  .panel-body {
    flex: none;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-1) var(--space-3);
  }
  .version {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    margin-top: auto;
    padding: var(--space-5);
    color: var(--text-3);
  }
  .output {
    border-left: 1px solid var(--line);
  }
  .preview {
    position: relative;
    min-height: 0;
    /* a message slides in from behind the panel on the right, not over it */
    overflow: hidden;
  }
  .pill {
    position: absolute;
    top: var(--space-4);
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    height: var(--size-control-sm);
    padding: 0 var(--space-3);
    border-radius: var(--radius-round);
    background: var(--surface);
    box-shadow: var(--shadow-float);
  }
  .live {
    display: contents;
  }
  .status {
    right: var(--space-4);
  }
  .alert {
    position: absolute;
    display: flex;
    gap: var(--space-3);
    padding: var(--space-4);
    max-width: 520px;
    background: var(--error-soft);
    border: 1px solid var(--error-line);
    border-radius: var(--radius-panel);
    box-shadow: var(--shadow-float);
    color: var(--text);
  }
  .alert :global(.icon) {
    color: var(--error);
  }
  .alert.warn {
    background: var(--warning-soft);
    border-color: var(--warning);
  }
  .alert.warn :global(.icon) {
    color: var(--warning);
  }
  .alert.top {
    top: var(--space-4);
    right: var(--space-4);
    width: min(520px, calc(100% - var(--space-7)));
  }
  .alert.centre {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .fixes {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
  .alert button {
    margin-top: var(--space-3);
    min-height: var(--size-control);
    padding: 0 var(--space-4);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-control);
    background: var(--surface);
    cursor: pointer;
  }
  .sweep {
    position: absolute;
    top: 0;
    left: 0;
    height: 2px;
    width: 30%;
    background: var(--accent);
    animation: sweep 1.1s var(--ease) infinite;
  }
  @keyframes sweep {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(340%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .sweep {
      animation: none;
      width: 100%;
    }
  }
  .drop-overlay {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    background: var(--scrim);
    color: var(--text);
    pointer-events: none;
  }
  .sheet {
    width: min(100%, 360px);
    max-height: 100dvh;
    margin: 0 0 0 auto;
    padding: 0;
    border: 0;
    border-radius: var(--radius-panel) 0 0 var(--radius-panel);
    background: var(--surface);
    color: var(--text);
    box-shadow: var(--shadow-float);
  }
  .sheet::backdrop {
    background: var(--scrim);
  }
  .close {
    position: absolute;
    top: var(--space-2);
    right: var(--space-2);
  }

  @media (min-width: 1200px) {
    .sheet {
      display: none;
    }
  }
  @media (max-width: 1199px) {
    .main {
      grid-template-columns: 320px minmax(0, 1fr);
    }
    .output {
      display: none;
    }
    .export-btn {
      display: inline-flex;
    }
  }
  /* six part tabs need room: below 900 px the buttons of the top bar lose their words */
  @media (max-width: 899px) {
    .long {
      display: none;
    }
  }
  @media (max-width: 719px) {
    .topbar {
      grid-template-columns: 1fr auto;
    }
    .switch {
      display: none;
    }
    .long {
      display: none;
    }
    .main {
      grid-template-columns: minmax(0, 1fr);
      /* the preview holds the part menu, which opens upwards over it: tall enough for its six
         entries (about 300 px with the toolbar), else the top ones hide under the header */
      grid-template-rows: clamp(350px, 46%, 60%) minmax(0, 1fr);
    }
    .preview {
      order: -1;
    }
    .params {
      border-right: 0;
    }
    .sheet {
      width: 100%;
      margin: auto 0 0;
      max-height: 85dvh;
      border-radius: var(--radius-panel) var(--radius-panel) 0 0;
    }
  }
</style>
