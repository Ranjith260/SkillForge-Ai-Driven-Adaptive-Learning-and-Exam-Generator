package com.skillforge.repository;

import com.skillforge.model.ActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    Page<ActivityLog> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<ActivityLog> findAllByEventTypeOrderByCreatedAtDesc(String eventType, Pageable pageable);
    Page<ActivityLog> findAllByUserId(Long userId, Pageable pageable);
}
