package com.akshay.assetMonitor.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FaultEvent {

    private Long id;

    private String title;

    private String severity;

    private String status;

    private String assetName;

    private LocalDateTime createdAt;
}