package com.example.shoppingcart.controller;

import com.example.shoppingcart.dto.CartItemDto;
import com.example.shoppingcart.model.CartItem;
import com.example.shoppingcart.service.CartItemService;
import com.example.shoppingcart.util.AuthenticationHelper;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart-items")
@CrossOrigin(origins = "*")
public class CartItemController {

    @Autowired
    private CartItemService cartItemService;

    @GetMapping
    public ResponseEntity<List<CartItem>> getCurrentUserCartItems() {
        Long userId = AuthenticationHelper.getCurrentUserId();
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        List<CartItem> cartItems = cartItemService.getCartItemsByUserId(userId);
        return ResponseEntity.ok(cartItems);
    }

    @PostMapping
    public ResponseEntity<CartItem> addItemToCart(@Valid @RequestBody CartItemDto cartItemDto) {
        Long userId = AuthenticationHelper.getCurrentUserId();
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        CartItem cartItem = cartItemService.addItemToCart(userId, cartItemDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
    }

    @PutMapping("/{itemId}")
    public ResponseEntity<CartItem> updateCartItem(@PathVariable Long itemId,
            @Valid @RequestBody CartItemDto cartItemDto) {
        Long userId = AuthenticationHelper.getCurrentUserId();
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Verify the cart item belongs to the current user
        CartItem existingItem = cartItemService.getCartItemById(itemId);
        if (!existingItem.getCart().getUser().getId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        CartItem updatedItem = cartItemService.updateCartItem(itemId, cartItemDto);
        return ResponseEntity.ok(updatedItem);
    }

    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> removeItemFromCart(@PathVariable Long itemId) {
        Long userId = AuthenticationHelper.getCurrentUserId();
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        // Verify the cart item belongs to the current user
        CartItem existingItem = cartItemService.getCartItemById(itemId);
        if (!existingItem.getCart().getUser().getId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        cartItemService.removeItemFromCart(itemId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{itemId}")
    public ResponseEntity<CartItem> getCartItem(@PathVariable Long itemId) {
        Long userId = AuthenticationHelper.getCurrentUserId();
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        CartItem cartItem = cartItemService.getCartItemById(itemId);

        // Verify the cart item belongs to the current user
        if (!cartItem.getCart().getUser().getId().equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(cartItem);
    }
}