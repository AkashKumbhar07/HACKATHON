package com.example.shoppingcart.controller;

import com.example.shoppingcart.dto.BuyerDashboardDto;
import com.example.shoppingcart.service.DashboardService;
import com.example.shoppingcart.util.AuthenticationHelper;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/buyer")
public class BuyerController {

    private final DashboardService dashboardService;

    public BuyerController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<BuyerDashboardDto> getDashboard() {
        Long userId = AuthenticationHelper.getCurrentUserId();
        return ResponseEntity.ok(dashboardService.getBuyerDashboard(userId));
    }
}
