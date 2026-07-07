package com.APITester.model;

import lombok.Data;

@Data
public class ApiTestResponse {
    private long averageTime;
    private long minTime;
    private long maxTime;
    private long successCount;
}
