package com.inventory.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeviceCredentialDTO {
    private Long id;
    private Long deviceId;
    private String label;
    private String username;
    private String password;
    private String url;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
