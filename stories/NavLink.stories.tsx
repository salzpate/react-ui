import { preview } from '../.storybook/preview';
import NavLink from '../src/components/Header/NavLink/NavLink';

const meta = preview.meta({
  title: 'Components/Header/NavLink',
  component: NavLink,
});

export default meta;

export const Default = meta.story({
  args: {
    href: '/',
    children: 'Content',
  },
});
