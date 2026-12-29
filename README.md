# EchoRelay links

This small GitHub Pages site handles capitalization of the [EchoRelay microphone test](https://cxyder.github.io/EchoRelay/). Enter [cxyder.github.io/echorelay/](https://cxyder.github.io/echorelay/) on a device with a touch keyboard.

The [EchoRelay project](https://github.com/Cxyder/EchoRelay) owns the canonical path `/EchoRelay/`. The builder writes a static redirect for each other spelling of the same nine letters. All 511 aliases point to the same fixed HTTPS URL. No user-supplied redirect target, microphone request, telemetry or cookies are involved in the redirects.

Other paths have no redirect. This repository does not contain the skill, microphone test, model or user data.

## Publishing

The **Publish EchoRelay links** workflow is run manually on the default branch. It builds and checks the pages on a case-sensitive Linux filesystem, then deploys only the generated artifact to GitHub Pages. The generated paths are deliberately absent from the source checkout so the repository remains portable.

For a local build run `node build.mjs` on a case-sensitive filesystem and provide an empty output directory named `_site` or let the builder create it. The builder refuses a non-empty output directory.
