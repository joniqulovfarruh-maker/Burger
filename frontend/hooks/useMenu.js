// Hook-style helper for menu state management.

export const useMenu = () => ({
  selectedItem: null,
  addToCart: () => console.log('[frontend] Item added to cart'),
  clearSelection: () => console.log('[frontend] Selection cleared')
});
