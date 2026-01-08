package com.inventory.repository;

import com.inventory.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {

    Optional<Supplier> findByName(String name);

    boolean existsByName(String name);

    @Query("SELECT s FROM Supplier s LEFT JOIN Device d ON s.id = d.supplier.id WHERE s.id = :id")
    Optional<Supplier> findByIdWithDevices(Long id);

    @Query("SELECT s, COUNT(d) as deviceCount FROM Supplier s LEFT JOIN Device d ON s.id = d.supplier.id GROUP BY s.id ORDER BY s.name")
    List<Object[]> findAllWithDeviceCount();

    @Query("SELECT COUNT(d) FROM Device d WHERE d.supplier.id = :supplierId")
    long countDevicesBySupplierId(Long supplierId);
}
