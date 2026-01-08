package com.inventory.service;

import com.inventory.dto.CategoryDTO;
import com.inventory.entity.Category;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.exception.ResourceAlreadyExistsException;
import com.inventory.mapper.CategoryMapper;
import com.inventory.repository.CategoryRepository;
import com.inventory.repository.DeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final DeviceRepository deviceRepository;
    private final CategoryMapper categoryMapper;

    public List<CategoryDTO> getAllCategories() {
        List<Object[]> categoriesWithCount = categoryRepository.findAllWithDeviceCount();
        return categoriesWithCount.stream()
                .map(result -> {
                    Category category = (Category) result[0];
                    Long deviceCount = (Long) result[1];
                    return categoryMapper.toDTOWithDeviceCount(category, deviceCount);
                })
                .collect(Collectors.toList());
    }

    public CategoryDTO getCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        
        Long deviceCount = deviceRepository.countDevicesByCategoryId(id);
        return categoryMapper.toDTOWithDeviceCount(category, deviceCount);
    }

    public CategoryDTO createCategory(CategoryDTO categoryDTO) {
        if (categoryRepository.existsByName(categoryDTO.getName())) {
            throw new ResourceAlreadyExistsException("Category already exists with name: " + categoryDTO.getName());
        }

        Category category = categoryMapper.toEntity(categoryDTO);
        Category savedCategory = categoryRepository.save(category);
        return categoryMapper.toDTO(savedCategory);
    }

    public CategoryDTO updateCategory(Long id, CategoryDTO categoryDTO) {
        Category existingCategory = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));

        if (!existingCategory.getName().equals(categoryDTO.getName()) && 
            categoryRepository.existsByName(categoryDTO.getName())) {
            throw new ResourceAlreadyExistsException("Category already exists with name: " + categoryDTO.getName());
        }

        Category updatedCategory = categoryMapper.updateEntityFromDTO(categoryDTO, existingCategory);
        Category savedCategory = categoryRepository.save(updatedCategory);
        return categoryMapper.toDTO(savedCategory);
    }

    public void deleteCategory(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found with id: " + id);
        }

        long deviceCount = deviceRepository.countDevicesByCategoryId(id);
        if (deviceCount > 0) {
            throw new IllegalStateException("Cannot delete category with associated devices. Please reassign or delete the devices first.");
        }

        categoryRepository.deleteById(id);
    }
}
