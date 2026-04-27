package com.nabil.taskmanager.repositories;

import com.nabil.taskmanager.Entities.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    // On pourrait ajouter des méthodes personnalisées ici :
    List<Task> findByStatus(String status);
}
