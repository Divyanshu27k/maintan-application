package com.cyberops.backend.controller;

import com.cyberops.backend.aspect.AuditLog;
import com.cyberops.backend.model.WorkspaceState;
import com.cyberops.backend.repository.WorkspaceStateRepository;
import com.cyberops.backend.security.TenantContext;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/workspace")
public class WorkspaceStateController {

    @Autowired
    private WorkspaceStateRepository repository;

    @PostMapping("/state")
    @AuditLog(action = "SAVE_WORKSPACE_STATE")
    public ResponseEntity<?> saveState(@RequestBody Map<String, Object> payload) {
        String userId = "current-user-id"; // This would be extracted from JWT in real app
        String tenantId = TenantContext.getCurrentTenant(); // This would be set by JwtFilter
        
        Optional<WorkspaceState> existing = repository.findByUserId(userId);
        WorkspaceState state = existing.orElse(new WorkspaceState());
        
        state.setUserId(userId);
        if(state.getTenantId() == null) {
            state.setTenantId(tenantId == null ? "default-tenant" : tenantId);
        }
        
        // Convert the large state JSON object
        try {
            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(payload.get("state"));
            state.setStateJson(json);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to parse state JSON");
        }
        
        repository.save(state);
        return ResponseEntity.ok(Map.of("message", "Workspace state saved successfully"));
    }

    @GetMapping("/state")
    @AuditLog(action = "READ_WORKSPACE_STATE")
    public ResponseEntity<?> getState() {
        String userId = "current-user-id"; // Extracted from JWT
        Optional<WorkspaceState> existing = repository.findByUserId(userId);
        
        if (existing.isPresent()) {
            return ResponseEntity.ok(Map.of("stateJson", existing.get().getStateJson()));
        }
        return ResponseEntity.notFound().build();
    }
}
