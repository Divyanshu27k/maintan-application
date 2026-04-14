package com.cyberops.backend.repository;

import com.cyberops.backend.model.WorkspaceState;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WorkspaceStateRepository extends JpaRepository<WorkspaceState, Long> {
    Optional<WorkspaceState> findByUserId(String userId);
}
