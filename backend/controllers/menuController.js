// Menu controller.
// Handles menu retrieval from the service layer.

const menuService = require('../services/menuService');

const getMenuItems = (req, res, next) => {
  try {
    const items = menuService.getMenuItems();
    res.status(200).json({
      success: true,
      data: items,
      count: items.length
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenuItems
};
