package com.inventory.service;

import com.inventory.dto.DashboardSummaryDTO;
import com.inventory.entity.DeviceStatus;
import com.inventory.repository.CategoryRepository;
import com.inventory.repository.DeviceRepository;
import com.inventory.repository.SupplierRepository;
import com.inventory.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final DeviceRepository deviceRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final UserRepository userRepository;

    public DashboardSummaryDTO getDashboardSummary() {
        DashboardSummaryDTO summary = new DashboardSummaryDTO();

        summary.setTotalDevices(deviceRepository.count());
        summary.setAssignedDevices(deviceRepository.countByStatus(DeviceStatus.ASSIGNED));
        summary.setInStockDevices(deviceRepository.countByStatus(DeviceStatus.IN_STOCK));
        summary.setFaultyDevices(deviceRepository.countByStatus(DeviceStatus.FAULTY));
        summary.setDisposedDevices(deviceRepository.countByStatus(DeviceStatus.DISPOSED));

        summary.setDevicesByCategory(getDevicesByCategory());
        summary.setDevicesByStatus(getDevicesByStatus());

        summary.setTotalCategories(categoryRepository.count());
        summary.setTotalSuppliers(supplierRepository.count());
        summary.setTotalUsers(userRepository.count());

        return summary;
    }

    private Map<String, Long> getDevicesByCategory() {
        List<Object[]> results = deviceRepository.countDevicesByCategory();
        Map<String, Long> devicesByCategory = new HashMap<>();
        
        for (Object[] result : results) {
            String categoryName = (String) result[0];
            Long count = (Long) result[1];
            devicesByCategory.put(categoryName, count);
        }
        
        return devicesByCategory;
    }

    private Map<String, Long> getDevicesByStatus() {
        List<Object[]> results = deviceRepository.countDevicesByStatus();
        Map<String, Long> devicesByStatus = new HashMap<>();
        
        for (Object[] result : results) {
            DeviceStatus status = (DeviceStatus) result[0];
            Long count = (Long) result[1];
            devicesByStatus.put(status.name(), count);
        }
        
        return devicesByStatus;
    }
}
