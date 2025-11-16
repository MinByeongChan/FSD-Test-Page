import { Box, Dialog, DialogContent, DialogTitle, styled } from '@mui/material';
import { useState } from 'react';
import { CommonCodeDialogForm } from './CommonCodeDialogForm';
import type { CommonCode, StepState } from '../lib/type';

interface CommonCodeDialogProps {
  id: string;
  onClose: () => void;
}

const CardBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  border: '1px solid #e0e0e0',
  padding: 2,
  borderRadius: 1,
  width: '100px',
  height: '100px',
});

const defaultValues: Omit<CommonCode, 'id'> = {
  isNumber: false,
  name: '',
  isRequired: false,
  state: 'active',
  updatedAt: new Date(),
  createdAt: new Date(),
};

export const CommonCodeDialog = ({ id, onClose: handleClose }: CommonCodeDialogProps) => {
  const [stepState, setStepState] = useState<StepState | null>(null);

  const handleClickBox = (type: 'string' | 'number') => {
    setStepState({
      type,
      step: 1,
    });
  };

  return (
    <Dialog onClose={handleClose} open fullWidth maxWidth="sm">
      <DialogTitle>Common Code</DialogTitle>

      <DialogContent>
        {stepState === null && (
          <Box display="flex" alignItems="center" justifyContent="center" gap={2} p={2}>
            <CardBox onClick={() => handleClickBox('string')}>String</CardBox>
            <CardBox onClick={() => handleClickBox('number')}>Number</CardBox>
          </Box>
        )}

        {stepState?.step === 1 && (
          <CommonCodeDialogForm
            stepState={stepState}
            defaultValues={{ id, ...defaultValues }}
            onClose={handleClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
