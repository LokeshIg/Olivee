


export const totalItem = (cart) => {
  return cart.reduce((sum, p) => sum + p.quantity, 0);
};

export const totalPrice = (cart) => {
  return cart.reduce((total, product) => total + product.quantity * product.price, 0);
};

const CartReducer = (state, action) => {
  switch (action.type) {
    case "Add": {
      const exist = state.find(p => p.id === action.Product.id);
      if (exist) {
        return state.map(p =>
          p.id === action.Product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...state, { ...action.Product, quantity: 1 }];
      }
    }

    case "Increase":
      return state.map(p =>
        p.id === action.id ? { ...p, quantity: p.quantity + 1 } : p
      );

    case "Decrease":
      return state.map(p =>
        p.id === action.id && p.quantity > 1
          ? { ...p, quantity: p.quantity - 1 }
          : p
      );

    case "Remove":
      return state.filter(p => p.id !== action.id);

    default:
      return state;
  }
};

export default CartReducer;
