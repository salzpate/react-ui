import { preview } from '../.storybook/preview';
import DataList from '../src/components/DataList/DataList';

const meta = preview.meta({
  title: 'Components/Commons/DataList',
  component: DataList,
});

export default meta;

export const Default = meta.story({
  args: {
    headline: 'id1',
    children: 'Content',
  },
});
