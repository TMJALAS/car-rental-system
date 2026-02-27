package com.cental.carrental;

import org.springframework.boot.SpringApplication;

import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.autoconfigure.domain.EntityScan;

@EntityScan(basePackages = "com.cental.carrental.entity")

@SpringBootApplication

public class CarrentalApplication {

    public static void main(String[] args) {

        SpringApplication.run(CarrentalApplication.class, args);

    }

}
