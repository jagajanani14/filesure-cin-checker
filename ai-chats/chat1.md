Guide me in making this project completely
Absolutely! We'll build this FileSure CIN Checker project completely, step by step, from an empty folder to a finished, deployed website that you can confidently demonstrate in your FileSure interview.

I will guide you like a beginner. You don't need to know everything beforehand. We'll build it together, understand the code, test it, and prepare your project submission.

Your FileSure take-home assignment

3-hour project target
CIN Checker
A professional Indian company and LLP identification number validator.

Company Check - Search and Confirm Company Registration Details | LegAn
What we will build

Paste multiple CINs and LLPINs, one per line.

Identify valid and invalid numbers.

Explain exactly why an entry is invalid.

Identify Company or LLP.

Display listed or unlisted status.

Extract state and incorporation year.

Identify company category.

Handle empty input, duplicates and very long input.

Work beautifully on mobile and desktop.

1. Technology we will use
For this assignment, I recommend:

Technology

Purpose

HTML

Website structure

CSS

Professional design

JavaScript

Validation and processing

GitHub

Store your source code

Vercel

Deploy your website free

Why this combination?

You can complete the project without spending time setting up a backend or database. The validation logic can run directly in the browser.

We will use AI to help write code, but you will understand and verify what each part does. This is especially important because FileSure explicitly evaluates how you use AI and whether you understand your project.

2. Our complete development roadmap
Understand CIN and LLPIN formats

Learn the structure of both identification numbers and their validation rules.

Set up the project

Install or open VS Code and create the required files.

Build the website design

Create the input area, buttons, result cards and responsive layout.

Implement CIN validation

Validate the 21-character CIN and explain errors.

Implement LLPIN validation

Validate LLP identification numbers.

Extract company information

State, year, listing status and company type.

Test thoroughly

Valid inputs, invalid inputs, multiple entries, empty inputs and edge cases.

Deploy the website

Publish it using Vercel.

Prepare submission

Public GitHub repository, AI chat exports, live link and demonstration video.

Prepare for the next round

Practice explaining the code and making live changes using AI.

3. First understand the CIN and LLPIN formats
This is the most important part because the entire project depends on these rules.

A. CIN – Corporate Identity Number
A CIN contains exactly 21 characters.

Example:

U74140DL2020PTC123456
U

Listing status

74140

Industry code

DL

State code

2020

Incorporation year

PTC

Company type

123456

Registration number

Illustrative example showing the six CIN components.
Position

Length

Meaning

1

1

L = Listed, U = Unlisted

2–6

5

Industry code

7–8

2

State code

9–12

4

Incorporation year

13–15

3

Company type

16–21

6

Registration number

Source: Ministry of Statistics and Programme Implementation's CIN structure guide and MCA data documentation. 

MoSPI
+1

B. LLPIN – Limited Liability Partnership Identification Number
Example:

AAA-1234
AAA = Three letters.

1234 = Four digits.

The hyphen is a display separator.

LLPIN does not encode state, incorporation year or listing status.

Important: We must not try to extract information from an LLPIN that its characters do not contain. 

CS Pratik K Shah
+1

C. Company type codes
We will initially support common codes:

Code

Meaning

PTC

Private company

PLC

Public company

OPC

One Person Company

GOI

Union Government company

SGC

State Government company

FLC

Foreign public company

FTC

Foreign private company

We will also handle unknown codes gracefully instead of inventing their meaning. 

MoSPI
+1

One important technical distinction: A structurally valid CIN is not necessarily a real, currently active company. Without checking MCA records, we can validate its format and decode its fields, but cannot guarantee its actual registration or current listing status.

4. Let's create your project
We will use VS Code and create this folder structure:

filesure-cin-checker

 index.html

HTML
 style.css

CSS
 script.js

JavaScript
 README.md

 ai-chats

AI conversation exports

5. Your first task – project setup
Follow these steps:

Open VS Code.

Select File → Open Folder.

Create a folder named filesure-cin-checker.

Inside it, create these three files:

index.html

style.css

script.js

Open the folder and make sure all three files are visible.

Don't start writing code yet. We'll create each file together and understand what it does.

6. How we will make this stand out
I want the final website to look like a real FileSure product, not a basic college assignment.

Our design will include:

Professional purple and white theme.

Clean heading and short instructions.

Large input area with sample CIN/LLPIN option.

Validate button and clear button.

Summary showing total, valid and invalid entries.

Individual result cards with decoded information.

Clear error messages.

Copy results and download CSV.

Mobile-responsive design.

We will also prepare genuine examples and test cases so that you can demonstrate the project confidently.

7. Submission checklist
According to your assignment screenshots, these are compulsory:


Live website link accessible without login.

Public GitHub repository containing all code.

Full AI conversations as Markdown files inside ai-chats.

Links to your AI conversations.

Approximately 5-minute demonstration video (maximum 10 minutes).
Your deadline shown in the assignment is 29 December, 11:59 PM IST. Prioritise getting a working, tested website deployed before polishing optional features.

Let's start!
Tell me your current setup.

Are you using:


Laptop / PC

Mobile only
Do you have VS Code installed?


Yes

No
We'll work on one step at a time. I won't just give you code; I'll teach you what it does so you can answer FileSure's technical questions and handle their live coding round.

My setup: laptop. VS Code installed: yes. Start guiding me through the FileSure CIN Checker project step by step.
Perfect! Since you have a laptop and VS Code, we'll build the project directly on your laptop.

We'll use HTML + CSS + JavaScript. I'll guide you file by file, including where to paste the code, how to run it and how to check whether it works.

Step 1 – Create your project
1. Create a folder
Open VS Code.

Click File → Open Folder.

Create a new folder named:

filesure-cin-checker

4. Select that folder and open it.

2. Create three files
In the left Explorer panel, right-click your folder and select New File.

Create these files:

filesure-cin-checker

 index.html

Create first
 style.css

 script.js

