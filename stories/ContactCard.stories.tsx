import { preview } from '../.storybook/preview';
import ContactCard from '../src/components/Contact/ContactCard/ContactCard';
import imageFile from '../public/test.jpg';

const meta = preview.meta({
  title: 'Components/Contact/ContactCard',
  component: ContactCard,
});

export default meta;

export const Default = meta.story({
  args: {
    name: 'Contact Name',
    imageSrc: imageFile,
  },
});

export const Full = meta.story({
  args: {
    className: '',
    email: 'info@test.com',
    emailHref: 'mailto:info@test.com',
    phone: '0000/00000',
    fax: '0000/00000',
    id: 'contactId',
    name: 'Contact Name',
    street: 'Street',
    town: 'Town',
    position: 'Position',
    imageSrc: imageFile,
  },
});
