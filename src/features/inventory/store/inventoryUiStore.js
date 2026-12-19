import { create } from 'zustand'

export const useInventoryUiStore = create((set) => ({
  activeTab: 'overview', selectedItem: null, modal: null, detailsOpen: false,
  setActiveTab: (activeTab) => set({ activeTab }),
  openModal: (modal, selectedItem = null) => set({ modal, selectedItem }),
  closeModal: () => set({ modal: null }),
  openDetails: (selectedItem) => set({ selectedItem, detailsOpen: true }),
  closeDetails: () => set({ detailsOpen: false }),
}))
