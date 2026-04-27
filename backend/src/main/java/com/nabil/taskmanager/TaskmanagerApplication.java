package com.nabil.taskmanager;

import com.nabil.taskmanager.Entities.Task;
import com.nabil.taskmanager.repositories.TaskRepository;
import com.nabil.taskmanager.util.TaskStatus;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class TaskmanagerApplication {

    public static void main(String[] args) {
        SpringApplication.run(TaskmanagerApplication.class, args);
    }

    @Bean
    CommandLineRunner start(TaskRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Task(null, "Finaliser le Backend", "Setup Spring Boot et Docker", TaskStatus.DONE));
                repo.save(new Task(null, "Connecter Angular", "Utiliser HttpClient pour l'API", TaskStatus.IN_PROGRESS));
                repo.save(new Task(null, "Améliorer l'UI", "Ajouter des animations de transition", TaskStatus.TODO));
                System.out.println("✅ Database Seeded with sample tasks");
            }
        };
    }
}
