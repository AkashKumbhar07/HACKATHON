package com.example.shoppingcart.controller;

import com.example.shoppingcart.dto.AdminDashboardDto;
import com.example.shoppingcart.dto.UserDto;
import com.example.shoppingcart.model.Category;
import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Product;
import com.example.shoppingcart.model.Role;
import com.example.shoppingcart.model.User;
import com.example.shoppingcart.service.DashboardService;
import com.example.shoppingcart.service.OrderService;
import com.example.shoppingcart.service.ProductService;
import com.example.shoppingcart.service.UserService;
import com.example.shoppingcart.repository.CategoryRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DashboardService dashboardService;
    private final UserService userService;
    private final ProductService productService;
    private final OrderService orderService;
    private final CategoryRepository categoryRepository;

    public AdminController(DashboardService dashboardService, UserService userService,
            ProductService productService, OrderService orderService,
            CategoryRepository categoryRepository) {
        this.dashboardService = dashboardService;
        this.userService = userService;
        this.productService = productService;
        this.orderService = orderService;
        this.categoryRepository = categoryRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardDto> getDashboard() {
        return ResponseEntity.ok(dashboardService.getAdminDashboard());
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<User> updateUserRole(@PathVariable Long id, @RequestBody RoleUpdateRequest request) {
        User user = userService.findById(id);
        user.setRole(Role.valueOf(request.getRole()));
        return ResponseEntity.ok(userService.findById(user.getId()));
    }

    @GetMapping("/products")
    public Page<Product> getProducts(Pageable pageable) {
        return productService.getAllProducts(pageable);
    }

    @PutMapping("/products/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        return productService.updateProduct(id, product);
    }

    @DeleteMapping("/products/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }

    @GetMapping("/orders")
    public Page<Order> getOrders(Pageable pageable) {
        return orderService.getOrders(pageable);
    }

    @PutMapping("/orders/{id}/status")
    public Order updateOrderStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest request) {
        Order order = orderService.getOrderById(id);
        order.setStatus(request.getStatus());
        return orderService.saveOrder(order);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getCategories() {
        return ResponseEntity.ok(categoryRepository.findAll());
    }

    @PostMapping("/categories")
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        return ResponseEntity.ok(categoryRepository.save(category));
    }

    @DeleteMapping("/categories/{id}")
    public void deleteCategory(@PathVariable Long id) {
        categoryRepository.deleteById(id);
    }

    static class RoleUpdateRequest {

        private String role;
        public String getRole() {
            return role;
        }
        public void setRole(String role) {
            this.role = role;
        }
    }

    static class StatusUpdateRequest {

        private String status;
        public String getStatus() {
            return status;
        }
        public void setStatus(String status) {
            this.status = status;
        }
    }
}