3. Add your first HTML code
Open index.html and paste this:


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Validate and decode Indian CIN and LLPIN numbers.">
    <title>CIN Checker | FileSure</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>FileSure</h1>
        <p>CIN & LLPIN Checker</p>
    </header>

    <main>
        <h2>Company identification, simplified.</h2>
        <p>Validate and decode Indian company and LLP identification numbers.</p>

        <textarea
            id="cinInput"
            placeholder="Enter CIN or LLPIN, one per line..."
            rows="8"
        ></textarea>

        <button id="validateBtn">Validate Numbers</button>
        <button id="clearBtn">Clear</button>

        <section id="results"></section>
    </main>

    <script src="script.js"></script>
</body>
</html>

Press Ctrl + S to save.

4. Connect the files
Open style.css and paste:


* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f7f6fa;
    color: #252337;
}

header {
    background: white;
    padding: 20px 8%;
    border-bottom: 1px solid #e8e5ed;
}

header h1 {
    color: #9853ae;
    margin: 0;
}

main {
    max-width: 850px;
    margin: 50px auto;
    padding: 25px;
}

textarea {
    width: 100%;
    padding: 16px;
    margin: 20px 0;
    border: 1px solid #d8d2df;
    border-radius: 10px;
    font: inherit;
    resize: vertical;
}

button {
    padding: 13px 22px;
    border: none;
    border-radius: 8px;
    background: #9853ae;
    color: white;
    cursor: pointer;
    font-size: 15px;
}

#clearBtn {
    background: #e8e3eb;
    color: #333;
}

#results {
    margin-top: 25px;
}

@media (max-width: 600px) {
    main {
        margin: 20px auto;
        padding: 18px;
    }
}

Now open script.js and paste:


console.log("FileSure CIN Checker is ready!");

Save all three files.

5. Run your website
The easiest method:

Open Extensions in VS Code.

Search for Live Server by Ritwick Dey.

Install it.

Right-click index.html.

Select Open with Live Server.

Your website should open in Chrome.

How to See HTML/CSS/JS Changes in Real-Time (VS CODE)
Step 1 completion check
Tick each task after completing it.


Created filesure-cin-checker folder

Created all three files

Pasted and saved the code

Opened the website in Chrome
4/4 completed

What comes next: We'll design the actual professional FileSure interface first, then implement the CIN and LLPIN validation logic.

Don't rush ahead. Complete this first step and tell me if you face any error.

Step 1 completed. My project folder and three files are created, and the website is running. Teach me Step 2.
Great! Step 1 is complete. Now we'll focus on making your website look like a professional SaaS product that could genuinely belong to FileSure.

Step 2 – Build the professional website design
Design development HTML + CSS

1. What we are going to create
Our website will have five main sections:

FILESURE
Free tool
Know your company. Decode every CIN.
Instantly validate and understand Indian company and LLP identification numbers.

Enter your identification numbers

U74140DL2020PTC123456

AAA-1234

Validate numbers →

02
Total
01
Valid
01
Invalid
Design direction: clean, premium, purple-and-white interface. This is a visual concept, not the functioning website yet.
The actual website will have:

Navigation bar.

Hero section.

CIN/LLPIN input area.

Validate and sample buttons.

Results summary and individual result cards.

2. Update index.html
Open index.html.

Select all the existing code, delete it and paste this complete code.


<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="description"
        content="Validate and decode Indian CIN and LLPIN numbers instantly.">

    <title>CIN Checker | FileSure</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <!-- Navigation -->
    <nav class="navbar">
        <div class="logo">
            FILE<span>SURE</span>
        </div>

        <div class="nav-right">
            <span class="nav-label">CIN Checker</span>
            <span class="status-dot"></span>
            <span class="status-text">Free Tool</span>
        </div>
    </nav>


    <!-- Main Container -->
    <main class="container">

        <!-- Hero Section -->
        <section class="hero">

            <div class="tag">
                COMPANY INTELLIGENCE TOOL
            </div>

            <h1>
                Know your company.<br>
                <span>Decode every CIN.</span>
            </h1>

            <p>
                Instantly validate and understand Indian company
                and LLP identification numbers. Get clear,
                structured information in seconds.
            </p>

        </section>


        <!-- Input Section -->
        <section class="input-card">

            <div class="section-heading">
                <div>
                    <h2>Check your CIN or LLPIN</h2>
                    <p>Enter one or multiple identification numbers.</p>
                </div>

                <span class="input-label">BULK VALIDATION</span>
            </div>


            <label for="cinInput">
                Identification numbers
            </label>

            <textarea
                id="cinInput"
                placeholder="Example:

L17110MH1973PLC019786
AAA-1234

Enter one number per line..."
                rows="7"
                spellcheck="false"
            ></textarea>


            <div class="input-footer">
                <span>One number per line</span>
                <span id="lineCount">0 entries</span>
            </div>


            <div class="button-group">

                <button id="validateBtn" class="primary-btn">
                    Validate Numbers
                    <span>→</span>
                </button>

                <button id="sampleBtn" class="secondary-btn">
                    Load Sample
                </button>

                <button id="clearBtn" class="clear-btn">
                    Clear
                </button>

            </div>

            <div class="privacy-note">
                <span>✓</span>
                Validation happens directly in your browser.
            </div>

        </section>


        <!-- Results Section -->
        <section class="results-section">

            <div class="results-heading">
                <div>
                    <h2>Validation Results</h2>
                    <p>Detailed information about your entries.</p>
                </div>
            </div>


            <!-- Summary Cards -->
            <div class="summary-grid">

                <div class="summary-card">
                    <span class="summary-label">TOTAL ENTRIES</span>
                    <h3 id="totalCount">0</h3>
                    <p>Numbers submitted</p>
                </div>

                <div class="summary-card valid-card">
                    <span class="summary-label">VALID</span>
                    <h3 id="validCount">0</h3>
                    <p>Correct formats</p>
                </div>

                <div class="summary-card invalid-card">
                    <span class="summary-label">INVALID</span>
                    <h3 id="invalidCount">0</h3>
                    <p>Need attention</p>
                </div>

            </div>


            <!-- Individual Results -->
            <div id="results" class="result-list">

                <div class="empty-state">
                    <div class="empty-icon">⌕</div>

                    <h3>Your results will appear here</h3>

                    <p>
                        Enter a CIN or LLPIN above and click
                        Validate Numbers to see the details.
                    </p>
                </div>

            </div>

        </section>


        <!-- Footer -->
        <footer>
            <div class="footer-logo">FILESURE</div>

            <p>
                Company identification, made simple.
            </p>

            <span>© 2026 FileSure CIN Checker. Built as a take-home project.</span>
        </footer>

    </main>


    <script src="script.js"></script>

