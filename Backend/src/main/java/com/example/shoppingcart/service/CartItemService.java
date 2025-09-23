package com.example.shoppingcart.service;

import com.example.shoppingcart.dto.CartItemDto;
import com.example.shoppingcart.model.CartItem;

import java.util.List;

public interface CartItemService {

    List<CartItem> getCartItemsByUserId(Long userId);

    CartItem addItemToCart(Long userId, CartItemDto cartItemDto);

    CartItem updateCartItem(Long itemId, CartItemDto cartItemDto);

    void removeItemFromCart(Long itemId);

    CartItem getCartItemById(Long itemId);

    List<CartItem> getAllCartItems();
}