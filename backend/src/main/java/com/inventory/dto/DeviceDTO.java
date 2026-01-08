package com.inventory.dto;

import com.inventory.entity.DeviceStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeviceDTO {
    private Long id;
    private String assetId;
    private String name;
    private String serialNumber;
    private CategoryDTO category;
    private SupplierDTO supplier;
    private UserDTO assignedTo;
    private DeviceStatus status;
    private String location;
    private LocalDate purchaseDate;
    private LocalDate warrantyExpiry;
    private BigDecimal purchaseCost;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
