package com.example.shoppingcart.service;

import com.example.shoppingcart.model.CartItem;
import java.util.List;

public interface CartItemService {

    List<CartItem> getAllCartItems();

    CartItem getCartItemById(Long id);

    CartItem saveCartItem(CartItem cartItem);

    CartItem updateCartItem(Long id, CartItem cartItem);

    void deleteCartItem(Long id);
}
