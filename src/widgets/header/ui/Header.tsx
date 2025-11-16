import { Box, Stack, Typography } from '@mui/material';

export const Header = () => {
  return (
    <Box component="header" sx={{ padding: 2, borderBottom: '1px solid #e0e0e0' }}>
      <Stack flexDirection="row" alignItems="center" gap={2}>
        <img src="/vite.svg" alt="logo" />
        <Typography variant="h6" fontWeight={700}>
          Admin Test
        </Typography>
      </Stack>
    </Box>
  );
};
