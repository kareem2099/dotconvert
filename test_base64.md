# DotConvert v1.0.0 - Test File

This file contains test cases to verify that all Base64 functionality works correctly in the DotConvert extension.

## Test Cases

### Test 1: Simple Text Encoding
**Select this text and use "DotConvert: Base64 Encode":**
```
Hello World
```
**Expected Result:** `SGVsbG8gV29ybGQ=`

---

### Test 2: Simple Text Decoding
**Select this Base64 text and use "DotConvert: Base64 Decode":**
```
SGVsbG8gV29ybGQ=
```
**Expected Result:** `Hello World`

---

### Test 3: Multi-line Text Encoding
**Select this text and use "DotConvert: Base64 Encode":**
```
This is a test
with multiple lines
and special characters: !@#$%^&*()
```
**Expected Result:** `VGhpcyBpcyBhIHRlc3QKd2l0aCBtdWx0aXBsZSBsaW5lcwphbmQgc3BlY2lhbCBjaGFyYWN0ZXJzOiAhQCMkJV4mKigp`

---

### Test 4: Multi-line Text Decoding
**Select this Base64 text and use "DotConvert: Base64 Decode":**
```
VGhpcyBpcyBhIHRlc3QKd2l0aCBtdWx0aXBsZSBsaW5lcwphbmQgc3BlY2lhbCBjaGFyYWN0ZXJzOiAhQCMkJV4mKigp
```
**Expected Result:**
```
This is a test
with multiple lines
and special characters: !@#$%^&*()
```

---

### Test 5: Empty String Handling
**Select this empty text (just select the space below) and use "DotConvert: Base64 Encode":**
```
 
```
**Expected Result:** `IA==`

---

### Test 6: Numbers and Special Characters
**Select this text and use "DotConvert: Base64 Encode":**
```
Test123!@#$%^&*()_+-=[]{}|;:,.<>?
```
**Expected Result:** `VGVzdDEyMyFAIyQlXiYqKClfKy09W117fXw7OiwuPD4/`

---

### Test 7: Arabic Text (Unicode)
**Select this text and use "DotConvert: Base64 Encode":**
```
مرحبا بالعالم
```
**Expected Result:** `2YXYsdit2KjYpyDYqNin2YTYudin2YTZhQ==`

---

### Test 8: Error Handling Test
**Select this invalid Base64 text and use "DotConvert: Base64 Decode":**
```
This is not valid Base64!
```
**Expected Result:** Error message: "Invalid Base64 string. Please check the selected text."

---

### Test 9: Whitespace Handling
**Select this Base64 text with spaces and use "DotConvert: Base64 Decode":**
```
SGVsbG8g V29ybGQ=
```
**Expected Result:** `Hello World` (should handle whitespace correctly)

---

### Test 10: Long Text Encoding
**Select this long text and use "DotConvert: Base64 Encode":**
```
The quick brown fox jumps over the lazy dog. This is a pangram that contains every letter of the English alphabet. It's commonly used for testing fonts and text rendering.
```
**Expected Result:** `VGhlIHF1aWNrIGJyb3duIGZveCBqdW1wcyBvdmVyIHRoZSBsYXp5IGRvZy4gVGhpcyBpcyBhIHBhbmdyYW0gdGhhdCBjb250YWlucyBldmVyeSBsZXR0ZXIgb2YgdGhlIEVuZ2xpc2ggYWxwaGFiZXQuIEl0J3MgY29tbW9ubHkgdXNlZCBmb3IgdGVzdGluZyBmb250cyBhbmQgdGV4dCByZW5kZXJpbmcu`

---

## Testing Instructions

1. **Open this file** in VS Code
2. **Select the text** in each test case (without the backticks)
3. **Right-click** and choose "DotConvert: Base64 Encode" or "DotConvert: Base64 Decode"
4. **Verify the result** matches the expected output
5. **Check notifications** — you should see "DotConvert ✓ [operation]!" for successful operations
6. **Test error handling** — invalid Base64 should show an error message

## What to Verify

- ✅ Encoding works correctly for various text types
- ✅ Decoding works correctly for valid Base64 strings
- ✅ Error handling shows appropriate messages for invalid input
- ✅ Success notifications appear with correct format
- ✅ Context menu appears only when text is selected
- ✅ Whitespace is handled properly in Base64 strings

## Troubleshooting

If any test fails:
1. Check that the extension is properly loaded
2. Verify you're selecting the correct text (without backticks)
3. Ensure you're using the right command (encode vs decode)
4. Check the VS Code output panel for any extension errors