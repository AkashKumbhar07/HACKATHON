package com.example.shoppingcart.controller;

import com.example.shoppingcart.model.Category;
import com.example.shoppingcart.model.Product;
import com.example.shoppingcart.service.ProductService;
import com.example.shoppingcart.util.AuthenticationHelper;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public Page<Product> getProducts(Pageable pageable) {
        return productService.getAllProducts(pageable);
    }

    @GetMapping("/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @GetMapping("/search")
    public Page<Product> searchProducts(@RequestParam String q, Pageable pageable) {
        return productService.searchProducts(q, pageable);
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return productService.getAllCategories();
    }

    @GetMapping("/by-category/{categoryId}")
    public Page<Product> getProductsByCategory(@PathVariable Long categoryId, Pageable pageable) {
        return productService.getProductsByCategory(categoryId, pageable);
    }

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        product.setSeller(AuthenticationHelper.getCurrentUser());
        return productService.addProduct(product);
    }

    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        Product existing = productService.getProductById(id);
        Long currentUserId = AuthenticationHelper.getCurrentUserId();
        if (!existing.getSeller().getId().equals(currentUserId)) {
            throw new RuntimeException("You can only edit your own products");
        }
        return productService.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        Product existing = productService.getProductById(id);
        Long currentUserId = AuthenticationHelper.getCurrentUserId();
        if (!existing.getSeller().getId().equals(currentUserId)) {
            throw new RuntimeException("You can only delete your own products");
        }
        productService.deleteProduct(id);
    }
}
