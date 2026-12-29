
1000227066.jpg1000227068.jpg1000227070.jpg1000227072.jpg1000227074.jpg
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


Context window full
Start a new chat with an automatic summary of this conversation, or upgrade to continue here with more context available in every chat.



