import { preview } from '../.storybook/preview';
import Footer from '../src/components/Footer/Footer/Footer';

const meta = preview.meta({
  title: 'Components/Footer/Footer',
  component: Footer,
});

export default meta;

export const Default = meta.story({
  args: {
    text: '(c) Ronny Krammer',
    menuItems: [
      {
        id: 'ausschreibung',
        children: 'Ausschreibung',
        href: '/',
        activeMenuName: 'ausschreibung',
      },
      {
        id: 'strecken',
        children: 'Strecken',
        href: '/',
        activeMenuName: 'strecken',
      },
      {
        id: 'kontakt',
        children: 'Kontakt',
        href: '/',
        activeMenuName: 'kontakt',
      },
    ],
  },
});
