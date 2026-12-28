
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

const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

let lastResults = [];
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
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OR: "Odisha",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TG: "Telangana",
    TR: "Tripura",
    UP: "Uttar Pradesh",
    UT: "Uttarakhand",
    WB: "West Bengal"

};



// 3. COMPANY TYPE DATABASE


const companyTypes = {

    GOI: "Union Government Company",

    SGC: "State Government Company",

    PLC: "Public Limited Indian Non-Government Company",

    PTC: "Private Limited Indian Non-Government Company",

    FLC: "Public Limited Foreign Company",

    FTC: "Private Limited Foreign Company",

    ULL: "Unlimited Liability Public Company",

    ULT: "Unlimited Liability Private Company",

    GAP: "Guarantee and Association Public Company",

    GAT: "Guarantee and Association Private Company",

    NPL: "Section 25 / Not-for-Profit Company (legacy code)"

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

${item.duplicate ? `
    <div class="duplicate-note">
        This number has already been entered above.
    </div>
` : ""}

${item.warnings && item.warnings.length > 0 ? `
    <div class="warning-note">
        ${item.warnings.map(warning =>
            `<p>⚠ ${escapeHTML(warning)}</p>`
        ).join("")}
    </div>
` : ""}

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
    lastResults = validationData;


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

// Convert results into readable text
function createTextReport(data) {
  return data.map((item, index) => {
    const status = item.valid ? "VALID" : "INVALID";

    const details = [
      `Entry: ${item.original || item.value || ""}`,
      `Type: ${item.type || "Unknown"}`,
      `Status: ${status}`,
      `Listing: ${item.listingStatus || "Not available"}`,
      `State: ${item.state || "Not available"}`,
      `Year: ${item.year || "Not available"}`,
      `Company Type: ${item.companyType || item.typeName || "Not available"}`,
      `Errors: ${(item.errors || []).join("; ")}`,
      `Warnings: ${(item.warnings || []).join("; ")}`,
      `Duplicate: ${item.duplicate ? "Yes" : "No"}`
    ];

    return `${index + 1}. ${details.join("\n")}`;
  }).join("\n\n");
}


// Copy Results button
copyBtn.addEventListener("click", async function () {
  if (lastResults.length === 0) {
    alert("Please validate some CINs or LLPINs first.");
    return;
  }

  const report = createTextReport(lastResults);

  try {
    await navigator.clipboard.writeText(report);
    alert("Results copied successfully!");
  } catch (error) {
    alert("Unable to copy. Please try using your browser's copy permissions.");
  }
});


// Escape values safely for CSV
function escapeCSV(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}


// Download CSV button
downloadBtn.addEventListener("click", function () {
  if (lastResults.length === 0) {
    alert("Please validate some CINs or LLPINs first.");
    return;
  }

  const headers = [
    "Original Entry",
    "Type",
    "Status",
    "Listing Indicator",
    "State",
    "Year",
    "Company Type",
    "Industry Code",
    "Registration Number",
    "Normalized LLPIN",
    "Errors",
    "Warnings",
    "Duplicate"
  ];

  const rows = lastResults.map(item => [
    item.original || item.value || "",
    item.type || "Unknown",
    item.valid ? "Valid" : "Invalid",
    item.listingStatus || "",
    item.state || "",
    item.year || "",
    item.companyType || item.typeName || "",
    item.industryCode || "",
    item.registrationNumber || "",
    item.normalized || "",
    (item.errors || []).join("; "),
    (item.warnings || []).join("; "),
    item.duplicate ? "Yes" : "No"
  ]);

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map(row => row.map(escapeCSV).join(","))
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "FileSure_Validation_Results.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
});