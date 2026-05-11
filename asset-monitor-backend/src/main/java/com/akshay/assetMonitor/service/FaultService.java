package com.akshay.assetMonitor.service;

import com.akshay.assetMonitor.entity.Fault;
import com.akshay.assetMonitor.repository.FaultRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.akshay.assetMonitor.dto.FaultEvent;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FaultService {

    private final FaultRepository faultRepository;

    private final FaultProducer faultProducer;

    public Fault createFault(Fault fault) {

        fault.setCreatedAt(LocalDateTime.now());

        Fault savedFault =
                faultRepository.save(fault);

        FaultEvent event =
                FaultEvent.builder()
                        .id(savedFault.getId())
                        .title(savedFault.getTitle())
                        .severity(savedFault.getSeverity())
                        .status(savedFault.getStatus())
                        .assetName(savedFault.getAsset().getName())
                        .createdAt(savedFault.getCreatedAt())
                        .build();

        faultProducer.sendFault(event);

        return savedFault;
    }

    public List<Fault> getAllFaults() {
        return faultRepository.findAll();
    }
}