# Changelog

## 0.1.0-alpha.4

- Rewrote `memoTemplates.ts` import from `./speciesMemo` to `@askkim/pedigree-host/speciesMemo`.

## 0.1.0-alpha.3

- Removed duplicate `speciesMemo.ts` (now owned solely by `@askkim/pedigree-host/speciesMemo`) and added named subpath export `./memoTemplates`.

## 0.1.0-alpha.2

- Removed `useMemoAndTaskActions.ts` (shared host store slice covering both memos and tasks/calendar).

## 0.1.0-alpha.1

- Initial Alpha V1 plugin extraction scaffold for `@askkim/pedigree-memo` (6 source files under `src/plugin/`).
