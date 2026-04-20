package com.storefront.backend.dto.common;

public class ApiMessage {

    private String message;

    public ApiMessage() {}

    public ApiMessage(String message) {
        this.message = message;
    }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public static ApiMessage of(String message) {
        return new ApiMessage(message);
    }
}
