
package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.example.demo.Model.MaintenanceRequestEntity;
import com.example.demo.Repository.MaintenanceRequestRepository;

@Repository
public class MaintenanceRequestDAO {

    private final MaintenanceRequestRepository repository;

    public MaintenanceRequestDAO(MaintenanceRequestRepository repository) {
        this.repository = repository;
    }

    public MaintenanceRequestEntity save(MaintenanceRequestEntity request) {
        return repository.save(request);
    }

    public List<MaintenanceRequestEntity> getAll() {
        return repository.findAll();
    }

    public Optional<MaintenanceRequestEntity> getById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public boolean exists(Long id) {
        return repository.existsById(id);
    }
}
