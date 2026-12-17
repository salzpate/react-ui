import { preview } from '../.storybook/preview';
import PageLink from '../src/components/PageLink/PageLink';

const meta = preview.meta({
  title: 'Components/Commons/PageLink',
  component: PageLink,
});

export default meta;

export const Default = meta.story({
  args: {
    href: 'www.salzpaten.de',
    children: 'Link',
  },
});
