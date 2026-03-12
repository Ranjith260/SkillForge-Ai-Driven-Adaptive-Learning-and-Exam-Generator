package com.skillforge.repository;

import com.skillforge.model.MentorMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MentorMessageRepository extends JpaRepository<MentorMessage, Long> {
    List<MentorMessage> findAllByReceiverIdOrderByCreatedAtAsc(Long receiverId);
    List<MentorMessage> findAllBySenderIdAndReceiverIdOrderByCreatedAtAsc(Long senderId, Long receiverId);
    long countByReceiverIdAndReadAtIsNull(Long receiverId);
}
