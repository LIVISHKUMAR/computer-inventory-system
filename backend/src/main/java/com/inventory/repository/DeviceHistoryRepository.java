package com.inventory.repository;

import com.inventory.entity.DeviceHistory;
import com.inventory.entity.DeviceHistoryAction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface DeviceHistoryRepository extends JpaRepository<DeviceHistory, Long> {

    @Query("SELECT dh FROM DeviceHistory dh LEFT JOIN dh.device WHERE dh.device.id = :deviceId ORDER BY dh.performedAt DESC")
    List<DeviceHistory> findByDeviceIdOrderByPerformedAtDesc(@Param("deviceId") Long deviceId);

    @Query("SELECT dh FROM DeviceHistory dh LEFT JOIN dh.device ORDER BY dh.performedAt DESC")
    Page<DeviceHistory> findAllOrderByPerformedAtDesc(Pageable pageable);

    @Query("SELECT dh FROM DeviceHistory dh WHERE dh.device.id = :deviceId AND dh.action = :action ORDER BY dh.performedAt DESC")
    List<DeviceHistory> findByDeviceIdAndActionOrderByPerformedAtDesc(@Param("deviceId") Long deviceId, 
                                                                      @Param("action") DeviceHistoryAction action);

    @Query("SELECT dh FROM DeviceHistory dh WHERE dh.performedAt >= :startDate AND dh.performedAt <= :endDate ORDER BY dh.performedAt DESC")
    List<DeviceHistory> findByDateRangeOrderByPerformedAtDesc(@Param("startDate") LocalDateTime startDate,
                                                              @Param("endDate") LocalDateTime endDate);

    @Query("SELECT COUNT(dh) FROM DeviceHistory dh WHERE dh.device.id = :deviceId")
    long countByDeviceId(@Param("deviceId") Long deviceId);

    @Query("SELECT dh.action, COUNT(dh) FROM DeviceHistory dh GROUP BY dh.action")
    List<Object[]> countByAction();
}
