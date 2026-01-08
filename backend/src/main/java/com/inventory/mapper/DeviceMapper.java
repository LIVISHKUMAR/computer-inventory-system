package com.inventory.mapper;

import com.inventory.dto.DeviceDTO;
import com.inventory.entity.Device;
import org.mapstruct.*;

@Mapper(componentModel = "spring", uses = {CategoryMapper.class, SupplierMapper.class, UserMapper.class})
public interface DeviceMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Device toEntity(DeviceDTO deviceDTO);

    DeviceDTO toDTO(Device device);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    Device updateEntityFromDTO(DeviceDTO deviceDTO, @MappingTarget Device device);
}
