package com.inventory.repository;

import com.inventory.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u LEFT JOIN Device d ON u.id = d.assignedTo.id WHERE u.id = :id")
    Optional<User> findByIdWithDevices(Long id);

    @Query("SELECT u, COUNT(d) as deviceCount FROM User u LEFT JOIN Device d ON u.id = d.assignedTo.id GROUP BY u.id ORDER BY u.name")
    List<Object[]> findAllWithDeviceCount();

    @Query("SELECT COUNT(d) FROM Device d WHERE d.assignedTo.id = :userId")
    long countDevicesByUserId(Long userId);

    @Query("SELECT u FROM User u WHERE u.name LIKE CONCAT('%',:search,'%') OR u.email LIKE CONCAT('%',:search,'%') OR u.department LIKE CONCAT('%',:search,'%')")
    List<User> findBySearchTerm(String search);
}
