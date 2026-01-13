const Purchase = require("../models/Purchase");

/**
 * GET /api/purchases
 */
exports.getAllPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.findAll();
    res.status(200).json(purchases);
  } catch (error) {
    console.error("Get purchases failed:", error);
    res.status(500).json({ message: "Failed to fetch purchases" });
  }
};

/**
 * POST /api/purchases
 */
exports.createPurchase = async (req, res) => {
  try {
    const { item, quantity } = req.body;

    if (!item || !quantity) {
      return res.status(400).json({ message: "Item and quantity required" });
    }

    const purchase = await Purchase.create({
      item,
      quantity
    });

    res.status(201).json(purchase);
  } catch (error) {
    console.error("Create purchase failed:", error);
    res.status(500).json({ message: "Failed to create purchase" });
  }
};
