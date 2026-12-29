# AI Conversation Export – FileSure

## Project
FileSure – CIN & LLPIN Checker

## Purpose
This document contains the AI-assisted discussion
used during this stage of project development.

## Conversation

# **Step 3 – JavaScript validation engine**

## **1. Understand the logic before coding**

Imagine someone enters:

```plaintext
L17110MH1973PLC019786
AAA-1234
INVALID123
```

Our JavaScript should process each line separately.

**How our validation engine works**

**User enters numbers**

**Split input into individual lines**

**Identify CIN or LLPIN**

**Valid format**

Show decoded details

**Invalid format**

Show exact error

**Display results on website**

## **2. Open script.js**

We will write our validation code in separate functions. This makes the project easier to understand, test and modify during the interview.

First, select everything inside `script.js` and delete it.

Paste the following complete code.

## **3. Complete JavaScript code**

```javascript

// ==========================================
// FILESURE CIN & LLPIN CHECKER
// STEP 3: VALIDATION ENGINE
// ==========================================


// 1. GET HTML ELEMENTS

const cinInput = document.getElementById("cinInput");

const validateBtn = document.getElementById("validateBtn");

const clearBtn = document.getElementById("clearBtn");

const sampleBtn = document.getElementById("sampleBtn");

const results = document.getElementById("results");

const lineCount = document.getElementById("lineCount");

const totalCount = document.getElementById("totalCount");

const validCount = document.getElementById("validCount");

const invalidCount = document.getElementById("invalidCount");


// 2. STATE CODE DATABASE

const stateCodes = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CT: "Chhattisgarh",
    DD: "Daman and Diu",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli",
    GA: "Goa",
    GJ: "Gujarat",
    HP: "Himachal Pradesh",
    HR: "Haryana",
    JH: "Jharkhand",
    JK: "Jammu and Kashmir",
    KA: "Karnataka",
    KL: "Kerala",
    LA: "Ladakh",
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    OR: "Odisha (legacy code)",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TR: "Tripura",
    TS: "Telangana",
    UK: "Uttarakhand",
    UA: "Uttarakhand (legacy code)",
    UP: "Uttar Pradesh",
    WB: "West Bengal"
};


// 3. COMPANY TYPE DATABASE

const companyTypes = {
    PTC: "Private Limited Company",
    PLC: "Public Limited Company",
    OPC: "One Person Company",
    GOI: "Union Government Company",
    SGC: "State Government Company",
    FLC: "Foreign Public Company",
    FTC: "Foreign Private Company",
    NPL: "Section 8 / Non-Profit Company"
};


// 4. VALIDATE CIN

function validateCIN(cin) {

    const errors = [];

    // CIN must contain exactly 21 characters
    if (cin.length !== 21) {

        return {
            valid: false,
            type: "CIN",
            errors: [
                `CIN must contain exactly 21 characters. Found ${cin.length}.`
            ]
        };
    }


    // First character: L or U
    const listingCode = cin[0];

    if (!["L", "U"].includes(listingCode)) {
        errors.push(
            "First character must be L (Listed) or U (Unlisted)."
        );
    }


    // Characters 2-6: Five digit industry code
    const industryCode = cin.slice(1, 6);

    if (!/^\d{5}$/.test(industryCode)) {
        errors.push(
            "Industry code must contain exactly 5 digits."
        );
    }


    // Characters 7-8: State code
    const stateCode = cin.slice(6, 8);

    if (!/^[A-Z]{2}$/.test(stateCode)) {

        errors.push(
            "State code must contain 2 letters."
        );

    } else if (!stateCodes[stateCode]) {

        errors.push(
            `Unknown state code: ${stateCode}.`
        );
    }


    // Characters 9-12: Incorporation year
    const year = cin.slice(8, 12);

    if (!/^\d{4}$/.test(year)) {

        errors.push(
            "Incorporation year must contain 4 digits."
        );

    } else if (
        Number(year) < 1857 ||
        Number(year) > new Date().getFullYear()
    ) {

        errors.push(
            `Invalid incorporation year: ${year}.`
        );
    }


    // Characters 13-15: Company type
    const typeCode = cin.slice(12, 15);

    if (!/^[A-Z]{3}$/.test(typeCode)) {

        errors.push(
            "Company type code must contain 3 letters."
        );
    }


    // Characters 16-21: Registration number
    const registrationNumber = cin.slice(15, 21);

    if (!/^\d{6}$/.test(registrationNumber)) {

        errors.push(
            "Registration number must contain exactly 6 digits."
        );
    }


    // If any errors were found, CIN is invalid
    if (errors.length > 0) {

        return {
            valid: false,
            type: "CIN",
            errors: errors
        };
    }


    // Return decoded CIN information
    return {

        valid: true,

        type: "CIN",

        listingStatus:
            listingCode === "L" ? "Listed" : "Unlisted",

        industryCode: industryCode,

        state: stateCodes[stateCode],

        stateCode: stateCode,

        year: year,

        companyType:
            companyTypes[typeCode] || "Unknown company type",

        typeCode: typeCode,

        registrationNumber: registrationNumber

    };
}


// 5. VALIDATE LLPIN

function validateLLPIN(llpin) {

    const errors = [];

    let normalized = llpin;

    // Check hyphen position when present
    if (llpin.includes("-")) {

        if (!/^[A-Z]{3}-\d{4}$/.test(llpin)) {

            return {
                valid: false,
                type: "LLPIN",
                errors: [
                    "LLPIN must follow the format AAA-1234. The hyphen must come after the first 3 letters."
                ]
            };
        }

        normalized = llpin.replace("-", "");
    }


    // LLPIN must contain 7 characters without separator
    if (normalized.length !== 7) {

        errors.push(
            `LLPIN must contain 7 characters excluding the optional hyphen. Found ${normalized.length}.`
        );
    }


    // First three characters must be letters
    if (!/^[A-Z]{3}/.test(normalized)) {

        errors.push(
            "The first 3 characters of LLPIN must be letters."
        );
    }


    // Last four characters must be digits
    if (!/[A-Z]{3}\d{4}$/.test(normalized)) {

        errors.push(
            "The last 4 characters of LLPIN must be digits."
        );
    }


    if (errors.length > 0) {

        return {
            valid: false,
            type: "LLPIN",
            errors: errors
        };
    }


    return {

        valid: true,

        type: "LLPIN",

        normalized: normalized.slice(0, 3) + "-" +
                    normalized.slice(3, 7)

    };
}


// 6. IDENTIFY AND VALIDATE EACH ENTRY

function validateEntry(value) {

    const entry = value.trim().toUpperCase();

    // CIN candidate
    if (
        entry.length === 21 ||
        entry.startsWith("L") ||
        entry.startsWith("U")
    ) {

        return {
            original: value,
            ...validateCIN(entry)
        };
    }


    // LLPIN candidate
    if (
        entry.includes("-") ||
        /^[A-Z]{1,3}\d/.test(entry) ||
        /^[A-Z]{3}\d{4}$/.test(entry)
    ) {

        return {
            original: value,
            ...validateLLPIN(entry)
        };
    }


    // Unknown input
    return {

        original: value,

        valid: false,

        type: "Unknown",

        errors: [
            "Unrecognized format. Expected a 21-character CIN or an LLPIN in AAA-1234 format."
        ]
    };
}


// 7. DISPLAY RESULTS

function displayResults(data) {

    let valid = 0;

    let invalid = 0;


    // Count valid and invalid entries
    data.forEach(item => {

        if (item.valid) {
            valid++;
        } else {
            invalid++;
        }

    });


    // Update summary cards
    totalCount.textContent = data.length;

    validCount.textContent = valid;

    invalidCount.textContent = invalid;


    // Display individual results
    results.innerHTML = data.map(item => {

        const statusClass = item.valid ? "valid" : "invalid";

        const statusText = item.valid ? "Valid format" : "Invalid format";


        let details = "";


        if (item.valid && item.type === "CIN") {

            details = `
                <div class="detail-grid">

                    <div>
                        <small>Company / LLP</small>
                        <strong>Company</strong>
                    </div>

                    <div>
                        <small>Listing indicator</small>
                        <strong>${item.listingStatus}</strong>
                    </div>

                    <div>
                        <small>State</small>
                        <strong>${item.state}</strong>
                    </div>

                    <div>
                        <small>Incorporation year</small>
                        <strong>${item.year}</strong>
                    </div>

                    <div>
                        <small>Company type</small>
                        <strong>${item.companyType}</strong>
                    </div>

                    <div>
                        <small>Industry code</small>
                        <strong>${item.industryCode}</strong>
                    </div>

                    <div>
                        <small>Registration number</small>
                        <strong>${item.registrationNumber}</strong>
                    </div>

                </div>
            `;

        } else if (item.valid && item.type === "LLPIN") {

            details = `
                <div class="detail-grid">

                    <div>
                        <small>Company / LLP</small>
                        <strong>Limited Liability Partnership</strong>
                    </div>

                    <div>
                        <small>Standard LLPIN</small>
                        <strong>${item.normalized}</strong>
                    </div>

                    <div>
                        <small>Listing / State / Year</small>
                        <strong>Not encoded in LLPIN</strong>
                    </div>

                </div>
            `;

        } else {

            details = `
                <div class="error-list">
                    ${item.errors.map(error =>
                        `<p>• ${escapeHTML(error)}</p>`
                    ).join("")}
                </div>
            `;

        }


        return `

            <article class="result-card ${statusClass}">

                <div class="result-top">

                    <div>
                        <strong class="result-number">
                            ${escapeHTML(item.original)}
                        </strong>

                        <small class="result-type">
                            ${escapeHTML(item.type)}
                        </small>
                    </div>

                    <span class="result-badge ${statusClass}">
                        ${statusText}
                    </span>

                </div>

                ${details}

            </article>

        `;

    }).join("");

}


// 8. PROTECT HTML OUTPUT

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// 9. VALIDATE BUTTON

validateBtn.addEventListener("click", function() {

    const input = cinInput.value;

    // Split the input into individual lines
    const entries = input
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(item => item.length > 0);


    // Handle empty input
    if (entries.length === 0) {

        results.innerHTML = `
            <div class="empty-state">
                <h3>No numbers entered</h3>
                <p>Please enter at least one CIN or LLPIN.</p>
            </div>
        `;

        totalCount.textContent = 0;
        validCount.textContent = 0;
        invalidCount.textContent = 0;

        return;
    }


    // Validate every entry
    const validationData = entries.map(validateEntry);

    displayResults(validationData);

});


// 10. LOAD SAMPLE BUTTON

sampleBtn.addEventListener("click", function() {

    cinInput.value = [
        "L17110MH1973PLC019786",
        "AAA-1234",
        "U12345DL2020PTC123456",
        "INVALID123",
        "U12345TN2020PLC123456"
    ].join("\n");

    updateLineCount();

});


// 11. CLEAR BUTTON

clearBtn.addEventListener("click", function() {

    cinInput.value = "";

    results.innerHTML = `
        <div class="empty-state">
            <h3>Your results will appear here</h3>
            <p>Enter a CIN or LLPIN above and click Validate Numbers.</p>
        </div>
    `;

    totalCount.textContent = 0;
    validCount.textContent = 0;
    invalidCount.textContent = 0;

    updateLineCount();

});


// 12. INPUT LINE COUNTER

function updateLineCount() {

    const count = cinInput.value
        .split(/\r?\n/)
        .filter(item => item.trim().length > 0)
        .length;

    lineCount.textContent =
        `${count} ${count === 1 ? "entry" : "entries"}`;

}

cinInput.addEventListener("input", updateLineCount);


// INITIAL MESSAGE

console.log("FileSure validation engine loaded successfully.");

```

