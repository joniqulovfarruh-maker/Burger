// API service layer for frontend integrations.

export const fetchMenuItems = async () => {
  try {
    const response = await fetch('/api/menu');

    if (!response.ok) {
      throw new Error('Failed to load menu data');
    }

    const payload = await response.json();
    return payload.data || [];
  } catch (error) {
    console.error('[frontend] API error:', error.message);
    return [];
  }
};
