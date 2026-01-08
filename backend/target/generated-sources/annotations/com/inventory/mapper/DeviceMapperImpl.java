package com.inventory.mapper;

import com.inventory.dto.DeviceDTO;
import com.inventory.dto.DeviceDTO.DeviceDTOBuilder;
import com.inventory.entity.Category;
import com.inventory.entity.Device;
import com.inventory.entity.Device.DeviceBuilder;
import com.inventory.entity.Supplier;
import com.inventory.entity.User;
import javax.annotation.processing.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-01-09T02:10:35+0530",
    comments = "version: 1.4.2.Final, compiler: javac, environment: Java 10.0.2 (Oracle Corporation)"
)
@Component
public class DeviceMapperImpl implements DeviceMapper {

    @Autowired
    private CategoryMapper categoryMapper;
    @Autowired
    private SupplierMapper supplierMapper;
    @Autowired
    private UserMapper userMapper;

    @Override
    public Device toEntity(DeviceDTO deviceDTO) {
        if ( deviceDTO == null ) {
            return null;
        }

        DeviceBuilder device = Device.builder();

        device.assetId( deviceDTO.getAssetId() );
        device.name( deviceDTO.getName() );
        device.serialNumber( deviceDTO.getSerialNumber() );
        device.category( categoryMapper.toEntity( deviceDTO.getCategory() ) );
        device.supplier( supplierMapper.toEntity( deviceDTO.getSupplier() ) );
        device.assignedTo( userMapper.toEntity( deviceDTO.getAssignedTo() ) );
        device.status( deviceDTO.getStatus() );
        device.location( deviceDTO.getLocation() );
        device.purchaseDate( deviceDTO.getPurchaseDate() );
        device.warrantyExpiry( deviceDTO.getWarrantyExpiry() );
        device.purchaseCost( deviceDTO.getPurchaseCost() );
        device.notes( deviceDTO.getNotes() );

        return device.build();
    }

    @Override
    public DeviceDTO toDTO(Device device) {
        if ( device == null ) {
            return null;
        }

        DeviceDTOBuilder deviceDTO = DeviceDTO.builder();

        deviceDTO.id( device.getId() );
        deviceDTO.assetId( device.getAssetId() );
        deviceDTO.name( device.getName() );
        deviceDTO.serialNumber( device.getSerialNumber() );
        deviceDTO.category( categoryMapper.toDTO( device.getCategory() ) );
        deviceDTO.supplier( supplierMapper.toDTO( device.getSupplier() ) );
        deviceDTO.assignedTo( userMapper.toDTO( device.getAssignedTo() ) );
        deviceDTO.status( device.getStatus() );
        deviceDTO.location( device.getLocation() );
        deviceDTO.purchaseDate( device.getPurchaseDate() );
        deviceDTO.warrantyExpiry( device.getWarrantyExpiry() );
        deviceDTO.purchaseCost( device.getPurchaseCost() );
        deviceDTO.notes( device.getNotes() );
        deviceDTO.createdAt( device.getCreatedAt() );
        deviceDTO.updatedAt( device.getUpdatedAt() );

        return deviceDTO.build();
    }

    @Override
    public Device updateEntityFromDTO(DeviceDTO deviceDTO, Device device) {
        if ( deviceDTO == null ) {
            return null;
        }

        if ( deviceDTO.getId() != null ) {
            device.setId( deviceDTO.getId() );
        }
        if ( deviceDTO.getAssetId() != null ) {
            device.setAssetId( deviceDTO.getAssetId() );
        }
        if ( deviceDTO.getName() != null ) {
            device.setName( deviceDTO.getName() );
        }
        if ( deviceDTO.getSerialNumber() != null ) {
            device.setSerialNumber( deviceDTO.getSerialNumber() );
        }
        if ( deviceDTO.getCategory() != null ) {
            if ( device.getCategory() == null ) {
                device.setCategory( new Category() );
            }
            categoryMapper.updateEntityFromDTO( deviceDTO.getCategory(), device.getCategory() );
        }
        if ( deviceDTO.getSupplier() != null ) {
            if ( device.getSupplier() == null ) {
                device.setSupplier( new Supplier() );
            }
            supplierMapper.updateEntityFromDTO( deviceDTO.getSupplier(), device.getSupplier() );
        }
        if ( deviceDTO.getAssignedTo() != null ) {
            if ( device.getAssignedTo() == null ) {
                device.setAssignedTo( new User() );
            }
            userMapper.updateEntityFromDTO( deviceDTO.getAssignedTo(), device.getAssignedTo() );
        }
        if ( deviceDTO.getStatus() != null ) {
            device.setStatus( deviceDTO.getStatus() );
        }
        if ( deviceDTO.getLocation() != null ) {
            device.setLocation( deviceDTO.getLocation() );
        }
        if ( deviceDTO.getPurchaseDate() != null ) {
            device.setPurchaseDate( deviceDTO.getPurchaseDate() );
        }
        if ( deviceDTO.getWarrantyExpiry() != null ) {
            device.setWarrantyExpiry( deviceDTO.getWarrantyExpiry() );
        }
        if ( deviceDTO.getPurchaseCost() != null ) {
            device.setPurchaseCost( deviceDTO.getPurchaseCost() );
        }
        if ( deviceDTO.getNotes() != null ) {
            device.setNotes( deviceDTO.getNotes() );
        }
        if ( deviceDTO.getCreatedAt() != null ) {
            device.setCreatedAt( deviceDTO.getCreatedAt() );
        }
        if ( deviceDTO.getUpdatedAt() != null ) {
            device.setUpdatedAt( deviceDTO.getUpdatedAt() );
        }

        return device;
    }
}
