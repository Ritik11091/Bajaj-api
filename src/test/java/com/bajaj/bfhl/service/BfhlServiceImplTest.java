package com.bajaj.bfhl.service;

import com.bajaj.bfhl.dto.RequestDTO;
import com.bajaj.bfhl.dto.ResponseDTO;
import org.junit.jupiter.api.Test;
import java.util.Arrays;
import java.util.Collections;
import static org.junit.jupiter.api.Assertions.*;

public class BfhlServiceImplTest {

    private final BfhlService bfhlService = new BfhlServiceImpl();

    @Test
    public void testMixedInput1() {
        RequestDTO request = new RequestDTO(Arrays.asList("a", "1", "334", "4", "R", "$"));
        ResponseDTO response = bfhlService.processData(request);

        assertTrue(response.isSuccess());
        assertEquals("john_doe_17091999", response.getUserId());
        assertEquals("john.doe@example.com", response.getEmail());
        assertEquals("ABCD12345", response.getRollNumber());

        assertEquals(Arrays.asList("1"), response.getOddNumbers());
        assertEquals(Arrays.asList("334", "4"), response.getEvenNumbers());
        assertEquals(Arrays.asList("A", "R"), response.getAlphabets());
        assertEquals(Arrays.asList("$"), response.getSpecialCharacters());
        assertEquals("339", response.getSum());
        assertEquals("Ra", response.getConcatString());
    }

    @Test
    public void testInput2() {
        RequestDTO request = new RequestDTO(Arrays.asList("2", "a", "y", "4", "&", "-", "*", "5", "92", "b"));
        ResponseDTO response = bfhlService.processData(request);

        assertTrue(response.isSuccess());
        assertEquals(Arrays.asList("5"), response.getOddNumbers());
        assertEquals(Arrays.asList("2", "4", "92"), response.getEvenNumbers());
        assertEquals(Arrays.asList("A", "Y", "B"), response.getAlphabets());
        assertEquals(Arrays.asList("&", "-", "*"), response.getSpecialCharacters());
        assertEquals("103", response.getSum());
        assertEquals("ByA", response.getConcatString());
    }

    @Test
    public void testOnlyAlphabets() {
        RequestDTO request = new RequestDTO(Arrays.asList("A", "ABCD", "DOE"));
        ResponseDTO response = bfhlService.processData(request);

        assertTrue(response.isSuccess());
        assertTrue(response.getOddNumbers().isEmpty());
        assertTrue(response.getEvenNumbers().isEmpty());
        assertEquals(Arrays.asList("A", "ABCD", "DOE"), response.getAlphabets());
        assertTrue(response.getSpecialCharacters().isEmpty());
        assertEquals("0", response.getSum());
        assertEquals("EoDdCbAa", response.getConcatString());
    }

    @Test
    public void testEmptyInputThrowsException() {
        RequestDTO request = new RequestDTO(Collections.emptyList());
        assertThrows(IllegalArgumentException.class, () -> bfhlService.processData(request));
    }

    @Test
    public void testNullInputThrowsException() {
        assertThrows(IllegalArgumentException.class, () -> bfhlService.processData(null));
        assertThrows(IllegalArgumentException.class, () -> bfhlService.processData(new RequestDTO(null)));
    }
}
