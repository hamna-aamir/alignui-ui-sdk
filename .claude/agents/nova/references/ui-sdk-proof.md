# Behaviour proof: the UI SDK bridge (any `shots:`)

When the project's `package.json` has `@ui-sdk/react` (or another
`@ui-sdk/*` framework package), behaviour is proved through the kit's agent
bridge (`node_modules/@ui-sdk/react/docs/agents.md`), whatever `shots:` says.
Looks never are: they stay with the values read, the faults read and the
pictures, as `references/proof.md` says.

- **Setting it up (Build, once).** In development only, the app creates the
  bridge (`createAgent` from `@ui-sdk/react/agent`) and sets
  `window.__uiAgent` to it, behind `import.meta.env.DEV` (or the stack's
  dev flag), so a production build holds neither. Build proves that once
  with a search of the built files. Our own components join only when they
  are built with `definePrimitive`; plain display parts (cards, bars,
  badges) never show in it.
- **Reading.** `orca eval "JSON.stringify(window.__uiAgent.snapshot())"` on
  the job's tab lists each UI SDK component with its label, value, state and
  actions. Keep only the changed part. `window.__uiAgent.query({ within:
  "<label>", text: "<word>" })` searches a list's choices.
- **Doing.** `window.__uiAgent.act({ steps: [{ ref: "<label>", action:
  "<action>", args: [...] }] })` sets values and calls actions through the
  component's own API, so the app's callbacks and checks run. Read again
  after it: the proof is the read after, not the call.
- **What it proves:** values (`price: 4500`), what is selected, open,
  checked or disabled, which choices a list holds, and what an action
  changed (`Save → value saved, Save: disabled while saving`). Prefer it to
  a picture or a snapshot for these.
- **What it does not prove:** that a person can reach and press the
  control. `act` skips the pointer and the keyboard, so each changed flow
  is still walked once for real (`orca click`, `orca fill`, keys), and
  focus, hit areas, covered controls and every look are checked as `references/proof.md` says.
  Secret fields (passwords, one-time codes) read `"[redacted]"`: prove
  them by what happens next.
- **The file.** Save the reads and the acts in order in the state's `.txt`
  (`<screen>-<state>-<platform>-<mode>.txt`) under a `Behaviour (bridge):`
  heading, one line each: `act Stage chips select Ready → snapshot: Stage
  chips value Ready, Making off`. With `shots: full` it goes beside the
  pictures; it replaces none of them.
