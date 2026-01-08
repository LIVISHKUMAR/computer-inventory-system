package com.inventory.service;

import com.inventory.dto.UserDTO;
import com.inventory.entity.User;
import com.inventory.exception.ResourceNotFoundException;
import com.inventory.exception.ResourceAlreadyExistsException;
import com.inventory.mapper.UserMapper;
import com.inventory.repository.UserRepository;
import com.inventory.repository.DeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final DeviceRepository deviceRepository;
    private final UserMapper userMapper;

    public List<UserDTO> getAllUsers() {
        List<Object[]> usersWithCount = userRepository.findAllWithDeviceCount();
        return usersWithCount.stream()
                .map(result -> {
                    User user = (User) result[0];
                    Long deviceCount = (Long) result[1];
                    return userMapper.toDTOWithDeviceCount(user, deviceCount);
                })
                .collect(Collectors.toList());
    }

    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        Long deviceCount = deviceRepository.countDevicesByUserId(id);
        return userMapper.toDTOWithDeviceCount(user, deviceCount);
    }

    public UserDTO createUser(UserDTO userDTO) {
        if (userDTO.getEmail() != null && userRepository.existsByEmail(userDTO.getEmail())) {
            throw new ResourceAlreadyExistsException("User already exists with email: " + userDTO.getEmail());
        }

        User user = userMapper.toEntity(userDTO);
        User savedUser = userRepository.save(user);
        return userMapper.toDTO(savedUser);
    }

    public UserDTO updateUser(Long id, UserDTO userDTO) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        if (userDTO.getEmail() != null && !existingUser.getEmail().equals(userDTO.getEmail()) && 
            userRepository.existsByEmail(userDTO.getEmail())) {
            throw new ResourceAlreadyExistsException("User already exists with email: " + userDTO.getEmail());
        }

        User updatedUser = userMapper.updateEntityFromDTO(userDTO, existingUser);
        User savedUser = userRepository.save(updatedUser);
        return userMapper.toDTO(savedUser);
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with id: " + id);
        }

        long deviceCount = deviceRepository.countDevicesByUserId(id);
        if (deviceCount > 0) {
            throw new IllegalStateException("Cannot delete user with assigned devices. Please unassign the devices first.");
        }

        userRepository.deleteById(id);
    }

    public List<UserDTO> searchUsers(String searchTerm) {
        List<User> users = userRepository.findBySearchTerm(searchTerm);
        return users.stream()
                .map(user -> {
                    Long deviceCount = deviceRepository.countDevicesByUserId(user.getId());
                    return userMapper.toDTOWithDeviceCount(user, deviceCount);
                })
                .collect(Collectors.toList());
    }
}
