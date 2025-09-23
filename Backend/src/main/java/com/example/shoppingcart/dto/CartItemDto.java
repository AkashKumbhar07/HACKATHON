package com.example.shoppingcart.dto;

import lombok.Data;

@Data
public class CartItemDto {

    private Long productId;
    private int quantity;
}
