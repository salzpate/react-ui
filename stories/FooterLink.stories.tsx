import { preview } from '../.storybook/preview';
import FooterLink from '../src/components/Footer/FooterLink/FooterLink';

const meta = preview.meta({
  title: 'Components/Footer/FooterLink',
  component: FooterLink,
});

export default meta;

export const Default = meta.story({
  args: {
    href: '/',
    children: 'Content',
  },
});
