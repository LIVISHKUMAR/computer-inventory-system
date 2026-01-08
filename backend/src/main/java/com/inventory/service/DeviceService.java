package com.inventory.service;

import com.inventory.dto.DeviceDTO;
import com.inventory.dto.DeviceHistoryDTO;
import com.inventory.entity.Device;
import com.inventory.entity.DeviceHistory;
import com.inventory.entity.DeviceHistoryAction;
import com.inventory.entity.DeviceStatus;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.exception.ResourceAlreadyExistsException;
import com.inventory.mapper.DeviceMapper;
import com.inventory.mapper.DeviceHistoryMapper;
import com.inventory.repository.DeviceRepository;
import com.inventory.repository.DeviceHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class DeviceService {

    private final DeviceRepository deviceRepository;
    private final DeviceHistoryRepository deviceHistoryRepository;
    private final DeviceMapper deviceMapper;
    private final DeviceHistoryMapper deviceHistoryMapper;

    public Page<DeviceDTO> getAllDevices(String search, DeviceStatus status, Long categoryId, 
                                       Long supplierId, Long assignedToId, Pageable pageable) {
        return deviceRepository.findDevicesWithFilters(search, status, categoryId, supplierId, assignedToId, pageable)
                .map(deviceMapper::toDTO);
    }

    public DeviceDTO getDeviceById(Long id) {
        Device device = deviceRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + id));
        return deviceMapper.toDTO(device);
    }

    public DeviceDTO createDevice(DeviceDTO deviceDTO) {
        if (deviceRepository.existsByAssetId(deviceDTO.getAssetId())) {
            throw new ResourceAlreadyExistsException("Device already exists with asset ID: " + deviceDTO.getAssetId());
        }

        if (deviceDTO.getSerialNumber() != null && deviceRepository.existsBySerialNumber(deviceDTO.getSerialNumber())) {
            throw new ResourceAlreadyExistsException("Device already exists with serial number: " + deviceDTO.getSerialNumber());
        }

        Device device = deviceMapper.toEntity(deviceDTO);
        Device savedDevice = deviceRepository.save(device);

        createDeviceHistory(savedDevice, DeviceHistoryAction.CREATED, "Device added to inventory", "System");

        return deviceMapper.toDTO(savedDevice);
    }

    public DeviceDTO updateDevice(Long id, DeviceDTO deviceDTO) {
        Device existingDevice = deviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + id));

        if (!existingDevice.getAssetId().equals(deviceDTO.getAssetId()) && 
            deviceRepository.existsByAssetId(deviceDTO.getAssetId())) {
            throw new ResourceAlreadyExistsException("Device already exists with asset ID: " + deviceDTO.getAssetId());
        }

        if (deviceDTO.getSerialNumber() != null && !deviceDTO.getSerialNumber().equals(existingDevice.getSerialNumber()) && 
            deviceRepository.existsBySerialNumber(deviceDTO.getSerialNumber())) {
            throw new ResourceAlreadyExistsException("Device already exists with serial number: " + deviceDTO.getSerialNumber());
        }

        DeviceStatus oldStatus = existingDevice.getStatus();
        Device updatedDevice = deviceMapper.updateEntityFromDTO(deviceDTO, existingDevice);
        Device savedDevice = deviceRepository.save(updatedDevice);

        if (!oldStatus.equals(savedDevice.getStatus())) {
            DeviceHistoryAction action = mapStatusToAction(savedDevice.getStatus());
            createDeviceHistory(savedDevice, action, "Status changed from " + oldStatus + " to " + savedDevice.getStatus(), "System");
        } else {
            createDeviceHistory(savedDevice, DeviceHistoryAction.UPDATED, "Device details updated", "System");
        }

        return deviceMapper.toDTO(savedDevice);
    }

    public void deleteDevice(Long id) {
        Device device = deviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + id));

        createDeviceHistory(device, DeviceHistoryAction.DISPOSED, "Device deleted from inventory", "System");
        deviceRepository.deleteById(id);
    }

    public DeviceDTO assignDevice(Long deviceId, Long userId) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + deviceId));

        if (device.getStatus() != DeviceStatus.IN_STOCK) {
            throw new IllegalStateException("Device cannot be assigned. Current status: " + device.getStatus());
        }

        device.setStatus(DeviceStatus.ASSIGNED);
        Device savedDevice = deviceRepository.save(device);

        createDeviceHistory(savedDevice, DeviceHistoryAction.ASSIGNED, "Device assigned to user ID: " + userId, "System");

        return deviceMapper.toDTO(savedDevice);
    }

    public DeviceDTO unassignDevice(Long deviceId) {
        Device device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found with id: " + deviceId));

        if (device.getStatus() != DeviceStatus.ASSIGNED) {
            throw new IllegalStateException("Device is not currently assigned");
        }

        device.setStatus(DeviceStatus.IN_STOCK);
        device.setAssignedTo(null);
        Device savedDevice = deviceRepository.save(device);

        createDeviceHistory(savedDevice, DeviceHistoryAction.UNASSIGNED, "Device unassigned", "System");

        return deviceMapper.toDTO(savedDevice);
    }

    public List<DeviceHistoryDTO> getDeviceHistory(Long deviceId) {
        List<DeviceHistory> history = deviceHistoryRepository.findByDeviceIdOrderByPerformedAtDesc(deviceId);
        return history.stream()
                .map(deviceHistoryMapper::toDto)
                .collect(Collectors.toList());
    }

    public Map<String, Long> getStatusSummary() {
        List<Object[]> results = deviceRepository.countDevicesByStatus();
        return results.stream()
                .collect(Collectors.toMap(
                        result -> ((DeviceStatus) result[0]).name(),
                        result -> (Long) result[1]
                ));
    }

    private void createDeviceHistory(Device device, DeviceHistoryAction action, String description, String performedBy) {
        DeviceHistory history = DeviceHistory.builder()
                .device(device)
                .action(action)
                .description(description)
                .performedBy(performedBy)
                .performedAt(LocalDateTime.now())
                .build();
        deviceHistoryRepository.save(history);
    }

    private DeviceHistoryAction mapStatusToAction(DeviceStatus status) {
        switch (status) {
            case ASSIGNED:
                return DeviceHistoryAction.ASSIGNED;
            case FAULTY:
                return DeviceHistoryAction.MARKED_FAULTY;
            case DISPOSED:
                return DeviceHistoryAction.DISPOSED;
            default:
                return DeviceHistoryAction.UPDATED;
        }
    }
}
