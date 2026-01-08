package com.inventory.repository;

import com.inventory.entity.Device;
import com.inventory.entity.DeviceStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceRepository extends JpaRepository<Device, Long> {

    Optional<Device> findByAssetId(String assetId);

    Optional<Device> findBySerialNumber(String serialNumber);

    boolean existsByAssetId(String assetId);

    boolean existsBySerialNumber(String serialNumber);

    @Query("SELECT d FROM Device d LEFT JOIN FETCH d.category LEFT JOIN FETCH d.supplier LEFT JOIN FETCH d.assignedTo WHERE d.id = :id")
    Optional<Device> findByIdWithDetails(@Param("id") Long id);

    @Query("SELECT d FROM Device d LEFT JOIN FETCH d.category LEFT JOIN FETCH d.supplier LEFT JOIN FETCH d.assignedTo")
    List<Device> findAllWithDetails();

    @Query("SELECT d FROM Device d WHERE " +
           "(:search IS NULL OR LOWER(d.name) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(d.assetId) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(d.serialNumber) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(d.location) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:status IS NULL OR d.status = :status) AND " +
           "(:categoryId IS NULL OR d.category.id = :categoryId) AND " +
           "(:supplierId IS NULL OR d.supplier.id = :supplierId) AND " +
           "(:assignedToId IS NULL OR d.assignedTo.id = :assignedToId)")
    Page<Device> findDevicesWithFilters(@Param("search") String search,
                                       @Param("status") DeviceStatus status,
                                       @Param("categoryId") Long categoryId,
                                       @Param("supplierId") Long supplierId,
                                       @Param("assignedToId") Long assignedToId,
                                       Pageable pageable);

    @Query("SELECT d.status, COUNT(d) FROM Device d GROUP BY d.status")
    List<Object[]> countDevicesByStatus();

    @Query("SELECT c.name, COUNT(d) FROM Device d JOIN d.category c GROUP BY c.name ORDER BY COUNT(d) DESC")
    List<Object[]> countDevicesByCategory();

    @Query("SELECT COUNT(d) FROM Device d WHERE d.status = :status")
    long countByStatus(@Param("status") DeviceStatus status);

    @Query("SELECT d FROM Device d WHERE d.assignedTo.id = :userId")
    List<Device> findByAssignedToId(@Param("userId") Long userId);

    @Query("SELECT d FROM Device d WHERE d.category.id = :categoryId")
    List<Device> findByCategoryId(@Param("categoryId") Long categoryId);

    @Query("SELECT d FROM Device d WHERE d.supplier.id = :supplierId")
    List<Device> findBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COUNT(d) FROM Device d WHERE d.category.id = :categoryId")
    long countDevicesByCategoryId(@Param("categoryId") Long categoryId);

    @Query("SELECT COUNT(d) FROM Device d WHERE d.supplier.id = :supplierId")
    long countDevicesBySupplierId(@Param("supplierId") Long supplierId);

    @Query("SELECT COUNT(d) FROM Device d WHERE d.assignedTo.id = :userId")
    long countDevicesByUserId(@Param("userId") Long userId);
}
