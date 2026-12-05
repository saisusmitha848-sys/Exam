
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.MaintenanceRequestEntity;

public interface MaintenanceRequestRepository
        extends JpaRepository<MaintenanceRequestEntity, Long> {

}

