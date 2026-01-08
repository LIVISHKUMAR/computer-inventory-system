package com.inventory.controller;

import com.inventory.dto.DeviceDTO;
import com.inventory.dto.DeviceHistoryDTO;
import com.inventory.entity.DeviceStatus;
import com.inventory.service.DeviceService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/devices")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DeviceController {

    private final DeviceService deviceService;

    @GetMapping
    public ResponseEntity<Page<DeviceDTO>> getAllDevices(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) DeviceStatus status,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Long supplierId,
            @RequestParam(required = false) Long assignedToId,
            Pageable pageable) {
        return ResponseEntity.ok(deviceService.getAllDevices(search, status, categoryId, supplierId, assignedToId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeviceDTO> getDeviceById(@PathVariable Long id) {
        return ResponseEntity.ok(deviceService.getDeviceById(id));
    }

    @PostMapping
    public ResponseEntity<DeviceDTO> createDevice(@RequestBody DeviceDTO deviceDTO) {
        DeviceDTO createdDevice = deviceService.createDevice(deviceDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdDevice);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeviceDTO> updateDevice(
            @PathVariable Long id,
            @RequestBody DeviceDTO deviceDTO) {
        return ResponseEntity.ok(deviceService.updateDevice(id, deviceDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDevice(@PathVariable Long id) {
        deviceService.deleteDevice(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/assign/{userId}")
    public ResponseEntity<DeviceDTO> assignDevice(
            @PathVariable Long id,
            @PathVariable Long userId) {
        return ResponseEntity.ok(deviceService.assignDevice(id, userId));
    }

    @PutMapping("/{id}/unassign")
    public ResponseEntity<DeviceDTO> unassignDevice(@PathVariable Long id) {
        return ResponseEntity.ok(deviceService.unassignDevice(id));
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<DeviceHistoryDTO>> getDeviceHistory(@PathVariable Long id) {
        return ResponseEntity.ok(deviceService.getDeviceHistory(id));
    }
}
