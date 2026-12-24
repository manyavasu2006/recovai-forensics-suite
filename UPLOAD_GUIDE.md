# Publishing to GitHub

Extract this archive. Copy its contents, including hidden files and directories, into a local clone of the existing repository. Do not copy the ZIP itself. Review existing changes before replacing files. Use a feature branch and pull request rather than force pushing.

Run `npm ci`, `npm test`, `npm run typecheck` and `npm run build` with Node 24 before committing. Review `git status` and `git diff` before staging. Do not commit secrets, node_modules or dist. The proposed MIT license requires rights-holder approval before adoption; preserve any existing applicable license.
