# AI Conversation Export – FileSure

## Project
FileSure – CIN & LLPIN Checker

## Purpose
This document contains the AI-assisted discussion
used during this stage of project development.

## Conversation

# **Step 5 – Advanced testing and edge-case handling**



Development stage 5

JavaScript + Testing



## **1. What are edge cases?**

An edge case is an unusual input or situation that might cause a program to behave incorrectly.

For example:

- User enters nothing.
- User enters 1,000 CINs.
- User enters the same CIN repeatedly.
- User pastes numbers with spaces.
- User enters symbols instead of letters and digits.
- User enters a very long paragraph.
- User pastes duplicate values using different letter cases.

A professional application should handle these situations without crashing.

## **2. Our testing plan**

| Test               | Input                       | Expected behaviour      |
| ------------------ | --------------------------- | ----------------------- |
| Empty input        | Nothing                     | Show error message      |
| Blank lines        | Empty lines between numbers | Ignore empty lines      |
| Lowercase          | `aaa-1234`                  | Normalize to uppercase  |
| Duplicate          | Same number twice           | Mark duplicate          |
| Special characters | `@@@-1234`                  | Explain invalid format  |
| Extra spaces       | Spaces around input         | Trim spaces             |
| Very long input    | 10,000 characters           | Reject safely           |
| Large list         | 1,000 entries               | Process safely          |
| Wrong length       | Short CIN                   | Show exact length error |

## **3. Improve input handling**

Open `script.js`.

Find your current Validate button section:

```javascript
validateBtn.addEventListener("click", function() {
```

Replace your entire existing Validate button section with this:

```javascript

// ==========================================
// STEP 5: SAFE INPUT HANDLING
// ==========================================

const MAX_ENTRIES = 1000;
const MAX_ENTRY_LENGTH = 100;
const MAX_INPUT_LENGTH = 100000;


// Validate button
validateBtn.addEventListener("click", function() {

    const input = cinInput.value;

    // 1. Check whether input is empty
    if (input.trim().length === 0) {

        showInputError("Please enter at least one CIN or LLPIN.");

        return;
    }


    // 2. Prevent extremely large input
    if (input.length > MAX_INPUT_LENGTH) {

        showInputError(
            "Input is too large. Maximum allowed input is 100,000 characters."
        );

        return;
    }


    // 3. Split input into individual lines
    const entries = input
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(item => item.length > 0);


    // 4. Check maximum number of entries
    if (entries.length > MAX_ENTRIES) {

        showInputError(
            `Maximum ${MAX_ENTRIES} entries are allowed. You entered ${entries.length}.`
        );

        return;
    }


    // 5. Check individual entry lengths
    const tooLong = entries.find(
        item => item.length > MAX_ENTRY_LENGTH
    );

    if (tooLong) {

        showInputError(
            `One or more entries exceed ${MAX_ENTRY_LENGTH} characters.`
        );

        return;
    }


    // 6. Process every entry
    const seen = new Set();

    const validationData = entries.map(entry => {

        const normalized = entry.toUpperCase();

        const item = validateEntry(normalized);

        item.original = entry;

        // Normalize LLPIN for duplicate checking
        const duplicateKey = item.type === "LLPIN"
            ? normalized.replace("-", "")
            : normalized;

        item.duplicate = seen.has(duplicateKey);

        seen.add(duplicateKey);

        return item;

    });


    // 7. Display results
    displayResults(validationData);

});


// Display input error safely
function showInputError(message) {

    totalCount.textContent = 0;
    validCount.textContent = 0;
    invalidCount.textContent = 0;

    results.innerHTML = `
        <div class="empty-state">
            <h3>Input needs attention</h3>
            <p>${escapeHTML(message)}</p>
        </div>
    `;

}

```

**What did we improve?**

- `MAX_ENTRIES` prevents processing more than 1,000 entries.
- `MAX_ENTRY_LENGTH` prevents excessively long individual entries.
- `MAX_INPUT_LENGTH` limits the complete pasted input.
- `find()` checks whether any entry exceeds the allowed length.
- `showInputError()` displays understandable error messages.

These are application limits we are choosing for our project, not official MCA limits.

## **4. Add a better LLPIN validation rule**

There is one issue in our previous implementation: an input containing multiple hyphens should receive a clear error instead of being classified unpredictably.

Replace your entire `validateLLPIN()` function with:

```javascript

function validateLLPIN(llpin) {

    // Accept AAA-1234 or AAA1234
    const standardFormat = /^[A-Z]{3}-\d{4}$/;

    const compactFormat = /^[A-Z]{3}\d{4}$/;

    if (standardFormat.test(llpin)) {

        return {
            valid: true,
            type: "LLPIN",
            normalized: llpin
        };

    }

    if (compactFormat.test(llpin)) {

        return {
            valid: true,
            type: "LLPIN",
            normalized:
                llpin.slice(0, 3) + "-" + llpin.slice(3)
        };

    }


    // Identify specific errors
    const errors = [];

    if (llpin.includes("-")) {

        if ((llpin.match(/-/g) || []).length > 1) {

            errors.push(
                "LLPIN must contain only one hyphen."
            );

        } else if (!/^[A-Z]{3}-/.test(llpin)) {

            errors.push(
                "Hyphen must appear after the first 3 letters."
            );

        } else if (!/^[A-Z]{3}-\d{4}$/.test(llpin)) {

            errors.push(
                "LLPIN must contain exactly 3 letters, a hyphen and 4 digits."
            );

        }

    } else {

        if (!/^[A-Z]{3}/.test(llpin)) {

            errors.push(
                "LLPIN must start with 3 letters."
            );

        }

        if (!/[A-Z]{3}\d{4}$/.test(llpin)) {

            errors.push(
                "LLPIN must end with exactly 4 digits."
            );

        }

    }


    return {
        valid: false,
        type: "LLPIN",
        errors: errors
    };

}

```

This accepts both standard and compact representations, but displays the standard hyphenated form.

## **5. Create a dedicated test collection**

Now let's test your project with different inputs.

Copy these into your website one test at a time.

**Test 1 – Empty lines**

```plaintext

AAA-1234

BBB-5678


CCC-1234
  
```

Expected: 3 entries processed

**Test 2 – Special characters**

```plaintext

@@@-1234
ABC-12@4
123456789012345678901
  
```

Expected: All invalid

**Test 3 – Duplicate numbers**

```plaintext

AAA-1234
aaa-1234
BBB-5678
  
```

Expected: Second entry marked duplicate

**Test 4 – Incorrect hyphen**

```plaintext

AA-1234
AAA--1234
AAA-12345
  
```

Expected: All invalid

**Test 5 – Very long input**

Paste a single line containing 101 or more characters.

Expected: Input length error

**Test 6 – Maximum entries**

Paste 1,001 lines of `AAA-1234`.

Expected: Maximum 1,000 entries error

## **6. Try an additional programming challenge**

Let's check your understanding.

**Question: Which JavaScript method removes empty lines from our input array?**

map()

filter()

slice()

push()

Check answer



Correct!

`filter()` creates a new array containing only elements that satisfy a condition.



