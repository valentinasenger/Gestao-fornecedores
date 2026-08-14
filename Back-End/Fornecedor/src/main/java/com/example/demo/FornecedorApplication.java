package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {
    "com.example.demo",
    "fornecedor"
})
@EntityScan("fornecedor.entities")
@EnableJpaRepositories("fornecedor.repository")
public class FornecedorApplication {

    public static void main(String[] args) {
        SpringApplication.run(FornecedorApplication.class, args);
    }

}