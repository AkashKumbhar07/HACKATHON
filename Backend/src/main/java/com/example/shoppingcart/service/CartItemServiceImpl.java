package com.example.shoppingcart.service;

import com.example.shoppingcart.dto.CartItemDto;
import com.example.shoppingcart.model.Cart;
import com.example.shoppingcart.model.CartItem;
import com.example.shoppingcart.model.Product;
import com.example.shoppingcart.repository.CartItemRepository;
import com.example.shoppingcart.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CartItemServiceImpl implements CartItemService {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private CartService cartService;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public List<CartItem> getCartItemsByUserId(Long userId) {
        Cart cart = cartService.getOrCreateCartForUser(userId);
        return cart.getCartItems();
    }

    @Override
    public CartItem addItemToCart(Long userId, CartItemDto cartItemDto) {
        Cart cart = cartService.getOrCreateCartForUser(userId);
        Product product = productRepository.findById(cartItemDto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + cartItemDto.getProductId()));

        // Check if item already exists in cart
        Optional<CartItem> existingItem = cart.getCartItems().stream()
                .filter(item -> item.getProduct().getId().equals(cartItemDto.getProductId()))
                .findFirst();

        int totalRequested = existingItem.map(item -> item.getQuantity() + cartItemDto.getQuantity())
                .orElse(cartItemDto.getQuantity());

        if (product.getStockQuantity() != null && totalRequested > product.getStockQuantity()) {
            throw new RuntimeException("Insufficient stock. Available: " + product.getStockQuantity());
        }

        if (existingItem.isPresent()) {
            // Update quantity if item exists
            CartItem item = existingItem.get();
            item.setQuantity(totalRequested);
            return cartItemRepository.save(item);
        } else {
            // Create new cart item
            CartItem cartItem = new CartItem();
            cartItem.setCart(cart);
            cartItem.setProduct(product);
            cartItem.setQuantity(cartItemDto.getQuantity());
            return cartItemRepository.save(cartItem);
        }
    }

    @Override
    public CartItem updateCartItem(Long itemId, CartItemDto cartItemDto) {
        CartItem cartItem = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found with id: " + itemId));

        if (cartItem.getProduct().getStockQuantity() != null &&
                cartItemDto.getQuantity() > cartItem.getProduct().getStockQuantity()) {
            throw new RuntimeException("Insufficient stock. Available: " + cartItem.getProduct().getStockQuantity());
        }

        cartItem.setQuantity(cartItemDto.getQuantity());
        return cartItemRepository.save(cartItem);
    }

    @Override
    public void removeItemFromCart(Long itemId) {
        CartItem cartItem = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found with id: " + itemId));
        cartItemRepository.delete(cartItem);
    }

    @Override
    public CartItem getCartItemById(Long itemId) {
        return cartItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found with id: " + itemId));
    }

    @Override
    public List<CartItem> getAllCartItems() {
        return cartItemRepository.findAll();
    }
}