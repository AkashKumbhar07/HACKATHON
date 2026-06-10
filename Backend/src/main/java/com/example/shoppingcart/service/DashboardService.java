package com.example.shoppingcart.service;

import com.example.shoppingcart.dto.AdminDashboardDto;
import com.example.shoppingcart.dto.BuyerDashboardDto;
import com.example.shoppingcart.dto.SellerDashboardDto;
import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Product;
import com.example.shoppingcart.model.Role;
import com.example.shoppingcart.model.User;
import com.example.shoppingcart.repository.ProductRepository;
import com.example.shoppingcart.repository.UserRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final OrderService orderService;
    private final ProductService productService;
    private final UserService userService;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public DashboardService(OrderService orderService, ProductService productService,
            UserService userService, UserRepository userRepository,
            ProductRepository productRepository) {
        this.orderService = orderService;
        this.productService = productService;
        this.userService = userService;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    public BuyerDashboardDto getBuyerDashboard(Long userId) {
        BuyerDashboardDto dto = new BuyerDashboardDto();
        List<Order> userOrders = orderService.getOrdersByUser(userId);
        dto.setOrderCount(userOrders.size());
        dto.setTotalSpent(orderService.getTotalSpentByUser(userId));
        dto.setRecentOrders(userOrders.stream()
                .sorted((a, b) -> b.getOrderDate().compareTo(a.getOrderDate()))
                .limit(5)
                .collect(Collectors.toList()));
        dto.setRecommendedProducts(getRecommendedProducts(userId));
        dto.setWishlistCount(0);
        return dto;
    }

    public SellerDashboardDto getSellerDashboard(Long sellerId) {
        SellerDashboardDto dto = new SellerDashboardDto();
        dto.setProductCount(productService.countBySeller(sellerId));
        List<Order> sellerOrders = orderService.getOrdersBySeller(sellerId);
        dto.setOrderCount(sellerOrders.size());
        dto.setTotalRevenue(orderService.getTotalRevenueBySeller(sellerId));
        dto.setRecentProducts(productService.getAllProductsBySeller(sellerId).stream()
                .sorted((a, b) -> b.getId().compareTo(a.getId()))
                .limit(10)
                .collect(Collectors.toList()));
        dto.setRecentOrders(sellerOrders.stream()
                .sorted((a, b) -> b.getOrderDate().compareTo(a.getOrderDate()))
                .limit(10)
                .collect(Collectors.toList()));
        return dto;
    }

    public AdminDashboardDto getAdminDashboard() {
        AdminDashboardDto dto = new AdminDashboardDto();
        List<User> allUsers = userService.getAllUsers();
        dto.setTotalUsers(allUsers.size());
        dto.setTotalBuyers(allUsers.stream().filter(u -> u.getRole() == Role.BUYER).count());
        dto.setTotalSellers(allUsers.stream().filter(u -> u.getRole() == Role.SELLER).count());
        dto.setTotalProducts(productRepository.count());
        dto.setTotalOrders(orderService.getOrders(PageRequest.of(0, 1)).getTotalElements());
        dto.setTotalRevenue(orderService.getTotalRevenue());
        return dto;
    }

    private List<Product> getRecommendedProducts(Long userId) {
        List<Order> userOrders = orderService.getOrdersByUser(userId);
        if (userOrders.isEmpty()) {
            return productRepository.findAll(PageRequest.of(0, 8)).getContent();
        }
        List<Long> categoryIds = userOrders.stream()
                .filter(o -> o.getItems() != null)
                .flatMap(o -> o.getItems().stream())
                .filter(item -> item.getProduct() != null && item.getProduct().getCategory() != null)
                .map(item -> item.getProduct().getCategory().getId())
                .distinct()
                .collect(Collectors.toList());
        if (categoryIds.isEmpty()) {
            return productRepository.findAll(PageRequest.of(0, 8)).getContent();
        }
        Long topCategory = categoryIds.get(0);
        return productRepository.findByCategoryId(topCategory, PageRequest.of(0, 8)).getContent();
    }
}
