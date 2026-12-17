# CSF Format Investigation Report

## Summary

All 14 stories in `stories/` use **CSF 3** format. No CSF 4 features are used anywhere. The project runs Storybook 11.0.7, which ships with `defineMeta` (CSF 4) in its `storybook/csf` module, but the official `storybook migrate --list` command does **not** offer a `csf-3-to-4` codemod — only `csf-2-to-3`, `find-implicit-spies`, and `upgrade-deprecated-types` are listed.

---

## Evidence

### 1. CSF version used: CSF 3 throughout

Every story file follows the same pattern:

```ts
// CSF 3 pattern — representative example: stories/ButtonLink.stories.tsx
import { Meta, StoryObj } from '@storybook/nextjs-vite';
import ButtonLink from '../src/components/ButtonLink/ButtonLink';

const meta: Meta<typeof ButtonLink> = {
  title: 'Components/Commons/ButtonLink',
  component: ButtonLink,
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof ButtonLink>;

export const Default: Story = {
  args: {
    href: 'www.salzpaten.de',
    children: 'Link',
  },
};
```

This structure — `const meta` with `export default meta`, plus `export const Story: Story = { args: {...} }` — is the defining signature of **CSF 3**.

All 14 story files follow this pattern:

| File                              | `satisfies Meta<…>` guard                           |
| --------------------------------- | --------------------------------------------------- |
| `Banner.stories.tsx`              | ✅                                                  |
| `ButtonLink.stories.tsx`          | ✅                                                  |
| `ContactCard.stories.tsx`         | ❌ (no `satisfies`, but still CSF 3)                |
| `DataList.stories.tsx`            | ❌ (no `satisfies`, but still CSF 3)                |
| `DisplayMore.stories.tsx`         | ✅                                                  |
| `Footer.stories.tsx`              | ✅                                                  |
| `FooterLink.stories.tsx`          | ✅                                                  |
| `HeadlineTextElement.stories.tsx` | ✅                                                  |
| `MoreLink.stories.tsx`            | ✅                                                  |
| `NavLink.stories.tsx`             | ✅                                                  |
| `PageLink.stories.tsx`            | ✅                                                  |
| `PageSection.stories.tsx`         | ✅                                                  |
| `SnackBar.stories.tsx`            | ✅ (inferred meta without explicit type annotation) |
| `PageLink.stories.tsx`            | ✅                                                  |

Two files (`ContactCard.stories.tsx`, `DataList.stories.tsx`) omit the `satisfies Meta<typeof …>` guard on the meta object — a minor typing inconsistency within CSF 3, not a CSF version difference.

### 2. CSF 4 features used: none

No story file uses:

- `defineMeta()` from `@storybook/nextjs-vite`
- `preview.meta()` (the `definePreview`-based factory variant)
- `const { Story } = defineMeta(…)` pattern

### 3. `.storybook/preview.ts`

```ts
import type { Preview } from '@storybook/nextjs-vite';
import '../styles/globals.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on.*' },
    backgrounds: {
      options: {
        dark: { name: 'Dark', value: '#333' },
        light: { name: 'Light', value: '#F7F9F2' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' },
  },
  tags: ['autodocs'],
};

export default preview;
```

This is a standard CSF 3 preview. It does **not** use `definePreview()` (the CSF 4 preview factory), which would be a prerequisite for the `preview.meta()` CSF 4 variant.

### 4. `.storybook/main.ts`

```ts
import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
};

export default config;
```

Standard configuration, no CSF 4-specific settings. The framework is `@storybook/nextjs-vite` at version 11.0.7.

### 5. Automatic migration availability

Running `npx storybook migrate --list` in the project returns:

```
csf-2-to-3
find-implicit-spies
upgrade-deprecated-types
```

**There is no `csf-3-to-4` codemod available.** The command `npx storybook migrate csf-3-to-4 --glob 'stories/**/*.stories.tsx'` would fail.

Storybook 11 ships the `defineMeta` function in `storybook/csf` (confirmed in `node_modules/storybook/dist/csf/index.js`), and its AI tooling references CSF 4 syntax internally for Svelte CSF. However, for React/TypeScript projects, CSF 4 is an opt-in that requires manually rewriting stories — no automated migration exists yet.

---

## Conclusions and Recommendations

**The stories use CSF 3, which is fully supported and functional in Storybook 11.** There is no broken behavior to fix.

If you want to adopt CSF 4 (`defineMeta`), here is what it involves:

1. **Migrate `preview.ts`** to use `definePreview()`:

   ```ts
   // .storybook/preview.ts (CSF 4)
   import { definePreview } from '@storybook/nextjs-vite';
   export default definePreview({/* same config */});
   ```

2. **Rewrite each story file** from the `export default meta` + `export const Story` pattern to the `defineMeta` factory pattern:

   ```ts
   // CSF 4 example
   import preview from '../.storybook/preview';
   import ButtonLink from '../src/components/ButtonLink/ButtonLink';

   const { Story } = preview.meta({
     title: 'Components/Commons/ButtonLink',
     component: ButtonLink,
   });

   export const Default = new Story({
     args: { href: 'www.salzpaten.de', children: 'Link' },
   });
   ```

3. **This must be done manually** — no Storybook CLI codemod exists for it. The two files missing the `satisfies` guard (`ContactCard.stories.tsx`, `DataList.stories.tsx`) should be fixed in the same pass.

**Recommendation**: Hold off on CSF 4 migration until an official codemod is available, since the manual rewrite of all 14 files carries real effort and no functional benefit today. The existing CSF 3 stories work correctly with Storybook 11.
