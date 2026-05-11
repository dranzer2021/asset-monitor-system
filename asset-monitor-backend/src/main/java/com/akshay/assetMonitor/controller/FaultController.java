package com.akshay.assetMonitor.controller;

import com.akshay.assetMonitor.entity.Fault;
import com.akshay.assetMonitor.service.FaultService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/faults")
@RequiredArgsConstructor
@CrossOrigin("*")
public class FaultController {

    private final FaultService faultService;

    @PostMapping
    public Fault createFault(@RequestBody Fault fault) {
        return faultService.createFault(fault);
    }

    @GetMapping
    public List<Fault> getAllFaults() {
        return faultService.getAllFaults();
    }
}