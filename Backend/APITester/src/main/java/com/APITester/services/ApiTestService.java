package com.APITester.services;

import com.APITester.model.ApiTestResponse;

import java.util.*;
import java.util.concurrent.*;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ApiTestService {

    private final RestTemplate restTemplate = new RestTemplate();

    public ApiTestResponse testMultipleRequests(String url, int requests, int concurrency) {

        ExecutorService executor = Executors.newFixedThreadPool(concurrency);

        List<Future<Long>> futures = new ArrayList<>();

        for (int i = 0; i < requests; i++) {

            Callable<Long> task = () -> {
                try {
                    long start = System.currentTimeMillis();

                    restTemplate.getForObject(url, String.class);

                    long end = System.currentTimeMillis();
                    return end - start;

                } catch (Exception e) {
                    return -1L;
                }
            };

            futures.add(executor.submit(task));
        }
        long totalTime = 0;
        long minTime = Long.MAX_VALUE;
        long maxTime = Long.MIN_VALUE;
        int successCount = 0;

        for (Future<Long> future : futures) {

            try {

                long time = future.get();

                if (time != -1) {
                    totalTime += time;
                    minTime = Math.min(minTime, time);
                    maxTime = Math.max(maxTime, time);
                    successCount++;
                }

            } catch (Exception e) {
                System.out.println("ERROR OCCURRED:");
                e.printStackTrace();
            }
        }
        executor.shutdown();

        ApiTestResponse response = new ApiTestResponse();

        if (successCount > 0) {
            response.setAverageTime(totalTime / successCount);
            response.setMinTime(minTime);
            response.setMaxTime(maxTime);
        }

        response.setSuccessCount(successCount);

        return response;
    }
}
