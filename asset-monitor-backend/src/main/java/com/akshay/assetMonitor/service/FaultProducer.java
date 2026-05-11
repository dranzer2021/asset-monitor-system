package com.akshay.assetMonitor.service;

import com.akshay.assetMonitor.config.RabbitMQConfig;
import com.akshay.assetMonitor.dto.FaultEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class FaultProducer {

    private final RabbitTemplate rabbitTemplate;

    public void sendFault(FaultEvent event) {

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.FAULT_QUEUE,
                event
        );

        System.out.println(
                "Fault Event Published: "
                        + event.getTitle()
        );
    }
}