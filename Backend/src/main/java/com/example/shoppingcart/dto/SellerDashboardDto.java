package com.example.shoppingcart.dto;

import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Product;

import java.util.List;

public class SellerDashboardDto {

    private long productCount;
    private long orderCount;
    private double totalRevenue;
    private List<Product> recentProducts;
    private List<Order> recentOrders;

    public SellerDashboardDto() {
    }

    public long getProductCount() {
        return productCount;
    }

    public void setProductCount(long productCount) {
        this.productCount = productCount;
    }

    public long getOrderCount() {
        return orderCount;
    }

    public void setOrderCount(long orderCount) {
        this.orderCount = orderCount;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public List<Product> getRecentProducts() {
        return recentProducts;
    }

    public void setRecentProducts(List<Product> recentProducts) {
        this.recentProducts = recentProducts;
    }

    public List<Order> getRecentOrders() {
        return recentOrders;
    }

    public void setRecentOrders(List<Order> recentOrders) {
        this.recentOrders = recentOrders;
    }
}
