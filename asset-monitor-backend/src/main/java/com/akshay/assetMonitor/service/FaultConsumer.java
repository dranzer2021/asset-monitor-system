package com.akshay.assetMonitor.service;

import com.akshay.assetMonitor.config.RabbitMQConfig;
import com.akshay.assetMonitor.dto.FaultEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class FaultConsumer {

    private final SimpMessagingTemplate messagingTemplate;

    @RabbitListener(queues = RabbitMQConfig.FAULT_QUEUE)
    public void consumeFault(FaultEvent event) {

        System.out.println("Fault Event Consumed: " + event.getTitle());

        messagingTemplate.convertAndSend("/topic/faults", event);

        System.out.println("WebSocket Event Broadcasted");

    }
}