import type { CommonCode } from '../lib/type';

export const defaultValues: CommonCode = {
  id: '',
  isNumber: false,
  name: '',
  isRequired: false,
  state: 'active',
  updatedAt: new Date(),
  createdAt: new Date(),
};
