
import  { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react';
import { InputField } from './InputField';
import type { InputFieldProps } from './InputField.props';

export default {
  title: 'Components/InputField',
  component: InputField,
  argTypes: {
    variant: { control: { type: 'radio' }, options: ['filled', 'outlined', 'ghost'] },
    size: { control: { type: 'radio' }, options: ['sm', 'md', 'lg'] },
  },
} as Meta<typeof InputField>;

const Template: StoryFn<InputFieldProps> = (args) => {
  const [value, setValue] = useState(args.value ?? '');
  return <InputField {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
};

export const Default = Template.bind({});
Default.args = {
  label: 'Username',
  placeholder: 'Enter username',
  helperText: 'This is helper text',
  variant: 'outlined',
  size: 'md',
  showClearButton: true,
};

export const Password = Template.bind({});
Password.args = {
  label: 'Password',
  placeholder: 'Enter password',
  type: 'password',
  showPasswordToggle: true,
  variant: 'outlined',
  size: 'md',
};

export const Error = Template.bind({});
Error.args = {
  label: 'Email',
  placeholder: 'you@domain.com',
  invalid: true,
  errorMessage: 'Invalid email address',
  variant: 'outlined',
};

export const Loading = Template.bind({});
Loading.args = {
  label: 'Loading field',
  placeholder: 'Please wait...',
  loading: true,
  variant: 'filled',
};
