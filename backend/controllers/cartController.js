const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id }).populate('items.menuItemId');
    if (!cart) {
      cart = await Cart.create({ userId: req.user._id, items: [] });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Private
const addToCart = async (req, res) => {
  const { menuItemId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      cart = await Cart.create({ userId: req.user._id, items: [{ menuItemId, quantity }] });
    } else {
      const itemIndex = cart.items.findIndex(item => item.menuItemId.toString() === menuItemId);

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += Number(quantity);
      } else {
        cart.items.push({ menuItemId, quantity: Number(quantity) });
      }
      await cart.save();
    }

    const populatedCart = await Cart.findById(cart._id).populate('items.menuItemId');
    res.json(populatedCart);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/update
// @access  Private
const updateCart = async (req, res) => {
  const { menuItemId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      const itemIndex = cart.items.findIndex(item => item.menuItemId.toString() === menuItemId);

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity = Number(quantity);
        await cart.save();
        const populatedCart = await Cart.findById(cart._id).populate('items.menuItemId');
        res.json(populatedCart);
      } else {
        res.status(404).json({ message: 'Item not found in cart' });
      }
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove
// @access  Private
const removeFromCart = async (req, res) => {
  const { menuItemId } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      cart.items = cart.items.filter(item => item.menuItemId.toString() !== menuItemId);
      await cart.save();
      const populatedCart = await Cart.findById(cart._id).populate('items.menuItemId');
      res.json(populatedCart);
    } else {
      res.status(404).json({ message: 'Cart not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getCart, addToCart, updateCart, removeFromCart };
