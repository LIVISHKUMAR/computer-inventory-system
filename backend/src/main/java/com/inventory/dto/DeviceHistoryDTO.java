package com.inventory.dto;

import com.inventory.entity.DeviceHistoryAction;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeviceHistoryDTO {
    private Long id;
    private Long deviceId;
    private String deviceAssetId;
    private DeviceHistoryAction action;
    private String description;
    private String performedBy;
    private LocalDateTime performedAt;
}
