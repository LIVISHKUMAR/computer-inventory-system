package com.inventory.mapper;

import com.inventory.dto.DeviceHistoryDTO;
import com.inventory.entity.DeviceHistory;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface DeviceHistoryMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "performedAt", ignore = true)
    DeviceHistory toEntity(DeviceHistoryDTO deviceHistoryDTO);

    @Mapping(target = "deviceId", source = "device.id")
    @Mapping(target = "deviceAssetId", source = "device.assetId")
    DeviceHistoryDTO toDto(DeviceHistory deviceHistory);
}
