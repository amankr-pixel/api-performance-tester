package com.APITester.model;

import lombok.Data;

@Data
public class ApiTestRequest {
    private String url;
    private String method;
    private int requests;
    private int concurrency;
}