Save using `Ctrl + S`.

## **4. Add result-card styling**

Our JavaScript creates result cards dynamically. We need CSS to make them look professional.

Open `style.css`, go to the very bottom, and add this code. **Don't delete your existing CSS.**

```css

/* INDIVIDUAL RESULT CARDS */

.result-card {
    background: white;
    border: 1px solid #eae5ee;
    border-radius: 12px;
    padding: 22px;
    margin-bottom: 15px;
}

.result-card.valid {
    border-left: 4px solid #22a06b;
}

.result-card.invalid {
    border-left: 4px solid #d34e56;
}

.result-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 18px;
}

.result-number {
    display: block;
    font-family: Consolas, monospace;
    font-size: 15px;
    overflow-wrap: anywhere;
}

.result-type {
    color: #898391;
    font-size: 11px;
}

.result-badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: bold;
}

.result-badge.valid {
    color: #168b59;
    background: #e8f6ee;
}

.result-badge.invalid {
    color: #c33f4b;
    background: #fcebed;
}


/* DECODED INFORMATION */

.detail-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}

.detail-grid div {
    background: #f8f7fa;
    padding: 13px;
    border-radius: 8px;
    min-width: 0;
}

.detail-grid small {
    display: block;
    color: #898391;
    font-size: 11px;
    margin-bottom: 5px;
}

.detail-grid strong {
    display: block;
    font-size: 13px;
    overflow-wrap: anywhere;
}


/* ERROR MESSAGES */

.error-list {
    background: #fff5f5;
    border-radius: 8px;
    padding: 13px 16px;
}

.error-list p {
    color: #b83d48;
    font-size: 13px;
    margin: 5px 0;
}


/* MOBILE RESULT CARDS */

@media (max-width: 500px) {

    .result-card {
        padding: 16px;
    }

    .detail-grid {
        grid-template-columns: 1fr;
    }

    .result-number {
        font-size: 12px;
    }
}

```

