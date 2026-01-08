package com.inventory.mapper;

import com.inventory.dto.CategoryDTO;
import com.inventory.dto.CategoryDTO.CategoryDTOBuilder;
import com.inventory.entity.Category;
import com.inventory.entity.Category.CategoryBuilder;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-01-09T02:10:36+0530",
    comments = "version: 1.4.2.Final, compiler: javac, environment: Java 10.0.2 (Oracle Corporation)"
)
@Component
public class CategoryMapperImpl implements CategoryMapper {

    @Override
    public CategoryDTO toDTO(Category category) {
        if ( category == null ) {
            return null;
        }

        CategoryDTOBuilder categoryDTO = CategoryDTO.builder();

        categoryDTO.id( category.getId() );
        categoryDTO.name( category.getName() );
        categoryDTO.description( category.getDescription() );
        categoryDTO.createdAt( category.getCreatedAt() );
        categoryDTO.updatedAt( category.getUpdatedAt() );

        return categoryDTO.build();
    }

    @Override
    public Category toEntity(CategoryDTO categoryDTO) {
        if ( categoryDTO == null ) {
            return null;
        }

        CategoryBuilder category = Category.builder();

        category.id( categoryDTO.getId() );
        category.name( categoryDTO.getName() );
        category.description( categoryDTO.getDescription() );
        category.createdAt( categoryDTO.getCreatedAt() );
        category.updatedAt( categoryDTO.getUpdatedAt() );

        return category.build();
    }

    @Override
    public CategoryDTO toDTOWithDeviceCount(Category category, Long deviceCount) {
        if ( category == null && deviceCount == null ) {
            return null;
        }

        CategoryDTOBuilder categoryDTO = CategoryDTO.builder();

        if ( category != null ) {
            categoryDTO.id( category.getId() );
            categoryDTO.name( category.getName() );
            categoryDTO.description( category.getDescription() );
            categoryDTO.createdAt( category.getCreatedAt() );
            categoryDTO.updatedAt( category.getUpdatedAt() );
        }
        if ( deviceCount != null ) {
            categoryDTO.deviceCount( deviceCount );
        }

        return categoryDTO.build();
    }

    @Override
    public Category updateEntityFromDTO(CategoryDTO categoryDTO, Category category) {
        if ( categoryDTO == null ) {
            return null;
        }

        if ( categoryDTO.getId() != null ) {
            category.setId( categoryDTO.getId() );
        }
        if ( categoryDTO.getName() != null ) {
            category.setName( categoryDTO.getName() );
        }
        if ( categoryDTO.getDescription() != null ) {
            category.setDescription( categoryDTO.getDescription() );
        }
        if ( categoryDTO.getCreatedAt() != null ) {
            category.setCreatedAt( categoryDTO.getCreatedAt() );
        }
        if ( categoryDTO.getUpdatedAt() != null ) {
            category.setUpdatedAt( categoryDTO.getUpdatedAt() );
        }

        return category;
    }
}
