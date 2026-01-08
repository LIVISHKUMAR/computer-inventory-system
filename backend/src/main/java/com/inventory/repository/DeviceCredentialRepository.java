package com.inventory.repository;

import com.inventory.entity.DeviceCredential;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DeviceCredentialRepository extends JpaRepository<DeviceCredential, Long> {
    List<DeviceCredential> findByDevice_IdOrderByUpdatedAtDesc(Long deviceId);
    Optional<DeviceCredential> findByIdAndDevice_Id(Long id, Long deviceId);
    boolean existsByDevice_IdAndLabelIgnoreCase(Long deviceId, String label);
}
