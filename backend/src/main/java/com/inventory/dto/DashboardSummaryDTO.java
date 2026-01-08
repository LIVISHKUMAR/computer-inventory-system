package com.inventory.dto;

import lombok.*;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardSummaryDTO {
    private long totalDevices;
    private long assignedDevices;
    private long inStockDevices;
    private long faultyDevices;
    private long disposedDevices;
    private Map<String, Long> devicesByCategory;
    private Map<String, Long> devicesByStatus;
    private long totalCategories;
    private long totalSuppliers;
    private long totalUsers;
}
