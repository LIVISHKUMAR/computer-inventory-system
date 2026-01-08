package com.inventory.repository;

import com.inventory.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    Optional<Category> findByName(String name);

    boolean existsByName(String name);

    @Query("SELECT c FROM Category c LEFT JOIN Device d ON c.id = d.category.id WHERE c.id = :id")
    Optional<Category> findByIdWithDevices(Long id);

    @Query("SELECT c, COUNT(d) as deviceCount FROM Category c LEFT JOIN Device d ON c.id = d.category.id GROUP BY c.id ORDER BY c.name")
    List<Object[]> findAllWithDeviceCount();

    @Query("SELECT COUNT(d) FROM Device d WHERE d.category.id = :categoryId")
    long countDevicesByCategoryId(Long categoryId);
}
