package com.inventory.mapper;

import com.inventory.dto.UserDTO;
import com.inventory.dto.UserDTO.UserDTOBuilder;
import com.inventory.entity.User;
import com.inventory.entity.User.UserBuilder;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-01-09T02:10:36+0530",
    comments = "version: 1.4.2.Final, compiler: javac, environment: Java 10.0.2 (Oracle Corporation)"
)
@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public UserDTO toDTO(User user) {
        if ( user == null ) {
            return null;
        }

        UserDTOBuilder userDTO = UserDTO.builder();

        userDTO.id( user.getId() );
        userDTO.name( user.getName() );
        userDTO.email( user.getEmail() );
        userDTO.department( user.getDepartment() );
        userDTO.position( user.getPosition() );
        userDTO.phone( user.getPhone() );
        userDTO.createdAt( user.getCreatedAt() );
        userDTO.updatedAt( user.getUpdatedAt() );

        return userDTO.build();
    }

    @Override
    public User toEntity(UserDTO userDTO) {
        if ( userDTO == null ) {
            return null;
        }

        UserBuilder user = User.builder();

        user.id( userDTO.getId() );
        user.name( userDTO.getName() );
        user.email( userDTO.getEmail() );
        user.department( userDTO.getDepartment() );
        user.position( userDTO.getPosition() );
        user.phone( userDTO.getPhone() );
        user.createdAt( userDTO.getCreatedAt() );
        user.updatedAt( userDTO.getUpdatedAt() );

        return user.build();
    }

    @Override
    public UserDTO toDTOWithDeviceCount(User user, Long deviceCount) {
        if ( user == null && deviceCount == null ) {
            return null;
        }

        UserDTOBuilder userDTO = UserDTO.builder();

        if ( user != null ) {
            userDTO.id( user.getId() );
            userDTO.name( user.getName() );
            userDTO.email( user.getEmail() );
            userDTO.department( user.getDepartment() );
            userDTO.position( user.getPosition() );
            userDTO.phone( user.getPhone() );
            userDTO.createdAt( user.getCreatedAt() );
            userDTO.updatedAt( user.getUpdatedAt() );
        }
        if ( deviceCount != null ) {
            userDTO.deviceCount( deviceCount );
        }

        return userDTO.build();
    }

    @Override
    public User updateEntityFromDTO(UserDTO userDTO, User user) {
        if ( userDTO == null ) {
            return null;
        }

        if ( userDTO.getId() != null ) {
            user.setId( userDTO.getId() );
        }
        if ( userDTO.getName() != null ) {
            user.setName( userDTO.getName() );
        }
        if ( userDTO.getEmail() != null ) {
            user.setEmail( userDTO.getEmail() );
        }
        if ( userDTO.getDepartment() != null ) {
            user.setDepartment( userDTO.getDepartment() );
        }
        if ( userDTO.getPosition() != null ) {
            user.setPosition( userDTO.getPosition() );
        }
        if ( userDTO.getPhone() != null ) {
            user.setPhone( userDTO.getPhone() );
        }
        if ( userDTO.getCreatedAt() != null ) {
            user.setCreatedAt( userDTO.getCreatedAt() );
        }
        if ( userDTO.getUpdatedAt() != null ) {
            user.setUpdatedAt( userDTO.getUpdatedAt() );
        }

        return user;
    }
}