</body>
</html>

Save using Ctrl + S.

3. Update style.css
Now open style.css.

Delete the previous code and paste this:


/* GLOBAL SETTINGS */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f8f7fa;
    color: #252337;
    line-height: 1.6;
}


/* NAVIGATION */

.navbar {
    background: #ffffff;
    height: 76px;
    padding: 0 8%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #ebe7ef;
}

.logo {
    font-size: 27px;
    font-weight: 800;
    color: #9853ae;
    letter-spacing: -1px;
}

.logo span {
    color: #292338;
}

.nav-right {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
}

.nav-label {
    font-weight: 600;
}

.status-dot {
    height: 8px;
    width: 8px;
    background: #22a06b;
    border-radius: 50%;
}

.status-text {
    color: #22a06b;
    font-weight: 600;
}


/* MAIN CONTAINER */

.container {
    max-width: 1050px;
    margin: auto;
    padding: 45px 25px;
}


/* HERO SECTION */

.hero {
    text-align: center;
    margin-bottom: 38px;
}

.tag {
    display: inline-block;
    background: #f0e5f5;
    color: #9853ae;
    padding: 7px 15px;
    border-radius: 30px;
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1px;
    margin-bottom: 18px;
}

.hero h1 {
    font-size: 43px;
    line-height: 1.2;
    margin-bottom: 15px;
    letter-spacing: -1.5px;
}

.hero h1 span {
    color: #9853ae;
}

.hero p {
    color: #777282;
    max-width: 620px;
    margin: auto;
    font-size: 15px;
}


/* INPUT CARD */

.input-card {
    background: #ffffff;
    padding: 30px;
    border: 1px solid #eae5ee;
    border-radius: 15px;
    box-shadow: 0 8px 30px rgba(40, 25, 55, 0.04);
}

.section-heading,
.results-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 25px;
}

.section-heading h2,
.results-heading h2 {
    font-size: 21px;
}

.section-heading p,
.results-heading p {
    color: #85808f;
    font-size: 13px;
    margin-top: 4px;
}

.input-label {
    color: #9853ae;
    background: #f7eff9;
    padding: 7px 10px;
    border-radius: 5px;
    font-size: 10px;
    font-weight: bold;
    white-space: nowrap;
}

label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 9px;
}


/* TEXTAREA */

textarea {
    width: 100%;
    min-height: 175px;
    padding: 17px;
    border: 1px solid #ddd6e5;
    border-radius: 9px;
    font-family: Consolas, monospace;
    font-size: 14px;
    line-height: 1.8;
    resize: vertical;
    outline: none;
    background: #fdfcfe;
    color: #292338;
    transition: 0.2s;
}

textarea:focus {
    border-color: #9853ae;
    box-shadow: 0 0 0 3px rgba(152, 83, 174, 0.10);
}

textarea::placeholder {
    color: #aaa3b2;
}


/* INPUT FOOTER */

.input-footer {
    display: flex;
    justify-content: space-between;
    color: #9993a1;
    font-size: 12px;
    margin-top: 9px;
}


/* BUTTONS */

.button-group {
    display: flex;
    gap: 12px;
    margin-top: 22px;
    flex-wrap: wrap;
}

button {
    padding: 13px 19px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
}

.primary-btn {
    background: #9853ae;
    color: white;
    border: 1px solid #9853ae;
    flex: 1;
}

.primary-btn:hover {
    background: #804296;
}

.secondary-btn {
    background: #f2eaf5;
    color: #88499d;
    border: 1px solid #eadbed;
}

.clear-btn {
    background: white;
    color: #66616e;
    border: 1px solid #ddd7e3;
}

.secondary-btn:hover,
.clear-btn:hover {
    transform: translateY(-1px);
}

.privacy-note {
    margin-top: 18px;
    color: #898391;
    font-size: 12px;
}

.privacy-note span {
    color: #22a06b;
    font-weight: bold;
    margin-right: 5px;
}


/* RESULTS */

.results-section {
    margin-top: 45px;
}

.results-heading {
    margin-bottom: 18px;
}

.summary-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.summary-card {
    background: white;
    padding: 20px;
    border: 1px solid #eae5ee;
    border-radius: 11px;
}

.summary-label {
    color: #88818f;
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 0.5px;
}

.summary-card h3 {
    font-size: 30px;
    margin-top: 8px;
}

.summary-card p {
    color: #9993a1;
    font-size: 12px;
}

.valid-card h3 {
    color: #168b59;
}

.invalid-card h3 {
    color: #d34e56;
}


/* EMPTY STATE */

.result-list {
    margin-top: 20px;
}

.empty-state {
    text-align: center;
    padding: 45px 20px;
    background: white;
    border: 1px dashed #dcd5e4;
    border-radius: 12px;
}

.empty-icon {
    font-size: 42px;
    color: #9853ae;
}

.empty-state h3 {
    font-size: 17px;
    margin: 10px 0;
}

.empty-state p {
    color: #898391;
    font-size: 13px;
    max-width: 450px;
    margin: auto;
}


/* FOOTER */

footer {
    margin-top: 65px;
    text-align: center;
    border-top: 1px solid #eae5ee;
    padding: 30px 10px;
}

.footer-logo {
    color: #9853ae;
    font-size: 21px;
    font-weight: 800;
}

footer p {
    color: #777282;
    font-size: 13px;
    margin: 5px 0 15px;
}

footer span {
    color: #a39daa;
    font-size: 11px;
}


