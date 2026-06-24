package com.bajaj.bfhl.service;

import com.bajaj.bfhl.dto.RequestDTO;
import com.bajaj.bfhl.dto.ResponseDTO;
import org.springframework.stereotype.Service;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

@Service
public class BfhlServiceImpl implements BfhlService {

    // Hardcoded user details (to be replaced by the user after generation)
    private static final String USER_ID = "john_doe_17091999";
    private static final String EMAIL = "john.doe@example.com";
    private static final String ROLL_NUMBER = "ABCD12345";

    @Override
    public ResponseDTO processData(RequestDTO request) {
        if (request == null || request.getData() == null) {
            throw new IllegalArgumentException("Input request or data array cannot be null");
        }
        if (request.getData().isEmpty()) {
            throw new IllegalArgumentException("Data array cannot be empty");
        }

        List<String> oddNumbers = new ArrayList<>();
        List<String> evenNumbers = new ArrayList<>();
        List<String> alphabets = new ArrayList<>();
        List<String> specialCharacters = new ArrayList<>();
        BigInteger sum = BigInteger.ZERO;

        StringBuilder alphabetChars = new StringBuilder();

        for (String element : request.getData()) {
            if (element == null) {
                continue;
            }

            if (isNumeric(element)) {
                // Keep numbers as strings in response
                BigInteger num = new BigInteger(element);
                sum = sum.add(num);
                
                // Separate even and odd numbers
                if (num.mod(BigInteger.valueOf(2)).equals(BigInteger.ZERO)) {
                    evenNumbers.add(element);
                } else {
                    oddNumbers.add(element);
                }
            } else if (isAlphabet(element)) {
                // Convert to uppercase for alphabets response
                alphabets.add(element.toUpperCase());
                
                // Collect alphabet characters for concat_string
                alphabetChars.append(element);
            } else {
                // Detect non-number and non-alphabet characters
                specialCharacters.add(element);
            }
        }

        // Processing concat_string logic:
        // 1. Combine them (already appended to alphabetChars)
        // 2. Reverse the complete string
        String reversed = alphabetChars.reverse().toString();

        // 3. Apply alternating capitalization
        StringBuilder concatBuilder = new StringBuilder();
        for (int i = 0; i < reversed.length(); i++) {
            char c = reversed.charAt(i);
            if (i % 2 == 0) {
                concatBuilder.append(Character.toUpperCase(c));
            } else {
                concatBuilder.append(Character.toLowerCase(c));
            }
        }
        String concatString = concatBuilder.toString();

        return ResponseDTO.builder()
                .isSuccess(true)
                .userId(USER_ID)
                .email(EMAIL)
                .rollNumber(ROLL_NUMBER)
                .oddNumbers(oddNumbers)
                .evenNumbers(evenNumbers)
                .alphabets(alphabets)
                .specialCharacters(specialCharacters)
                .sum(sum.toString())
                .concatString(concatString)
                .build();
    }

    private boolean isNumeric(String s) {
        if (s == null || s.trim().isEmpty()) {
            return false;
        }
        // Match optional negative sign followed by digits
        return s.matches("-?\\d+");
    }

    private boolean isAlphabet(String s) {
        if (s == null || s.isEmpty()) {
            return false;
        }
        // Match only alphabetic strings
        return s.matches("[a-zA-Z]+");
    }
}
