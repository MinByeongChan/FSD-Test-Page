import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { CommonCode } from '../lib/type';

type State = {
  commonCodeList: CommonCode[];
  commonCode: CommonCode | null;
};

type Actions = {
  addCommonCodeItem: (commonCode: CommonCode) => void;
  deleteCommonCodeItem: (id: string) => void;
  setCommonCode: (commonCode: CommonCode) => void;
  resetCommonCode: (commonCode: CommonCode) => void;
};

export const useCommonCodeStore = create<State & Actions>()(
  immer((set) => ({
    commonCodeList: [],
    commonCode: null,
    addCommonCodeItem: (commonCode: CommonCode) => {
      set((state) => {
        state.commonCodeList.push(commonCode);
      });
    },
    deleteCommonCodeItem: (id: string) => {
      set((state) => {
        state.commonCodeList = state.commonCodeList.filter((data: CommonCode) => data.id !== id);
      });
    },
    setCommonCode: (commonCode: CommonCode) => {
      set((state) => {
        state.commonCode = commonCode;
      });
    },
    resetCommonCode: () => {
      set((state) => {
        state.commonCode = null;
      });
    },
  })),
);
