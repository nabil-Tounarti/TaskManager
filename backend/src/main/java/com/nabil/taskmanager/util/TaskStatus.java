package com.nabil.taskmanager.util;

import com.fasterxml.jackson.annotation.JsonValue;

public enum TaskStatus {
    TODO("To Do"),
    IN_PROGRESS("In Progress"),
    DONE("Done");

    private final String value;

    TaskStatus(String value) {
        this.value = value;
    }

    @JsonValue // Indique à Jackson d'utiliser cette chaîne lors de la sérialisation en JSON
    public String getValue() {
        return value;
    }
}
