import { preview } from '../.storybook/preview';
import Banner from '../src/components/Banner/Banner';

const meta = preview.meta({
  title: 'Components/Commons/Banner',
  component: Banner,
});

export default meta;

export const WithInfo = meta.story({
  args: {
    type: 'info',
    children: 'Info Banner',
  },
});

export const WithSuccess = meta.story({
  args: {
    type: 'success',
    children: 'Success Banner',
  },
});

export const WithWarning = meta.story({
  args: {
    type: 'warning',
    children: 'Warning Banner',
  },
});

export const WithError = meta.story({
  args: {
    type: 'error',
    children: 'Error Banner',
  },
});