/* MOBILE RESPONSIVENESS */

@media (max-width: 650px) {

    .navbar {
        height: 65px;
        padding: 0 18px;
    }

    .logo {
        font-size: 23px;
    }

    .container {
        padding: 35px 16px;
    }

    .hero h1 {
        font-size: 32px;
    }

    .hero p {
        font-size: 13px;
    }

    .input-card {
        padding: 20px 16px;
    }

    .section-heading {
        align-items: flex-start;
        flex-direction: column;
    }

    .summary-grid {
        grid-template-columns: 1fr;
    }

    .button-group {
        flex-direction: column;
    }

    .button-group button {
        width: 100%;
    }

    .nav-label {
        display: none;
    }

    .results-heading h2 {
        font-size: 19px;
    }
}

Save it.

4. Check your website
Your Live Server browser should automatically refresh.

You should now see:

FileSure navigation at the top.

Large purple heading.

White input card.

Three summary cards.

Empty results message.

Footer.

KYB Business Verification | AI-OCR - Tecalis
5. Understand what you just built
Before proceeding, understand these five concepts:

Code

What it does

<nav>

Creates navigation

<section>

Divides website into sections

<textarea>

Accepts multiple numbers

class

Connects HTML elements to CSS

id

Identifies a particular HTML element for JavaScript

For example:

<textarea id="cinInput"></textarea>

Later, JavaScript will access it using:

document.getElementById("cinInput");

This is how our website will receive the user's input.

Step 2 completion check
Complete these four tasks:


Replaced index.html with the new design

Replaced style.css with the new styling

Saved both files using Ctrl + S

Checked the website in Chrome and confirmed the layout
4 of 4 completed

Coming in Step 3: This is where the actual project starts becoming functional. We'll write JavaScript to read multiple numbers, identify CIN versus LLPIN, check their formats, and display accurate error messages.

One important thing: don't simply copy code and move forward. I want you to understand every function because FileSure may ask you to modify your own project live during the next interview round.

Step 2 completed. My FileSure website design is displaying correctly. Start Step 3: implement CIN and LLPIN validation in JavaScript, explaining every line.
Excellent! Now we are reaching the most important part of your FileSure assignment: the actual validation engine.

Until now, we have created the website's appearance. In Step 3, we'll make it understand what users enter.

By the end of this step, your website will:

Read multiple CINs and LLPINs.

Automatically identify the type of number.

Check whether the format is correct.

Identify the exact formatting error.

Display valid and invalid counts.

Show individual validation results.

Important: We are building a format validator first. A correctly formatted CIN does not automatically prove that the company exists in MCA records.

Step 3 – JavaScript validation engine
1. Understand the logic before coding
Imagine someone enters:

L17110MH1973PLC019786
AAA-1234
INVALID123
Our JavaScript should process each line separately.

How our validation engine works

User enters numbers

Split input into individual lines

Identify CIN or LLPIN

Valid format

Show decoded details

Invalid format

Show exact error

Display results on website

2. Open script.js
We will write our validation code in separate functions. This makes the project easier to understand, test and modify during the interview.

First, select everything inside script.js and delete it.

Paste the following complete code.

3. Complete JavaScript code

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

Save using Ctrl + S.

4. Add result-card styling
Our JavaScript creates result cards dynamically. We need CSS to make them look professional.

Open style.css, go to the very bottom, and add this code. Don't delete your existing CSS.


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

Save all your files.

5. Understand every part of your JavaScript
This is what I want you to learn for your interview.

Part 1 – Getting HTML elements
const cinInput = document.getElementById("cinInput");

Explanation:

const creates a variable whose reference cannot be reassigned.

cinInput is the variable name.

document represents the current webpage.

getElementById() finds an HTML element using its ID.

We use the same method to access our buttons, result section and summary cards.

Part 2 – State code database
const stateCodes = {
    TN: "Tamil Nadu",
    MH: "Maharashtra",
    DL: "Delhi"
};

This is a JavaScript object.

It stores information as key-value pairs.

For example:

Key = TN

Value = Tamil Nadu

When someone enters a CIN containing TN, our program can identify Tamil Nadu.

We use a similar object for company types.

