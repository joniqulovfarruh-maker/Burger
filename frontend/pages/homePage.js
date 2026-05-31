// Home page initialization.

import { fetchMenuItems } from '../services/api.js';

export const initHomePage = async () => {
  const menuItems = await fetchMenuItems();
  console.log('[frontend] Loaded menu items:', menuItems.length);
};
