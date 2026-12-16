# Roadmap

## Planned

<!-- Decided features, ready to be worked on -->

- [ ] Release notes come out masked: in the 3.0.0 run semantic-release replaced "marlinjai", "brain" and "crypto" with `[secure]` in its log, in CHANGELOG.md and in the GitHub release notes (both corrected by hand; 2.0.0 was fine). Find the environment variable whose name semantic-release treats as secret and whose value is one of those words (its hide-sensitive filter matches names containing token, password, credential, secret or private), and keep it out of the release step's environment before the next release. (2026-12-16)

## In Progress

<!-- Currently being implemented -->

## Completed

<!-- Done — move to CHANGELOG.md on release -->

