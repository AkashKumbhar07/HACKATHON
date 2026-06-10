package com.example.shoppingcart.dto;

import com.example.shoppingcart.model.Order;
import com.example.shoppingcart.model.Product;

import java.util.List;

public class BuyerDashboardDto {

    private long orderCount;
    private double totalSpent;
    private List<Order> recentOrders;
    private List<Product> recommendedProducts;
    private int wishlistCount;

    public BuyerDashboardDto() {
    }

    public long getOrderCount() {
        return orderCount;
    }

    public void setOrderCount(long orderCount) {
        this.orderCount = orderCount;
    }

    public double getTotalSpent() {
        return totalSpent;
    }

    public void setTotalSpent(double totalSpent) {
        this.totalSpent = totalSpent;
    }

    public List<Order> getRecentOrders() {
        return recentOrders;
    }

    public void setRecentOrders(List<Order> recentOrders) {
        this.recentOrders = recentOrders;
    }

    public List<Product> getRecommendedProducts() {
        return recommendedProducts;
    }

    public void setRecommendedProducts(List<Product> recommendedProducts) {
        this.recommendedProducts = recommendedProducts;
    }

    public int getWishlistCount() {
        return wishlistCount;
    }

    public void setWishlistCount(int wishlistCount) {
        this.wishlistCount = wishlistCount;
    }
}
