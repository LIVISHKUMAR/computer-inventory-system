package com.inventory.mapper;

import com.inventory.dto.UserDTO;
import com.inventory.entity.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "deviceCount", ignore = true)
    UserDTO toDTO(User user);

    @InheritInverseConfiguration
    User toEntity(UserDTO userDTO);

    @Mapping(target = "deviceCount", source = "deviceCount")
    UserDTO toDTOWithDeviceCount(User user, Long deviceCount);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    User updateEntityFromDTO(UserDTO userDTO, @MappingTarget User user);
}