Part 3 – CIN validation
function validateCIN(cin) {

A function is a reusable block of code.

Here, cin is the input received by the function.

if (cin.length !== 21)

This checks whether the CIN contains exactly 21 characters.

if means condition.

.length gives the number of characters.

!== means not equal in value or type.

cin.slice(1, 6);

slice() extracts a portion of a string.

JavaScript starts counting from zero.

Code

Characters extracted

slice(1, 6)

Positions 2–6

slice(6, 8)

Positions 7–8

slice(8, 12)

Positions 9–12

slice(12, 15)

Positions 13–15

slice(15, 21)

Positions 16–21

Part 4 – Regular expressions
This is particularly important.

/^\d{5}$/.test(industryCode)

This checks whether the industry code contains exactly five digits.

Symbol

Meaning

^

Beginning of text

\d

Any digit from 0–9

{5}

Exactly five times

$

End of text

.test()

Checks whether the pattern matches

Another example:

/^[A-Z]{3}\d{4}$/.test(llpin)

This checks three uppercase letters followed by four digits.

Part 5 – Returning results
return {
    valid: true,
    type: "CIN",
    year: year
};

This returns an object containing the validation result.

We can later access its values using:

item.valid
item.type
item.year

Part 6 – Event listeners
validateBtn.addEventListener("click", function() {

This tells JavaScript:

"When the user clicks the Validate button, execute this function."

Similarly, the sample button loads sample numbers and the clear button resets the website.

Part 7 – Splitting multiple inputs
const entries = input
    .split(/\r?\n/)
    .map(item => item.trim())
    .filter(item => item.length > 0);

This is one of the most important sections.

split() separates the input into lines.

map() processes each line.

trim() removes unnecessary spaces at the beginning and end.

filter() removes empty lines.

Part 8 – Displaying results
results.innerHTML = ...

This inserts the generated result cards into the HTML page.

We use template literals (backticks) to create HTML dynamically.

We also use escapeHTML() to prevent user-entered text from being interpreted as HTML code.

6. Important correction to the state-code database
The MCA's published state abbreviation table uses CG for Chhattisgarh and TS for Telangana. Older CIN records can also contain historical codes. 

mca.gov.in
+1

In your stateCodes object, add these entries:

CG: "Chhattisgarh",
DH: "Dadra and Nagar Haveli",
TG: "Telangana (legacy code)",

Keep TS for Telangana too.

This will make your state validation more reliable. We can expand and refine the historical mappings during testing.

7. Test your project now
Open your website in Chrome.

Test 1 – Load sample data
Click Load Sample.

It should insert five entries:

L17110MH1973PLC019786
AAA-1234
U12345DL2020PTC123456
INVALID123
U12345TN2020PLC123456
Now click Validate Numbers.

Expected result

5
Total
4
Valid formats
1
Invalid formats
Input

Expected

L17110MH1973PLC019786

Valid CIN format

AAA-1234

Valid LLPIN format

U12345DL2020PTC123456

Valid CIN format

INVALID123

Invalid

U12345TN2020PLC123456

Valid CIN format

These are format-test examples, not confirmation that all five identifiers belong to real registered entities.

Test 2 – Try your own inputs
U12345MH2020PTC123456
ABC-1234
U12345XX2020PTC123456
U12345TN2020PTC12345
Expected:

First: valid format.

Second: valid format.

Third: invalid state code.

Fourth: incorrect character count.

Test 3 – Check empty input
Click Clear.

Click Validate Numbers without entering anything.

It should display "No numbers entered".

8. What you have completed
Development progress

3 of 9 stages
Step 1 – Project setup
Step 2 – Website design
Step 3 – Validation engine
Step 4 – Improve decoding and error handling
Step 5 – Advanced testing and edge cases
Step 6 – Final UI improvements
Step 7 – GitHub repository
Step 8 – Vercel deployment
Step 9 – AI chat exports and video submission
Your next action
Does your validation engine work?


Yes, all five sample results are correct.

Website works, but some results are incorrect.

I am getting a JavaScript error.
One thing to remember for your FileSure interview: They are not just evaluating whether your website works. They want to see whether you understand why it works, how you guided AI, and whether you can identify and fix mistakes. Keep your AI conversations unedited for the required ai-chats folder.

Useful references for your implementation: MCA CIN structure documentation and FileSure LLPIN documentation.

My Step 3 validation engine works. Continue to Step 4.
Great! Your validation engine is working. Now we'll improve the project from a basic format checker into a more reliable company-information decoder.

Step 4 – Advanced decoding and error handling
Development stage 4 JavaScript

In this step, we'll focus on five improvements:

More accurate CIN company-type decoding.

Better state-code recognition.

Clearer and more precise error messages.

Duplicate-number detection.

Better handling of spaces, lowercase inputs and unusual entries.

Important improvement: We must distinguish between a valid CIN format and verified company information. For example, L is the listing indicator encoded in the CIN, not live confirmation that a company is currently listed on a stock exchange.

1. Correct the company-type database
First, we need to fix an important issue in our previous code.

Some company codes were missing, and OPC should not be treated as a confirmed standard code merely because it looks familiar.

The Ministry of Statistics and Programme Implementation's CIN reference lists these ownership codes. 

MoSPI
+1

Replace your existing companyTypes object with:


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

Notice that we are not assuming every three-letter code has a known meaning. Unknown codes will be reported separately.

2. Improve the state-code database
Replace your existing stateCodes object with:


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

We have used the commonly documented CIN state codes, including TG for Telangana and UT for Uttarakhand. Historical CINs may require additional legacy mappings; we should verify those against actual MCA records before treating an unfamiliar code as definitively invalid. 

CS Pratik K Shah
+1

3. Improve the CIN validation function
Now replace your entire existing validateCIN() function with this version.


function validateCIN(cin) {

    const errors = [];
    const warnings = [];

    // Check total length
    if (cin.length !== 21) {

        return {
            valid: false,
            type: "CIN",
            errors: [
                `Expected 21 characters, but received ${cin.length}.`
            ]
        };

    }


    // Extract all CIN components
    const listingCode = cin[0];

    const industryCode = cin.slice(1, 6);

    const stateCode = cin.slice(6, 8);

    const year = cin.slice(8, 12);

    const typeCode = cin.slice(12, 15);

    const registrationNumber = cin.slice(15, 21);


    // Validate listing indicator
    if (!["L", "U"].includes(listingCode)) {

        errors.push(
            "Invalid listing indicator. Expected L or U."
        );

    }


    // Validate industry code
    if (!/^\d{5}$/.test(industryCode)) {

        errors.push(
            "Industry code must contain exactly 5 digits."
        );

    }


    // Validate state code
    if (!stateCodes[stateCode]) {

        errors.push(
            `Unrecognized state code: ${stateCode}.`
        );

    }


    // Validate incorporation year
    if (!/^\d{4}$/.test(year)) {

        errors.push(
            "Incorporation year must contain 4 digits."
        );

    } else {

        const numericYear = Number(year);

        if (
            numericYear < 1850 ||
            numericYear > new Date().getFullYear()
        ) {

            errors.push(
                `Incorporation year ${year} is outside the accepted range.`
            );

        }

    }


    // Validate company type format
    if (!/^[A-Z]{3}$/.test(typeCode)) {

        errors.push(
            "Company type must contain exactly 3 letters."
        );

    } else if (!companyTypes[typeCode]) {

        warnings.push(
            `Company type code ${typeCode} is not in our reference list. Its meaning could not be decoded.`
        );

    }


    // Validate registration number
    if (!/^\d{6}$/.test(registrationNumber)) {

        errors.push(
            "Registration number must contain exactly 6 digits."
        );

    }


    // Return invalid result if structural errors exist
    if (errors.length > 0) {

        return {
            valid: false,
            type: "CIN",
            errors: errors,
            warnings: warnings
        };

    }


    // Return decoded information
    return {

        valid: true,

        type: "CIN",

        listingStatus:
            listingCode === "L" ? "Listed indicator" : "Unlisted indicator",

        industryCode: industryCode,

        stateCode: stateCode,

        state: stateCodes[stateCode],

        year: year,

        typeCode: typeCode,

        companyType:
            companyTypes[typeCode] || `Unmapped code (${typeCode})`,

        registrationNumber: registrationNumber,

        warnings: warnings

    };

}

What changed?

Previously, an unknown company code made it difficult to distinguish a formatting error from a missing database entry.

Now:

Incorrect character structure = invalid.

Correct three-letter structure but unknown company code = warning.

Known company code = decoded information.

This is a more sensible validation design.

4. Add duplicate detection
Imagine someone enters:

AAA-1234
AAA-1234
BBB-5678
We shouldn't silently ignore the repeated number.

We will mark the second occurrence as a duplicate.

Find this line in your existing Validate button function:

const validationData = entries.map(validateEntry);

Replace it with:


const seen = new Set();

const validationData = entries.map(entry => {

    const item = validateEntry(entry);

    // Normalize input for duplicate comparison
    const key = item.type === "LLPIN"
        ? entry.trim().toUpperCase().replace("-", "")
        : entry.trim().toUpperCase();

    // Check whether it appeared earlier
    item.duplicate = seen.has(key);

    // Store this entry
    seen.add(key);

    return item;

});

Understand Set
Set is a JavaScript data structure that stores unique values.

seen.has(key) checks whether a value already exists.

seen.add(key) adds the value.

This is useful for identifying duplicates efficiently.

5. Display duplicate warnings and decoding warnings
Inside your displayResults() function, find this part:

<div class="result-top">

Immediately after the closing </div> of result-top, add:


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

This will show a warning without incorrectly changing the validation status.

6. Add CSS for warnings
At the bottom of style.css, add:


/* DUPLICATE WARNING */

.duplicate-note {
    background: #fff6e5;
    color: #946313;
    border: 1px solid #f2dfb8;
    padding: 11px 14px;
    border-radius: 7px;
    font-size: 12px;
    margin-bottom: 13px;
}


/* DECODING WARNINGS */

.warning-note {
    background: #fff8e9;
    border: 1px solid #f1e1b8;
    padding: 12px 15px;
    border-radius: 8px;
    margin-bottom: 13px;
}

.warning-note p {
    color: #8b641e;
    font-size: 12px;
    margin: 4px 0;
}

Save all files.

7. Test the improved validation
Now let's test the new features.

Click Load Sample, then Validate Numbers.

Try these additional inputs:

Test A – Duplicate detection

AAA-1234
AAA-1234
BBB-5678
Expected: Second AAA-1234 gets a duplicate warning.

Test B – Lowercase input

aaa-1234
Expected: Recognized as a valid LLPIN format.

Test C – Unknown company type

U12345MH2020XYZ123456
Expected: Valid structure, but an unknown company-type warning.

Test D – Incorrect state

U12345XX2020PTC123456
Expected: Invalid state code.

Test E – Extra spaces

   AAA-1234
Expected: Valid LLPIN format.

8. What you learned in Step 4
These are useful concepts for your technical interview:

Concept

Purpose

JavaScript objects

Store state and company codes

Set

Identify duplicate entries

includes()

Check allowed values

warnings

Report incomplete decoding

map()

Process multiple entries

trim()

Remove unnecessary spaces

Normalization

Compare inputs consistently

9. Project progress
FileSure development

4/9
Steps 1–4 completed (subject to testing)

 Project setup

 Website design

 Validation engine

 Improved decoding and duplicate detection

 Step 5 – Advanced edge-case testing

 Step 6 – Professional finishing

 Step 7 – GitHub

 Step 8 – Deployment

 Step 9 – Submission and demo

A research reference worth keeping: Government CIN ownership-code reference.

Tell me your test results
Did all five tests work correctly?


Yes, all five tests passed.

Some tests failed.

I encountered an error.
Next, we'll make the website handle difficult inputs like 1,000 entries, blank lines, special characters, duplicate values, malformed numbers and extremely long inputs. These edge cases are particularly important because FileSure specifically mentions testing tricky numbers.

Step 4 tests passed. Continue to Step 5.
Excellent! Your CIN and LLPIN validation, decoding, duplicate detection and error handling are working.

Now we'll focus on one of the most important requirements in your FileSure assignment: handling tricky inputs and edge cases reliably.

Step 5 – Advanced testing and edge-case handling
Development stage 5 JavaScript + Testing

1. What are edge cases?
An edge case is an unusual input or situation that might cause a program to behave incorrectly.

For example:

User enters nothing.

User enters 1,000 CINs.

User enters the same CIN repeatedly.

User pastes numbers with spaces.

User enters symbols instead of letters and digits.

User enters a very long paragraph.

User pastes duplicate values using different letter cases.

A professional application should handle these situations without crashing.

2. Our testing plan
Test

Input

Expected behaviour

Empty input

Nothing

Show error message

Blank lines

Empty lines between numbers

Ignore empty lines

Lowercase

aaa-1234

Normalize to uppercase

Duplicate

Same number twice

Mark duplicate

Special characters

@@@-1234

Explain invalid format

Extra spaces

Spaces around input

Trim spaces

Very long input

10,000 characters

Reject safely

Large list

1,000 entries

Process safely

Wrong length

Short CIN

Show exact length error

3. Improve input handling
Open script.js.

Find your current Validate button section:

validateBtn.addEventListener("click", function() {

Replace your entire existing Validate button section with this:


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

What did we improve?

MAX_ENTRIES prevents processing more than 1,000 entries.

MAX_ENTRY_LENGTH prevents excessively long individual entries.

MAX_INPUT_LENGTH limits the complete pasted input.

find() checks whether any entry exceeds the allowed length.

showInputError() displays understandable error messages.

These are application limits we are choosing for our project, not official MCA limits.

4. Add a better LLPIN validation rule
There is one issue in our previous implementation: an input containing multiple hyphens should receive a clear error instead of being classified unpredictably.

Replace your entire validateLLPIN() function with:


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

This accepts both standard and compact representations, but displays the standard hyphenated form.

5. Create a dedicated test collection
Now let's test your project with different inputs.

Copy these into your website one test at a time.

Test 1 – Empty lines


AAA-1234

BBB-5678


CCC-1234
  
Expected: 3 entries processed
Test 2 – Special characters


@@@-1234
ABC-12@4
123456789012345678901
  
Expected: All invalid
Test 3 – Duplicate numbers


AAA-1234
aaa-1234
BBB-5678
  
Expected: Second entry marked duplicate
Test 4 – Incorrect hyphen


AA-1234
AAA--1234
AAA-12345
  
Expected: All invalid
Test 5 – Very long input

Paste a single line containing 101 or more characters.

Expected: Input length error
Test 6 – Maximum entries

Paste 1,001 lines of AAA-1234.

Expected: Maximum 1,000 entries error
6. Try an additional programming challenge
Let's check your understanding.

Question: Which JavaScript method removes empty lines from our input array?


map()

filter()

slice()

push()
Correct!filter() creates a new array containing only elements that satisfy a condition.

7. Updated project progress
FileSure development roadmap

5 / 9
 Project setup

 Website design

 CIN/LLPIN validation

 Decoding and duplicate detection

 Edge-case handling

 Step 6 – Professional features and UI

 Step 7 – GitHub

 Step 8 – Vercel deployment

 Step 9 – Submission and demo

One technical note: Our current state and company-code reference lists are still local reference data. We should not claim MCA registration verification or live listing verification without an authoritative data source.

Tell me your testing result
How did Step 5 go?


All tests passed.

Some tests failed.

I got a JavaScript error.
Next, Step 6 will add CSV download, copy results, better result cards, loading feedback and final responsive design. These features will make your project feel much closer to a real product.

All Step 5 tests passed. Continue to Step 6.
Great! Since all Step 5 tests passed, your validation engine is working with empty lines, special characters, duplicates, incorrect LLPIN formats, and input limits.

Step 6 – Add professional features
In this step, we'll add two useful features:

Download CSV – download all validation results as an Excel-compatible CSV file.

Copy Results – copy the results as readable text so you can paste them into a document or email.

We'll keep your existing design and validation logic.

6.1 – Add two buttons in index.html
Find the section where your Validate, Sample, and Clear buttons are located.

Immediately after the Clear button, add:

<button id="copyBtn" class="secondary-btn">Copy Results</button>
<button id="downloadBtn" class="secondary-btn">Download CSV</button>

Save the file.

6.2 – Add the CSS
Open style.css and add this at the very bottom:

.secondary-btn {
  background: #ffffff;
  color: #5b3cc4;
  border: 1px solid #d8cef5;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.secondary-btn:hover {
  background: #f3efff;
  transform: translateY(-2px);
}

.secondary-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

This gives both buttons a matching purple-and-white style.

6.3 – Store the latest results
Open script.js.

Near the top, where you have your HTML element references, add:

let lastResults = [];

Now find the Step 5 Validate button code. Inside it, find this line:

const validationData = entries.map(entry => {

Keep that code as it is. Immediately after the closing }); of that mapping operation, add:

lastResults = validationData;

It should look like this:

const validationData = entries.map(entry => {
  // Keep your existing mapping code here
});

lastResults = validationData;

displayResults(validationData);

This saves the latest results so the Copy and Download buttons can use them.

6.4 – Add the Copy Results and Download CSV functions
Go to the very bottom of script.js and add the following code:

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

What these functions do:

createTextReport() formats the results into readable text.

navigator.clipboard.writeText() copies that text.

escapeCSV() handles commas and quotation marks correctly in CSV fields.

Blob() creates the downloadable CSV file.

URL.createObjectURL() creates a temporary download URL.

6.5 – Connect the buttons in JavaScript
At the top of script.js, alongside your other HTML element references, add:

const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

For example, your element references should now include:

const cinInput = document.getElementById("cinInput");
const validateBtn = document.getElementById("validateBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

let lastResults = [];

Save all three files.

6.6 – Test Step 6
Refresh your website in Chrome and run these tests:

Step 6 testing checklist

6/6 passed

Validate a few CINs and LLPINs, including an invalid entry.

Click Copy Results and paste into Notepad or another text editor.

Click Download CSV and check that the file downloads.

Open the CSV file in Excel or Google Sheets and inspect its columns.

Click Copy Results before validating anything and check the message.

Click Download CSV before validating anything and check the message.
Important: This CSV contains the structural validation results produced by your program. It does not confirm a company's actual existence, active status, or current stock-exchange listing with MCA records.

Tell me whether all six tests passed or share the error you see. Then we'll move to Step 7: GitHub repository setup.

ALL SIX TEST PASSED
Excellent! 🎉 All 6 Step 6 tests passed.

Your FileSure project now supports:

CIN and LLPIN validation

Duplicate detection

Input limits and error handling

Copy Results

CSV download

Step 7 – Upload your project to GitHub
We'll create a public GitHub repository so the company can view your source code.

7.1 – Create a GitHub account / repository
Open GitHub.

Sign in to your account.

Click the + icon at the top-right.

Select New repository.

Enter these details:

Repository details

Repository name
filesure-cin-checker

Description
A web-based CIN and LLPIN structural validation tool built using HTML, CSS and JavaScript.

Select Public.

Do not select Add a README file.

Do not select Add .gitignore.

Click Create repository.

7.2 – Open your project folder in VS Code
Open the filesure-cin-checker folder in VS Code.

Your folder should contain:

filesure-cin-checker/
│
├── index.html
├── style.css
└── script.js
7.3 – Upload using GitHub website
For the easiest method:

Open the newly created GitHub repository.

Click uploading an existing file.

Drag and drop index.html, style.css, and script.js.

Scroll down.

Enter commit message: Initial FileSure project.

Click Commit changes.

Create GitHub Repo (GUI) | recode hive
7.4 – Verify
After uploading, your GitHub repository should show all three files.

Your turn: Have you created the public GitHub repository?

Once you confirm, I'll guide you through Step 8 – deploying your website so it has a public link anyone can open.

GitHub setup is completed. I created a public repository, uploaded all my project files, added a README.md file, and successfully deployed my FileSure project using GitHub Pages.


Live website: https://jagajanani14.github.io/filesure-cin-checker/


Continue with the next step.

Excellent! Your FileSure project is now publicly available through GitHub Pages, and your source code is in a public GitHub repository.

Deployed
Step 7 and website deployment completed

Live website: Open FileSure

Step 8 – Prepare your submission materials
The next important part is making sure the reviewer can understand, test, and evaluate your project. We'll prepare:

README documentation.

AI conversation exports in an ai-chats folder.

A short project demonstration video.

A final submission checklist.

Let's start with the AI conversation exports, because they may be an explicit submission requirement.

8.1 – Update your README.md
Open README.md in VS Code and make sure it contains these sections. You can use this template and adjust it to match your actual implementation.

FileSure – CIN & LLPIN Checker
Live Demo
Open FileSure Website

Project Description
FileSure is a web-based tool that accepts multiple Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs), one per line, and checks their structural format.

Features
Validates CIN and LLPIN formats.

Identifies company and LLP entries.

Extracts available information encoded in CINs.

Detects duplicate entries.

Provides error messages for invalid formats.

Supports bulk validation.

Copies validation results.

Downloads results as a CSV file.

Handles empty lines and input limits.

Technologies Used
HTML

CSS

JavaScript

How to Run
Clone or download this repository.

Open the project folder.

Open index.html in a browser.

Important Note
FileSure performs structural format validation. It does not connect to MCA databases or verify the actual existence, active status, or current listing status of a company or LLP.

Developer
Developed as a web development project.

Save the file and commit the changes to GitHub.

8.2 – Create your AI conversation exports
Your assignment requires the AI chat exports in Markdown format.

In VS Code:

Right-click your project folder.

Select New Folder.

Name it ai-chats.

Inside it, create a file named project-development.md.

Use this structure:

AI Conversation Export – FileSure Project
Project Overview
This document contains the AI-assisted discussions used during the development of FileSure.

Conversation 1 – Project Planning
[Paste the complete relevant conversation about project requirements and planning here.]

Conversation 2 – HTML and CSS Development
[Paste the complete relevant conversation about the website structure and design here.]

Conversation 3 – JavaScript Validation
[Paste the complete relevant conversation about CIN and LLPIN validation here.]

Conversation 4 – Testing and Improvements
[Paste the complete relevant conversation about testing, edge cases, and CSV export here.]

Conversation 5 – GitHub and Deployment
[Paste the complete relevant conversation about GitHub and GitHub Pages deployment here.]

Important: These are headings, not substitutes for the actual chat exports. Copy the relevant conversations into the sections, preserving the original messages. Do not invent or summarize them if the requirement asks for full exports.

You can use ChatGPT's conversation menu and available export/copy options, or copy the relevant messages into the Markdown file.

8.3 – Create your project demonstration video
Aim for approximately 5 minutes.

Suggested demo recording plan

Introduction – 30 seconds

Introduce yourself and explain what FileSure does.

Website overview – 45 seconds

Show the homepage, input area, and buttons.

CIN validation – 60 seconds

Enter sample CINs and explain the decoded fields.

LLPIN validation – 45 seconds

Demonstrate valid and invalid LLPIN formats.

Advanced features – 60 seconds

Show duplicate detection, error handling, Copy Results, and CSV download.

Code overview – 30 seconds

Briefly show your HTML, CSS, and JavaScript files.

Conclusion – 30 seconds

Explain what you learned and mention the live website.

You can record your screen using Windows Snipping Tool or Xbox Game Bar (Win + G). Speak clearly and demonstrate the actual working website.

8.4 – Final submission checklist
Submission progress

3/8

Public GitHub repository available

GitHub Pages website opens without login

README.md updated with project description and live link

ai-chats folder created

Complete relevant AI conversations added as Markdown files

Five-minute demonstration video recorded

CSV download and Copy Results demonstrated

Final project tested in Chrome
One question before we finish: Have you created the ai-chats folder and added the actual conversation exports, or do you need help preparing those files?

FileSure – CIN & LLPIN Checker
A web-based tool to validate and decode Indian Corporate Identity Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

Features
CIN format validation
LLPIN format validation
Duplicate detection
Error messages
Validation results
Copy results
Download CSV
Technologies Used
HTML
CSS
JavaScript
How to Use
Enter CIN or LLPIN numbers.
Click Validate Numbers.
View validation results.
Copy or download results.
Disclaimer
This tool performs structural format validation. It does not verify actual company existence or active registration status with MCA records.


THIS IS THE README I HAVE UPLOADED IN GITHUB

Your README is already good and suitable for your project. It clearly explains the purpose, features, technologies, usage, and disclaimer.

I recommend only two small improvements before final submission:

Add your live website link so reviewers can open it directly from GitHub.

Add a Project Structure section showing your three main source files.

Here is the improved version:

FileSure – CIN & LLPIN Checker
A web-based tool to validate and decode Indian Corporate Identity Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN).

Live Demo
Open FileSure Website

Features
CIN format validation

LLPIN format validation

Duplicate detection

Error messages

Validation results

Copy results

Download CSV

Technologies Used
HTML

CSS

JavaScript

Project Structure
index.html – Website structure

style.css – Website design

script.js – Validation logic and functionality

How to Use
Open the website.

Enter CIN or LLPIN numbers, one per line.

Click Validate Numbers.

View validation results.

Copy or download results.

Disclaimer
This tool performs structural format validation. It does not verify actual company existence, active registration status, or current listing status with MCA records.

You can replace your current README with this version and commit the change.

Next: Your README is not the main remaining task. We should complete the ai-chats folder and actual conversation exports required for your submission.

