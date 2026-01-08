package com.inventory.service;

import com.inventory.dto.SupplierDTO;
import com.inventory.entity.Supplier;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.exception.ResourceAlreadyExistsException;
import com.inventory.mapper.SupplierMapper;
import com.inventory.repository.SupplierRepository;
import com.inventory.repository.DeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SupplierService {

    private final SupplierRepository supplierRepository;
    private final DeviceRepository deviceRepository;
    private final SupplierMapper supplierMapper;

    public List<SupplierDTO> getAllSuppliers() {
        List<Object[]> suppliersWithCount = supplierRepository.findAllWithDeviceCount();
        return suppliersWithCount.stream()
                .map(result -> {
                    Supplier supplier = (Supplier) result[0];
                    Long deviceCount = (Long) result[1];
                    return supplierMapper.toDTOWithDeviceCount(supplier, deviceCount);
                })
                .collect(Collectors.toList());
    }

    public SupplierDTO getSupplierById(Long id) {
        Supplier supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found with id: " + id));
        
        Long deviceCount = deviceRepository.countDevicesBySupplierId(id);
        return supplierMapper.toDTOWithDeviceCount(supplier, deviceCount);
    }

    public SupplierDTO createSupplier(SupplierDTO supplierDTO) {
        if (supplierRepository.existsByName(supplierDTO.getName())) {
            throw new ResourceAlreadyExistsException("Supplier already exists with name: " + supplierDTO.getName());
        }

        Supplier supplier = supplierMapper.toEntity(supplierDTO);
        Supplier savedSupplier = supplierRepository.save(supplier);
        return supplierMapper.toDTO(savedSupplier);
    }

    public SupplierDTO updateSupplier(Long id, SupplierDTO supplierDTO) {
        Supplier existingSupplier = supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found with id: " + id));

        if (!existingSupplier.getName().equals(supplierDTO.getName()) && 
            supplierRepository.existsByName(supplierDTO.getName())) {
            throw new ResourceAlreadyExistsException("Supplier already exists with name: " + supplierDTO.getName());
        }

        Supplier updatedSupplier = supplierMapper.updateEntityFromDTO(supplierDTO, existingSupplier);
        Supplier savedSupplier = supplierRepository.save(updatedSupplier);
        return supplierMapper.toDTO(savedSupplier);
    }

    public void deleteSupplier(Long id) {
        if (!supplierRepository.existsById(id)) {
            throw new ResourceNotFoundException("Supplier not found with id: " + id);
        }

        long deviceCount = deviceRepository.countDevicesBySupplierId(id);
        if (deviceCount > 0) {
            throw new IllegalStateException("Cannot delete supplier with associated devices. Please reassign or delete the devices first.");
        }

        supplierRepository.deleteById(id);
    }
}
