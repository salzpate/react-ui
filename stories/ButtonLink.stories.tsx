import { preview } from '../.storybook/preview';
import ButtonLink from '../src/components/ButtonLink/ButtonLink';

const meta = preview.meta({
  title: 'Components/Commons/ButtonLink',
  component: ButtonLink,
});

export default meta;

export const Default = meta.story({
  args: {
    href: 'www.salzpaten.de',
    children: 'Link',
  },
});
