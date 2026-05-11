package com.akshay.assetMonitor.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "faults")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Fault {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String severity;

    private String status;

    private String description;

    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "asset_id")
    private Asset asset;
}