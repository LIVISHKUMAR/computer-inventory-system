package com.inventory.mapper;

import com.inventory.dto.SupplierDTO;
import com.inventory.entity.Supplier;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface SupplierMapper {

    @Mapping(target = "deviceCount", ignore = true)
    SupplierDTO toDTO(Supplier supplier);

    @InheritInverseConfiguration
    Supplier toEntity(SupplierDTO supplierDTO);

    @Mapping(target = "deviceCount", source = "deviceCount")
    SupplierDTO toDTOWithDeviceCount(Supplier supplier, Long deviceCount);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    Supplier updateEntityFromDTO(SupplierDTO supplierDTO, @MappingTarget Supplier supplier);
}
