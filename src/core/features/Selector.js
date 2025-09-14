


import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = state => state.cart?.cart ?? [];

export const selectTotalPrice = createSelector(
  [selectCartItems],
  items => items.reduce((total, item) => total + (item.Price ?? 0) * (item.quantity ?? 1), 0)
);
