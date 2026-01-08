package com.inventory.mapper;

import com.inventory.dto.SupplierDTO;
import com.inventory.dto.SupplierDTO.SupplierDTOBuilder;
import com.inventory.entity.Supplier;
import com.inventory.entity.Supplier.SupplierBuilder;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-01-09T02:10:36+0530",
    comments = "version: 1.4.2.Final, compiler: javac, environment: Java 10.0.2 (Oracle Corporation)"
)
@Component
public class SupplierMapperImpl implements SupplierMapper {

    @Override
    public SupplierDTO toDTO(Supplier supplier) {
        if ( supplier == null ) {
            return null;
        }

        SupplierDTOBuilder supplierDTO = SupplierDTO.builder();

        supplierDTO.id( supplier.getId() );
        supplierDTO.name( supplier.getName() );
        supplierDTO.contactPerson( supplier.getContactPerson() );
        supplierDTO.email( supplier.getEmail() );
        supplierDTO.phone( supplier.getPhone() );
        supplierDTO.address( supplier.getAddress() );
        supplierDTO.createdAt( supplier.getCreatedAt() );
        supplierDTO.updatedAt( supplier.getUpdatedAt() );

        return supplierDTO.build();
    }

    @Override
    public Supplier toEntity(SupplierDTO supplierDTO) {
        if ( supplierDTO == null ) {
            return null;
        }

        SupplierBuilder supplier = Supplier.builder();

        supplier.id( supplierDTO.getId() );
        supplier.name( supplierDTO.getName() );
        supplier.contactPerson( supplierDTO.getContactPerson() );
        supplier.email( supplierDTO.getEmail() );
        supplier.phone( supplierDTO.getPhone() );
        supplier.address( supplierDTO.getAddress() );
        supplier.createdAt( supplierDTO.getCreatedAt() );
        supplier.updatedAt( supplierDTO.getUpdatedAt() );

        return supplier.build();
    }

    @Override
    public SupplierDTO toDTOWithDeviceCount(Supplier supplier, Long deviceCount) {
        if ( supplier == null && deviceCount == null ) {
            return null;
        }

        SupplierDTOBuilder supplierDTO = SupplierDTO.builder();

        if ( supplier != null ) {
            supplierDTO.id( supplier.getId() );
            supplierDTO.name( supplier.getName() );
            supplierDTO.contactPerson( supplier.getContactPerson() );
            supplierDTO.email( supplier.getEmail() );
            supplierDTO.phone( supplier.getPhone() );
            supplierDTO.address( supplier.getAddress() );
            supplierDTO.createdAt( supplier.getCreatedAt() );
            supplierDTO.updatedAt( supplier.getUpdatedAt() );
        }
        if ( deviceCount != null ) {
            supplierDTO.deviceCount( deviceCount );
        }

        return supplierDTO.build();
    }

    @Override
    public Supplier updateEntityFromDTO(SupplierDTO supplierDTO, Supplier supplier) {
        if ( supplierDTO == null ) {
            return null;
        }

        if ( supplierDTO.getId() != null ) {
            supplier.setId( supplierDTO.getId() );
        }
        if ( supplierDTO.getName() != null ) {
            supplier.setName( supplierDTO.getName() );
        }
        if ( supplierDTO.getContactPerson() != null ) {
            supplier.setContactPerson( supplierDTO.getContactPerson() );
        }
        if ( supplierDTO.getEmail() != null ) {
            supplier.setEmail( supplierDTO.getEmail() );
        }
        if ( supplierDTO.getPhone() != null ) {
            supplier.setPhone( supplierDTO.getPhone() );
        }
        if ( supplierDTO.getAddress() != null ) {
            supplier.setAddress( supplierDTO.getAddress() );
        }
        if ( supplierDTO.getCreatedAt() != null ) {
            supplier.setCreatedAt( supplierDTO.getCreatedAt() );
        }
        if ( supplierDTO.getUpdatedAt() != null ) {
            supplier.setUpdatedAt( supplierDTO.getUpdatedAt() );
        }

        return supplier;
    }
}
