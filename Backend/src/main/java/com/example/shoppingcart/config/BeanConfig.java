// config/BeanConfig.java
package main.java.com.example.shoppingcart.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EnableJpaRepositories(basePackages = "com.example.shoppingcart.repository")
public class BeanConfig {
}