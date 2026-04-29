package com.nabil.taskmanager.repositories;

import com.nabil.taskmanager.entities.RefreshToken;
import com.nabil.taskmanager.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    Optional<RefreshToken> findByToken(String token);
    @Modifying
    int deleteByUser(User user);

    Optional<RefreshToken> findByUser(User user);
}
