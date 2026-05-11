package com.akshay.assetMonitor.repository;

import com.akshay.assetMonitor.entity.Fault;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FaultRepository extends JpaRepository<Fault, Long> {
}