import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  BagPropLine,
  BranchId,
  CustomBoardSpec,
  ServicePreference,
} from '../types/domain';

interface PartyBagState {
  props: BagPropLine[];
  customBoards: CustomBoardSpec[];
  branchId: BranchId;
  servicePreference: ServicePreference;
  eventDate: string;
  eventType: string;
  isDrawerOpen: boolean;
  toastMessage: string | null;

  addProp: (propId: string, quantity?: number, note?: string) => void;
  addLookProps: (propIds: readonly string[]) => void;
  updatePropQuantity: (propId: string, quantity: number) => void;
  updatePropNote: (propId: string, note: string) => void;
  removeProp: (propId: string) => void;

  addCustomBoard: (spec: Omit<CustomBoardSpec, 'id'>) => void;
  removeCustomBoard: (id: string) => void;

  setBranchId: (branchId: BranchId) => void;
  setServicePreference: (pref: ServicePreference) => void;
  setEventDate: (date: string) => void;
  setEventType: (eventType: string) => void;

  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  clearToast: () => void;
  clearBag: () => void;
}

export const usePartyBagStore = create<PartyBagState>()(
  persist(
    (set) => ({
      props: [],
      customBoards: [],
      branchId: 'kannur',
      servicePreference: 'pickup',
      eventDate: '',
      eventType: '1st Birthday',
      isDrawerOpen: false,
      toastMessage: null,

      addProp: (propId, quantity = 1, note) =>
        set((state) => {
          const existing = state.props.find((item) => item.propId === propId);
          if (existing) {
            return {
              props: state.props.map((item) =>
                item.propId === propId
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                      note: note !== undefined ? note : item.note,
                    }
                  : item
              ),
              toastMessage: 'Updated prop quantity in Party Bag',
            };
          }
          return {
            props: [...state.props, { propId, quantity, note }],
            toastMessage: 'Added prop to your Party Bag',
          };
        }),

      addLookProps: (propIds) =>
        set((state) => {
          const next = [...state.props];
          let addedCount = 0;
          for (const id of propIds) {
            if (!next.some((item) => item.propId === id)) {
              next.push({ propId: id, quantity: 1 });
              addedCount += 1;
            }
          }
          return {
            props: next,
            toastMessage:
              addedCount > 0
                ? `Added ${addedCount} curated look prop${addedCount === 1 ? '' : 's'} to Party Bag`
                : 'All props from this curated look are already in your Party Bag',
          };
        }),

      updatePropQuantity: (propId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              props: state.props.filter((item) => item.propId !== propId),
            };
          }
          return {
            props: state.props.map((item) =>
              item.propId === propId ? { ...item, quantity } : item
            ),
          };
        }),

      updatePropNote: (propId, note) =>
        set((state) => ({
          props: state.props.map((item) =>
            item.propId === propId ? { ...item, note } : item
          ),
        })),

      removeProp: (propId) =>
        set((state) => ({
          props: state.props.filter((item) => item.propId !== propId),
        })),

      addCustomBoard: (spec) =>
        set((state) => ({
          customBoards: [
            ...state.customBoards,
            {
              ...spec,
              id: `board-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            },
          ],
          toastMessage: `Added custom ${spec.shape} Name Revealing Board to Party Bag`,
        })),

      removeCustomBoard: (id) =>
        set((state) => ({
          customBoards: state.customBoards.filter((board) => board.id !== id),
        })),

      setBranchId: (branchId) => set({ branchId }),
      setServicePreference: (servicePreference) => set({ servicePreference }),
      setEventDate: (eventDate) => set({ eventDate }),
      setEventType: (eventType) => set({ eventType }),

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
      clearToast: () => set({ toastMessage: null }),
      clearBag: () => set({ props: [], customBoards: [] }),
    }),
    {
      name: 'maple-party-bag-v1',
      version: 1,
      partialize: (state) => ({
        props: state.props,
        customBoards: state.customBoards,
        branchId: state.branchId,
        servicePreference: state.servicePreference,
        eventDate: state.eventDate,
        eventType: state.eventType,
      }),
    }
  )
);

export function useTotalBagCount(): number {
  return usePartyBagStore(
    (state) =>
      state.props.reduce((sum, item) => sum + item.quantity, 0) +
      state.customBoards.length
  );
}

export function usePropQuantity(propId: string): number {
  return usePartyBagStore(
    (state) => state.props.find((item) => item.propId === propId)?.quantity ?? 0
  );
}

export function useBagDrawerOpen(): boolean {
  return usePartyBagStore((state) => state.isDrawerOpen);
}
