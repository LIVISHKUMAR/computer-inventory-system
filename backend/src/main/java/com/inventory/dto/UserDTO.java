package com.inventory.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private String department;
    private String position;
    private String phone;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long deviceCount;
}
