package com.inventory.controller;

import com.inventory.dto.DeviceCredentialDTO;
import com.inventory.service.DeviceCredentialService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@RequestMapping("/devices/{deviceId}/credentials")
public class DeviceCredentialController {

    private final DeviceCredentialService credentialService;

    @GetMapping
    public ResponseEntity<List<DeviceCredentialDTO>> getDeviceCredentials(@PathVariable Long deviceId) {
        return ResponseEntity.ok(credentialService.getByDeviceId(deviceId));
    }

    @PostMapping
    public ResponseEntity<DeviceCredentialDTO> createDeviceCredential(
            @PathVariable Long deviceId,
            @RequestBody DeviceCredentialDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(credentialService.create(deviceId, dto));
    }

    @PutMapping("/{credentialId}")
    public ResponseEntity<DeviceCredentialDTO> updateDeviceCredential(
            @PathVariable Long deviceId,
            @PathVariable Long credentialId,
            @RequestBody DeviceCredentialDTO dto) {
        return ResponseEntity.ok(credentialService.update(deviceId, credentialId, dto));
    }

    @DeleteMapping("/{credentialId}")
    public ResponseEntity<Void> deleteDeviceCredential(
            @PathVariable Long deviceId,
            @PathVariable Long credentialId) {
        credentialService.delete(deviceId, credentialId);
        return ResponseEntity.noContent().build();
    }
}
