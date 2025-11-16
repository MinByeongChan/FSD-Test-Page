export interface StepState {
  type: 'string' | 'number' | null;
  step: number;
}

export interface CommonCode {
  id: string;
  isNumber: boolean;
  name: string;
  isRequired: boolean;
  state: 'active' | 'inactive' | 'deprecated';
  updatedAt: Date;
  createdAt: Date;
}
