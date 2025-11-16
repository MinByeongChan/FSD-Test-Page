import { Box, Tabs as MuiTabs, Tab as MuiTab } from '@mui/material';

interface TabProps {
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
}

export const Tab = ({ value, onChange: handleChange }: TabProps) => {
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <MuiTabs value={value} onChange={handleChange} aria-label="basic tabs example">
        <MuiTab label="ONE" />
        <MuiTab label="TWO" />
        <MuiTab label="THREE" />
      </MuiTabs>
    </Box>
  );
};
