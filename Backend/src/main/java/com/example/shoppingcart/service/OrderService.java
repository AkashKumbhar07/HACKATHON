package com.example.shoppingcart.service;

import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Payment;
import com.example.shoppingcart.repository.OrderRepository;
import com.example.shoppingcart.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final PaymentRepository paymentRepository;

    @Autowired
    public OrderService(OrderRepository orderRepository, PaymentRepository paymentRepository) {
        this.orderRepository = orderRepository;
        this.paymentRepository = paymentRepository;
    }

    public Order saveOrder(Order order) {
        // Save the order first
        Order savedOrder = orderRepository.save(order);

        // Create a payment for this order
        Payment payment = new Payment();
        payment.setOrder(savedOrder); // Link payment to order
        payment.setAmount(savedOrder.getTotal());
        payment.setStatus("PENDING"); // Default status

        paymentRepository.save(payment);

        return savedOrder;
    }

    public List<Order> getOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }
}
