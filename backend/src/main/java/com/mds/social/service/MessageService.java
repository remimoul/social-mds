package com.mds.social.service;

import com.mds.social.model.*;
import com.mds.social.repository.ConversationRepository;
import com.mds.social.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final ModerationService moderationService;

    @Value("${mds.wifi.ip.prefix:10.0.}")
    private String mdsWifiIpPrefix;

    public MessageService(MessageRepository messageRepository, 
                          ConversationRepository conversationRepository, 
                          ModerationService moderationService) {
        this.messageRepository = messageRepository;
        this.conversationRepository = conversationRepository;
        this.moderationService = moderationService;
    }

    /**
     * Finds or creates a direct conversation between two users.
     */
    @Transactional
    public Conversation findOrCreateConversation(User u1, User u2) {
        if (u1.getId().equals(u2.getId())) {
            throw new IllegalArgumentException("You cannot start a conversation with yourself.");
        }
        
        return conversationRepository.findDirectConversationBetween(u1, u2)
                .orElseGet(() -> {
                    Conversation conversation = new Conversation();
                    conversation.addParticipant(u1);
                    conversation.addParticipant(u2);
                    return conversationRepository.save(conversation);
                });
    }

    /**
     * Saves a new message with moderation and IP checks.
     */
    @Transactional
    public Message saveMessage(User sender, UUID conversationId, String content, String ipAddress) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new IllegalArgumentException("Conversation not found"));

        // Issue #4: Students (SIMPLE) can only send messages from school WiFi
        if (sender.getRole() == Role.SIMPLE) {
            if (ipAddress == null || !ipAddress.startsWith(mdsWifiIpPrefix)) {
                throw new SecurityException("Students can only message from MyDigitalSchool WiFi.");
            }
        }

        // Issue #5: Moderation
        PostStatus status = PostStatus.VISIBLE;
        if (!moderationService.isSafeContent(content)) {
            status = PostStatus.PENDING_MODERATION;
        }

        Message message = Message.builder()
                .conversation(conversation)
                .sender(sender)
                .content(content)
                .ipAddress(ipAddress)
                .status(status)
                .build();

        return messageRepository.save(message);
    }

    /**
     * Gets visible message history for a conversation.
     */
    public List<Message> getHistory(UUID conversationId) {
        return messageRepository.findByConversationIdAndStatusOrderByCreatedAtAsc(conversationId, PostStatus.VISIBLE);
    }

    /**
     * Gets all conversations for a user.
     */
    public List<Conversation> getUserConversations(UUID userId) {
        return conversationRepository.findAllByUserId(userId);
    }
}
