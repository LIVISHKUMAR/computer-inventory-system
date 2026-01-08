package com.inventory.mapper;

import com.inventory.dto.DeviceHistoryDTO;
import com.inventory.dto.DeviceHistoryDTO.DeviceHistoryDTOBuilder;
import com.inventory.entity.Device;
import com.inventory.entity.DeviceHistory;
import com.inventory.entity.DeviceHistory.DeviceHistoryBuilder;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-01-09T02:10:36+0530",
    comments = "version: 1.4.2.Final, compiler: javac, environment: Java 10.0.2 (Oracle Corporation)"
)
@Component
public class DeviceHistoryMapperImpl implements DeviceHistoryMapper {

    @Override
    public DeviceHistory toEntity(DeviceHistoryDTO deviceHistoryDTO) {
        if ( deviceHistoryDTO == null ) {
            return null;
        }

        DeviceHistoryBuilder deviceHistory = DeviceHistory.builder();

        deviceHistory.action( deviceHistoryDTO.getAction() );
        deviceHistory.description( deviceHistoryDTO.getDescription() );
        deviceHistory.performedBy( deviceHistoryDTO.getPerformedBy() );

        return deviceHistory.build();
    }

    @Override
    public DeviceHistoryDTO toDto(DeviceHistory deviceHistory) {
        if ( deviceHistory == null ) {
            return null;
        }

        DeviceHistoryDTOBuilder deviceHistoryDTO = DeviceHistoryDTO.builder();

        deviceHistoryDTO.deviceId( deviceHistoryDeviceId( deviceHistory ) );
        deviceHistoryDTO.deviceAssetId( deviceHistoryDeviceAssetId( deviceHistory ) );
        deviceHistoryDTO.id( deviceHistory.getId() );
        deviceHistoryDTO.action( deviceHistory.getAction() );
        deviceHistoryDTO.description( deviceHistory.getDescription() );
        deviceHistoryDTO.performedBy( deviceHistory.getPerformedBy() );
        deviceHistoryDTO.performedAt( deviceHistory.getPerformedAt() );

        return deviceHistoryDTO.build();
    }

    private Long deviceHistoryDeviceId(DeviceHistory deviceHistory) {
        if ( deviceHistory == null ) {
            return null;
        }
        Device device = deviceHistory.getDevice();
        if ( device == null ) {
            return null;
        }
        Long id = device.getId();
        if ( id == null ) {
            return null;
        }
        return id;
    }

    private String deviceHistoryDeviceAssetId(DeviceHistory deviceHistory) {
        if ( deviceHistory == null ) {
            return null;
        }
        Device device = deviceHistory.getDevice();
        if ( device == null ) {
            return null;
        }
        String assetId = device.getAssetId();
        if ( assetId == null ) {
            return null;
        }
        return assetId;
    }
}
