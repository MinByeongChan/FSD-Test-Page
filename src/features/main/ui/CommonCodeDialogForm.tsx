import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';
import type { CommonCode, StepState } from '../lib/type';
import { formOptions, useForm } from '@tanstack/react-form';
import { useCommonCodeStore } from '../model/useCommonCode';
import { useSnackbar } from '../../../shared/snackbar/model/useSnackbar';

interface CommonCodeDialogFormProps {
  stepState: StepState;
  defaultValues: CommonCode;
  onClose: () => void;
}

export const CommonCodeDialogForm = ({
  stepState,
  defaultValues,
  onClose,
}: CommonCodeDialogFormProps) => {
  const isNumber = stepState.type === 'number';
  const openSnackbar = useSnackbar((state) => state.open);
  const commonCodeList = useCommonCodeStore((state) => state.commonCodeList);
  const addCommonCodeItem = useCommonCodeStore((state) => state.addCommonCodeItem);

  const formOpts = formOptions({
    defaultValues,
  });

  const form = useForm({
    ...formOpts,
    onSubmit: async ({ value }) => {
      if (commonCodeList.some((item) => item.name === value.name)) {
        openSnackbar({
          message: 'Common Code already exists',
          severity: 'error',
        });
        return;
      }

      addCommonCodeItem({
        ...value,
        id: String(`${value.id}-${value.name}-${new Date().getTime()}`),
        updatedAt: new Date(),
        createdAt: new Date(),
      });
      onClose();
    },
  });

  return (
    <Box>
      <Typography variant="body1">type : {isNumber ? 'Number' : 'String'}</Typography>

      <form.Field
        name="name"
        children={(field) => (
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body1">Code Name</Typography>
            <TextField
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          </Box>
        )}
      />

      <form.Field
        name="isRequired"
        children={(field) => (
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body1">isRequired</Typography>
            <Checkbox
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.checked)}
            />
          </Box>
        )}
      />

      <form.Field
        name="state"
        children={(field) => (
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body1">isRequired</Typography>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="active"
              name="state"
              value={field.state.value}
              onChange={(e) =>
                field.handleChange(e.target.value as 'active' | 'inactive' | 'deprecated')
              }
              sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap' }}>
              <FormControlLabel value="active" control={<Radio />} label="Active" />
              <FormControlLabel value="inactive" control={<Radio />} label="Inactive" />
              <FormControlLabel value="deprecated" control={<Radio />} label="Deprecated" />
            </RadioGroup>
          </Box>
        )}
      />

      <Button variant="contained" color="primary" onClick={form.handleSubmit}>
        Submit
      </Button>
    </Box>
  );
};
