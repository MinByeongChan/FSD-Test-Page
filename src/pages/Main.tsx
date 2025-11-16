import { Box } from '@mui/material';
import { useTabs } from '../features/main/model/useTabs';
import { Content } from '../features/main/ui/Content';
import { Tab } from '../features/main/ui/Tab';
import { Header } from '../widgets/header/ui/Header';

export const Main = () => {
  const { value, handleChange } = useTabs();
  return (
    <Box sx={{ display: 'grid', gridTemplateRows: '60px auto 1fr', height: '100vh' }}>
      <Header />
      <Tab value={value} onChange={handleChange} />
      {value === 0 && <Content />}
    </Box>
  );
};
