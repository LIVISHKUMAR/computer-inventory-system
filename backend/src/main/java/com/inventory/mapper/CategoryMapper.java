package com.inventory.mapper;

import com.inventory.dto.CategoryDTO;
import com.inventory.entity.Category;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(target = "deviceCount", ignore = true)
    CategoryDTO toDTO(Category category);

    @InheritInverseConfiguration
    Category toEntity(CategoryDTO categoryDTO);

    @Mapping(target = "deviceCount", source = "deviceCount")
    CategoryDTO toDTOWithDeviceCount(Category category, Long deviceCount);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    Category updateEntityFromDTO(CategoryDTO categoryDTO, @MappingTarget Category category);
}
