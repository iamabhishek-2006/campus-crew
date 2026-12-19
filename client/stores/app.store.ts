import { create } from "zustand";
import { IUser } from "../app/types";

interface IAppStore {
  user: IUser | null;
  setUser: (data: IUser) => void;

  sidebar: boolean;
  setSidebar: (open: boolean) => void;

  openDailog:boolean,
  setOpenDailog:(dailog:boolean)=>void;
}

export const useAppStore = create<IAppStore>((set) => ({
  user: null,
  setUser: (data: IUser) => set({ user: data }),

  sidebar: false,
  setSidebar: (s: boolean) => set({ sidebar: s }),

  openDailog:false,
  setOpenDailog:(d:boolean)=>set({openDailog:d})
}));
