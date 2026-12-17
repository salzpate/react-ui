import { preview } from '../.storybook/preview';
import DisplayMore from '../src/components/DisplayMore/DisplayMore';

const meta = preview.meta({
  title: 'Components/Commons/DisplayMore',
  component: DisplayMore,
});

export default meta;

export const Default = meta.story({
  args: {
    id: 'id1',
    children: 'Content',
  },
});

export const WithClassName = meta.story({
  args: {
    id: 'id3',
    children: 'Content',
    className: 'bg-gray-200',
  },
});
