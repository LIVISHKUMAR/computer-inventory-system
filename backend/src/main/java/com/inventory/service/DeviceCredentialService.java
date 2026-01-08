package com.inventory.service;

import com.inventory.dto.DeviceCredentialDTO;
import com.inventory.entity.Device;
import com.inventory.entity.DeviceCredential;
import com.inventory.exception.ResourceAlreadyExistsException;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.repository.DeviceCredentialRepository;
import com.inventory.repository.DeviceRepository;
import com.inventory.security.CryptoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class DeviceCredentialService {

    private final DeviceCredentialRepository credentialRepository;
    private final DeviceRepository deviceRepository;
    private final CryptoService cryptoService;

    public List<DeviceCredentialDTO> getByDeviceId(Long deviceId) {
        ensureDeviceExists(deviceId);
        return credentialRepository.findByDevice_IdOrderByUpdatedAtDesc(deviceId)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public DeviceCredentialDTO create(Long deviceId, DeviceCredentialDTO dto) {
        if (dto.getLabel() == null || dto.getLabel().trim().isEmpty()) {
            throw new IllegalStateException("Label is required");
        }
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + deviceId));

        if (credentialRepository.existsByDevice_IdAndLabelIgnoreCase(deviceId, dto.getLabel().trim())) {
            throw new ResourceAlreadyExistsException("Credential already exists for this device with label: " + dto.getLabel());
        }

        DeviceCredential credential = DeviceCredential.builder()
                .device(device)
                .label(dto.getLabel().trim())
                .username(emptyToNull(dto.getUsername()))
                .url(emptyToNull(dto.getUrl()))
                .passwordEnc(cryptoService.encrypt(dto.getPassword()))
                .notesEnc(cryptoService.encrypt(dto.getNotes()))
                .build();

        DeviceCredential saved = credentialRepository.save(credential);
        return toDto(saved);
    }

    public DeviceCredentialDTO update(Long deviceId, Long credentialId, DeviceCredentialDTO dto) {
        DeviceCredential credential = credentialRepository.findByIdAndDevice_Id(credentialId, deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Credential not found with id: " + credentialId));

        if (dto.getLabel() != null && !dto.getLabel().trim().isEmpty()) {
            String newLabel = dto.getLabel().trim();
            if (!newLabel.equalsIgnoreCase(credential.getLabel()) && credentialRepository.existsByDevice_IdAndLabelIgnoreCase(deviceId, newLabel)) {
                throw new ResourceAlreadyExistsException("Credential already exists for this device with label: " + newLabel);
            }
            credential.setLabel(newLabel);
        }

        if (dto.getUsername() != null) credential.setUsername(emptyToNull(dto.getUsername()));
        if (dto.getUrl() != null) credential.setUrl(emptyToNull(dto.getUrl()));

        if (dto.getPassword() != null) {
            credential.setPasswordEnc(cryptoService.encrypt(dto.getPassword()));
        }
        if (dto.getNotes() != null) {
            credential.setNotesEnc(cryptoService.encrypt(dto.getNotes()));
        }

        DeviceCredential saved = credentialRepository.save(credential);
        return toDto(saved);
    }

    public void delete(Long deviceId, Long credentialId) {
        DeviceCredential credential = credentialRepository.findByIdAndDevice_Id(credentialId, deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Credential not found with id: " + credentialId));
        credentialRepository.delete(credential);
    }

    private void ensureDeviceExists(Long deviceId) {
        if (!deviceRepository.existsById(deviceId)) {
            throw new ResourceNotFoundException("Device not found with id: " + deviceId);
        }
    }

    private DeviceCredentialDTO toDto(DeviceCredential credential) {
        return DeviceCredentialDTO.builder()
                .id(credential.getId())
                .deviceId(credential.getDevice() != null ? credential.getDevice().getId() : null)
                .label(credential.getLabel())
                .username(credential.getUsername())
                .password(cryptoService.decrypt(credential.getPasswordEnc()))
                .url(credential.getUrl())
                .notes(cryptoService.decrypt(credential.getNotesEnc()))
                .createdAt(credential.getCreatedAt())
                .updatedAt(credential.getUpdatedAt())
                .build();
    }

    private String emptyToNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
