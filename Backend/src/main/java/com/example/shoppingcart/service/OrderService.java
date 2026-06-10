package com.example.shoppingcart.service;

import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.OrderItem;
import com.example.shoppingcart.model.User;
import com.example.shoppingcart.repository.OrderRepository;
import com.example.shoppingcart.exception.ResourceNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Transactional
    public Order saveOrder(Order order) {
        if (order.getOrderDate() == null) {
            order.setOrderDate(new Date());
        }
        if (order.getStatus() == null) {
            order.setStatus("CONFIRMED");
        }
        return orderRepository.save(order);
    }

    public Page<Order> getOrders(Pageable pageable) {
        return orderRepository.findAll(pageable);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
    }

    public Order cancelOrder(Long id) {
        Order order = getOrderById(id);
        order.setStatus("CANCELLED");
        return orderRepository.save(order);
    }

    @Transactional(readOnly = true)
    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    @Transactional(readOnly = true)
    public Page<Order> getOrdersByUser(Long userId, Pageable pageable) {
        return orderRepository.findByUserId(userId, pageable);
    }

    @Transactional(readOnly = true)
    public long countByUser(Long userId) {
        return orderRepository.countByUserId(userId);
    }

    @Transactional(readOnly = true)
    public List<Order> getOrdersBySeller(Long sellerId) {
        List<Order> allOrders = orderRepository.findAll();
        return allOrders.stream()
                .filter(order -> order.getItems() != null &&
                        order.getItems().stream()
                                .anyMatch(item -> item.getProduct() != null &&
                                        item.getProduct().getSeller() != null &&
                                        item.getProduct().getSeller().getId().equals(sellerId)))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public double getTotalRevenueBySeller(Long sellerId) {
        List<Order> sellerOrders = getOrdersBySeller(sellerId);
        return sellerOrders.stream()
                .filter(o -> "CONFIRMED".equals(o.getStatus()) || "DELIVERED".equals(o.getStatus()))
                .flatMap(o -> o.getItems().stream())
                .filter(item -> item.getProduct() != null &&
                        item.getProduct().getSeller() != null &&
                        item.getProduct().getSeller().getId().equals(sellerId))
                .mapToDouble(item -> item.getPrice().doubleValue() * item.getQuantity())
                .sum();
    }

    @Transactional(readOnly = true)
    public double getTotalRevenue() {
        return orderRepository.findAll().stream()
                .filter(o -> "CONFIRMED".equals(o.getStatus()) || "DELIVERED".equals(o.getStatus()))
                .mapToDouble(Order::getTotal)
                .sum();
    }

    @Transactional(readOnly = true)
    public double getTotalSpentByUser(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .filter(o -> "CONFIRMED".equals(o.getStatus()) || "DELIVERED".equals(o.getStatus()))
                .mapToDouble(Order::getTotal)
                .sum();
    }
}
