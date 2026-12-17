import { preview } from '../.storybook/preview';
import PageSection from '../src/components/PageSection/PageSection';

const meta = preview.meta({
  title: 'Components/Commons/PageSection',
  component: PageSection,
  argTypes: {
    id: {
      control: { type: 'text' },
    },
    className: {
      control: { type: 'text' },
    },
    subSection: {
      control: { type: 'boolean' },
    },
  },
});

export default meta;

export const Default = meta.story({
  args: {
    id: 'id1',
    headline: 'Headline 1',
  },
});

export const WithSubSection = meta.story({
  args: {
    id: 'id2',
    headline: 'Headline 2',
    subSection: true,
  },
});

export const WithClassName = meta.story({
  args: {
    id: 'id3',
    headline: 'Headline 3',
    className: 'bg-blue-500',
  },
});