Save all your files.

## **5. Understand every part of your JavaScript**

This is what I want you to learn for your interview.

### **Part 1 – Getting HTML elements**

```javascript
const cinInput = document.getElementById("cinInput");
```

Explanation:

- `const` creates a variable whose reference cannot be reassigned.
- `cinInput` is the variable name.
- `document` represents the current webpage.
- `getElementById()` finds an HTML element using its ID.

We use the same method to access our buttons, result section and summary cards.

### **Part 2 – State code database**

```javascript
const stateCodes = {
    TN: "Tamil Nadu",
    MH: "Maharashtra",
    DL: "Delhi"
};
```

This is a JavaScript object.

It stores information as key-value pairs.

For example:

- Key = TN
- Value = Tamil Nadu

When someone enters a CIN containing TN, our program can identify Tamil Nadu.

We use a similar object for company types.

### **Part 3 – CIN validation**

```javascript
function validateCIN(cin) {
```

A function is a reusable block of code.

Here, `cin` is the input received by the function.

```javascript
if (cin.length !== 21)
```

This checks whether the CIN contains exactly 21 characters.

- `if` means condition.
- `.length` gives the number of characters.
- `!==` means not equal in value or type.

```javascript
cin.slice(1, 6);
```

`slice()` extracts a portion of a string.

