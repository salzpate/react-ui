import { preview } from '../.storybook/preview';
import imageFile from '../public/test.jpg';
import MoreLink from '../src/components/MoreLink/MoreLink';

const meta = preview.meta({
  title: 'Components/Commons/MoreLink',
  component: MoreLink,
});

export default meta;

export const Default = meta.story({
  args: {
    href: '/',
    headline: 'Headline 1',
  },
});

export const WithImageSource = meta.story({
  args: {
    href: '/',
    headline: 'Headline 1',
    imgSrc: imageFile,
  },
});
