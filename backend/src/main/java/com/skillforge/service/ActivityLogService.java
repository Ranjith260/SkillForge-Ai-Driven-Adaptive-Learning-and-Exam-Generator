package com.skillforge.service;

import com.skillforge.model.ActivityLog;
import com.skillforge.repository.ActivityLogRepository;
import com.skillforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;
    private final UserRepository        userRepository;

    @Async
    public void log(Long userId, String eventType, String description, String ipAddress) {
        ActivityLog.ActivityLogBuilder builder = ActivityLog.builder()
                .eventType(eventType)
                .description(description)
                .ipAddress(ipAddress);

        if (userId != null) {
            userRepository.findById(userId).ifPresent(builder::user);
        }

        activityLogRepository.save(builder.build());
    }

    public Page<ActivityLog> getAllLogs(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return activityLogRepository.findAllByOrderByCreatedAtDesc(pageable);
    }

    public Page<ActivityLog> getLogsByType(String eventType, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return activityLogRepository.findAllByEventTypeOrderByCreatedAtDesc(eventType, pageable);
    }
}
