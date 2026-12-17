import { preview } from '../.storybook/preview';
import SnackBar, { SnackBarTypes } from '../src/components/SnackBar/SnackBar';

const meta = preview.meta({
  title: 'Components/Commons/SnackBar',
  component: SnackBar,
  args: {
    closeSnackbar: () => {},
  },
  argTypes: {
    closeSnackbar: {
      action: 'Close SnackBar clicked',
    },
  },
});

export default meta;

export const AsInfo = meta.story({
  args: {
    text: 'Info Text',
    type: SnackBarTypes.info,
  },
});

export const AsError = meta.story({
  args: {
    text: 'Error Text',
    type: SnackBarTypes.error,
  },
});

export const AsLoading = meta.story({
  args: {
    text: 'Loading Text',
    type: SnackBarTypes.loading,
  },
});

export const AsSuccess = meta.story({
  args: {
    text: 'Success Text',
    type: SnackBarTypes.success,
  },
});

export const AsWarning = meta.story({
  args: {
    text: 'Warning Text',
    type: SnackBarTypes.warning,
  },
});