JavaScript starts counting from zero.

| Code            | Characters extracted |
| --------------- | -------------------- |
| `slice(1, 6)`   | Positions 2–6        |
| `slice(6, 8)`   | Positions 7–8        |
| `slice(8, 12)`  | Positions 9–12       |
| `slice(12, 15)` | Positions 13–15      |
| `slice(15, 21)` | Positions 16–21      |

### **Part 4 – Regular expressions**

This is particularly important.

```javascript
/^\d{5}$/.test(industryCode)
```

This checks whether the industry code contains exactly five digits.

| Symbol    | Meaning                            |
| --------- | ---------------------------------- |
| `^`       | Beginning of text                  |
| `\d`      | Any digit from 0–9                 |
| `{5}`     | Exactly five times                 |
| `$`       | End of text                        |
| `.test()` | Checks whether the pattern matches |

Another example:

```javascript
/^[A-Z]{3}\d{4}$/.test(llpin)
```

This checks three uppercase letters followed by four digits.

### **Part 5 – Returning results**

```javascript
return {
    valid: true,
    type: "CIN",
    year: year
};
```

This returns an object containing the validation result.

We can later access its values using:

```javascript
item.valid
item.type
item.year
```

### **Part 6 – Event listeners**

```javascript
validateBtn.addEventListener("click", function() {
```

This tells JavaScript:

"When the user clicks the Validate button, execute this function."

Similarly, the sample button loads sample numbers and the clear button resets the website.

### **Part 7 – Splitting multiple inputs**

```javascript
const entries = input
    .split(/\r?\n/)
    .map(item => item.trim())
    .filter(item => item.length > 0);
```

This is one of the most important sections.

- `split()` separates the input into lines.
- `map()` processes each line.
- `trim()` removes unnecessary spaces at the beginning and end.
- `filter()` removes empty lines.

### **Part 8 – Displaying results**

```javascript
results.innerHTML = ...
```

This inserts the generated result cards into the HTML page.

We use template literals (backticks) to create HTML dynamically.

We also use `escapeHTML()` to prevent user-entered text from being interpreted as HTML code.

## **6. Important correction to the state-code database**

The MCA's published state abbreviation table uses `CG` for Chhattisgarh and `TS` for Telangana. Older CIN records can also contain historical codes.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.mca.gov.in\&sz=32)

mca.gov.in+1



In your `stateCodes` object, add these entries:

```javascript
CG: "Chhattisgarh",
DH: "Dadra and Nagar Haveli",
TG: "Telangana (legacy code)",
```

Keep `TS` for Telangana too.

This will make your state validation more reliable. We can expand and refine the historical mappings during testing.

## **7. Test your project now**

Open your website in Chrome.

### **Test 1 – Load sample data**

Click **Load Sample**.

It should insert five entries:

```plaintext
L17110MH1973PLC019786
AAA-1234
U12345DL2020PTC123456
INVALID123
U12345TN2020PLC123456
```

Now click **Validate Numbers**.

**Expected result**

# **5**

Total

# **4**

Valid formats

# **1**

Invalid formats

| Input                 | Expected           |
| --------------------- | ------------------ |
| L17110MH1973PLC019786 | Valid CIN format   |
| AAA-1234              | Valid LLPIN format |
| U12345DL2020PTC123456 | Valid CIN format   |
| INVALID123            | Invalid            |
| U12345TN2020PLC123456 | Valid CIN format   |

These are format-test examples, not confirmation that all five identifiers belong to real registered entities.

### **Test 2 – Try your own inputs**

```plaintext
U12345MH2020PTC123456
ABC-1234
U12345XX2020PTC123456
U12345TN2020PTC12345
```

Expected:

- First: valid format.
- Second: valid format.
- Third: invalid state code.
- Fourth: incorrect character count.

### **Test 3 – Check empty input**

1. Click Clear.
2. Click Validate Numbers without entering anything.

It should display "No numbers entered".

## **8. What you have completed**