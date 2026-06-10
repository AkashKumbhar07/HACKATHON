package com.example.shoppingcart.controller;

import com.example.shoppingcart.dto.SellerDashboardDto;
import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Product;
import com.example.shoppingcart.service.DashboardService;
import com.example.shoppingcart.service.OrderService;
import com.example.shoppingcart.service.ProductService;
import com.example.shoppingcart.service.UserService;
import com.example.shoppingcart.util.AuthenticationHelper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seller")
public class SellerController {

    private final DashboardService dashboardService;
    private final ProductService productService;
    private final OrderService orderService;
    private final UserService userService;

    public SellerController(DashboardService dashboardService, ProductService productService,
            OrderService orderService, UserService userService) {
        this.dashboardService = dashboardService;
        this.productService = productService;
        this.orderService = orderService;
        this.userService = userService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<SellerDashboardDto> getDashboard() {
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        return ResponseEntity.ok(dashboardService.getSellerDashboard(sellerId));
    }

    @GetMapping("/products")
    public Page<Product> getProducts(Pageable pageable) {
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        return productService.getProductsBySeller(sellerId, pageable);
    }

    @GetMapping("/orders")
    public List<Order> getOrders() {
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        return orderService.getOrdersBySeller(sellerId);
    }

    @PutMapping("/products/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        Product existing = productService.getProductById(id);
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        if (!existing.getSeller().getId().equals(sellerId)) {
            throw new RuntimeException("You can only edit your own products");
        }
        return productService.updateProduct(id, product);
    }

    @DeleteMapping("/products/{id}")
    public void deleteProduct(@PathVariable Long id) {
        Product existing = productService.getProductById(id);
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        if (!existing.getSeller().getId().equals(sellerId)) {
            throw new RuntimeException("You can only delete your own products");
        }
        productService.deleteProduct(id);
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        Long sellerId = AuthenticationHelper.getCurrentUserId();
        return ResponseEntity.ok(userService.findById(sellerId));
    }
}
