package com.cyberops.backend.aspect;

import com.cyberops.backend.security.TenantContext;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.stereotype.Component;
import java.lang.reflect.Method;
import java.time.LocalDateTime;

@Aspect
@Component
public class AuditLogAspect {

    @Before("@annotation(com.cyberops.backend.aspect.AuditLog)")
    public void logAuditActivity(JoinPoint joinPoint) {
        MethodSignature signature = (MethodSignature) joinPoint.getSignature();
        Method method = signature.getMethod();

        AuditLog auditLog = method.getAnnotation(AuditLog.class);
        String action = auditLog.action();
        String tenantId = TenantContext.getCurrentTenant();
        
        // In a real scenario, this gets saved to the AuditLogs table in the database
        System.out.println("AUDIT LOG: [" + LocalDateTime.now() + "] Action: " + action + " | Tenant: " + tenantId + " | Method: " + method.getName());
    }
}
