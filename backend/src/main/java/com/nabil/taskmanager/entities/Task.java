package com.nabil.taskmanager.entities;

import com.nabil.taskmanager.util.TaskStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tasks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Task {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  @ManyToOne(fetch = FetchType.EAGER)
  @JoinColumn(name = "creator_id")
  private User creator;

  @ManyToOne(fetch = FetchType.EAGER)
  @JoinColumn(name = "assignee_id")
  private User assignee;

  private String description;

  @Enumerated(EnumType.STRING)
  private TaskStatus status;
}
