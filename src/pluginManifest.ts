/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Species Memo Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-memo`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-memo',
  version: '0.1.0-alpha.1',
  moduleId: 'memo',
  kind: 'route-cluster',
  title: 'Pedigree Species Memo Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@utils/browserUiHelpers',
    '@utils/lazyRoute',
  ]),
  sourceFileCount: 6,
  sourceFiles: Object.freeze([
    'src/components/SpeciesMemoScreen.tsx',
    'src/components/routes/memo.tsx',
    'src/components/speciesDashboard/PinnedMemoCard.tsx',
    'src/domain/memoTemplates.ts',
    'src/domain/speciesMemo.ts',
    'src/hooks/workspaceStore/useMemoAndTaskActions.ts',
  ]),
});
