import { preview } from '../.storybook/preview';
import HeadlineTextElement from '../src/components/HeadlineTextElement/HeadlineTextElement';
import imageFile from '../public/test.jpg';

const meta = preview.meta({
  title: 'Components/Commons/HeadlineTextElement',
  component: HeadlineTextElement,
});

export default meta;

export const Default = meta.story({
  args: {
    headline: 'Headline',
    children: 'Content',
  },
});

export const WithImageSource = meta.story({
  args: {
    headline: 'Headline',
    children: 'Content',
    imgSrc: imageFile,
  },
});
