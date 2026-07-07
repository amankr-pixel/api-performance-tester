package com.APITester.controller;

import com.APITester.services.ApiTestService;
import com.APITester.model.ApiTestRequest;
import com.APITester.model.ApiTestResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ApiTestController {

    @Autowired
    private ApiTestService apiTestService;

    @PostMapping("/test-api")
    public ApiTestResponse testApi(@RequestBody ApiTestRequest request) {

        return apiTestService.testMultipleRequests(
                request.getUrl(),
                request.getRequests(),
                request.getConcurrency());
    }
}
