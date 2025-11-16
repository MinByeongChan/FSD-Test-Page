import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface SnackbarState {
  isOpen: boolean;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
}

interface Payload {
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
}

type Actions = {
  open: (data: Payload) => void;
  close: () => void;
};

export const useSnackbar = create<SnackbarState & Actions>()(
  immer((set) => ({
    isOpen: false,
    message: '',
    severity: 'success',
    open: (payload) => {
      set({ isOpen: true, ...payload });
    },
    close: () => {
      set({ isOpen: false });
    },
  })),
);
