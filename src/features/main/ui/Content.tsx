import { Box, Button, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { CommonCodeDialog } from './CommonCodeDialog';
import { useCommonCodeStore } from '../model/useCommonCode';

const defaultIsOpen = {
  isOpen: false,
  id: '',
};

export const Content = () => {
  const [isOpen, setIsOpen] = useState({
    ...defaultIsOpen,
  });
  const commonCodeList = useCommonCodeStore((state) => state.commonCodeList);

  const handleOpen = (id: string) => {
    setIsOpen({
      isOpen: true,
      id,
    });
  };

  const handleClose = () => {
    setIsOpen({ ...defaultIsOpen });
  };

  const handleClickAdd = () => {
    handleOpen(commonCodeList.length.toString());
  };

  const handleClickEdit = (id: string) => {
    handleOpen(id);
  };

  return (
    <Box
      component="main"
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr minmax(0, 300px)',
        height: '100%',
      }}>
      <Box p={2} borderRight="1px solid #e0e0e0">
        <List>
          {commonCodeList.map((item) => (
            <ListItem key={item.id} sx={{ cursor: 'pointer', display: 'flex', gap: 1 }}>
              <Typography>{item.isNumber ? 'NUMBER' : 'TEXT'}</Typography>
              <ListItemText primary={item.name} />
              <ListItemText>{item.updatedAt.toLocaleDateString()}</ListItemText>
              <Button onClick={() => handleClickEdit(item.id)}>Edit</Button>
            </ListItem>
          ))}
        </List>
      </Box>

      <Stack p={2}>
        <Button variant="contained" color="primary" onClick={handleClickAdd}>
          Add
        </Button>
      </Stack>

      {isOpen.isOpen && <CommonCodeDialog id={isOpen.id} onClose={handleClose} />}
    </Box>
  );
};
