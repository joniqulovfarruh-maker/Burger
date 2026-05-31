// Menu service.
// Encapsulates menu data access logic and keeps controllers thin.

const menuItems = [
  {
    id: 'cheeseburger-max',
    name: 'Cheeseburger Max',
    price: 35000,
    description: 'Two-layer cheese burger with signature sauce.'
  },
  {
    id: 'spicy-dragon',
    name: 'Spicy Dragon',
    price: 38000,
    description: 'Hot chili, jalapeño, and a smoky finish.'
  },
  {
    id: 'royal-king',
    name: 'Royal King',
    price: 55000,
    description: 'Premium beef with egg and crispy chicken.'
  }
];

const getMenuItems = () => menuItems;

module.exports = {
  getMenuItems
};
