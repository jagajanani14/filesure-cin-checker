# AI Conversation Export – FileSure

## Project
FileSure – CIN & LLPIN Checker

## Purpose
This document contains the AI-assisted discussion
used during this stage of project development.

## Conversation
Absolutely! We'll build this FileSure CIN Checker project completely, step by step, from an empty folder to a finished, deployed website that you can confidently demonstrate in your FileSure interview.

I will guide you like a beginner. You don't need to know everything beforehand. We'll build it together, understand the code, test it, and prepare your project submission.
Your FileSure take-home assignment
3-hour project target

CIN Checker
A professional Indian company and LLP identification number validator.
leganapp.com


What we will build
- Paste multiple CINs and LLPINs, one per line.
- Identify valid and invalid numbers.
- Explain exactly why an entry is invalid.
- Identify Company or LLP.
- Display listed or unlisted status.
- Extract state and incorporation year.
- Identify company category.
- Handle empty input, duplicates and very long input.
- Work beautifully on mobile and desktop.

1. Technology we will use
For this assignment, I recommend:
Technology	Purpose
HTML	Website structure
CSS	Professional design
JavaScript	Validation and processing
GitHub	Store your source code
Vercel	Deploy your website free
Why this combination?

You can complete the project without spending time setting up a backend or database. The validation logic can run directly in the browser.

We will use AI to help write code, but you will understand and verify what each part does. This is especially important because FileSure explicitly evaluates how you use AI and whether you understand your project.
2. Our complete development roadmap
1. Understand CIN and LLPIN formats
   
   Learn the structure of both identification numbers and their validation rules.
2. Set up the project
   
   Install or open VS Code and create the required files.
3. Build the website design
   
   Create the input area, buttons, result cards and responsive layout.
4. Implement CIN validation
   
   Validate the 21-character CIN and explain errors.
5. Implement LLPIN validation
   
   Validate LLP identification numbers.
6. Extract company information
   
   State, year, listing status and company type.
7. Test thoroughly
   
   Valid inputs, invalid inputs, multiple entries, empty inputs and edge cases.
8. Deploy the website
   
   Publish it using Vercel.
9. Prepare submission
   
   Public GitHub repository, AI chat exports, live link and demonstration video.
10. Prepare for the next round
    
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
Position	Length	Meaning
1	1	L = Listed, U = Unlisted
2–6	5	Industry code
7–8	2	State code
9–12	4	Incorporation year
13–15	3	Company type
16–21	6	Registration number
Source: Ministry of Statistics and Programme Implementation's CIN structure guide and MCA data documentation. 
MoSPI+1

B. LLPIN – Limited Liability Partnership Identification Number
Example:
AAA-1234
- AAA = Three letters.
- 1234 = Four digits.
- The hyphen is a display separator.
- LLPIN does not encode state, incorporation year or listing status.
Important: We must not try to extract information from an LLPIN that its characters do not contain. 
CS Pratik K Shah+1

C. Company type codes
We will initially support common codes:
Code	Meaning
PTC	Private company
PLC	Public company
OPC	One Person Company
GOI	Union Government company
SGC	State Government company
FLC	Foreign public company
FTC	Foreign private company
We will also handle unknown codes gracefully instead of inventing their meaning. 
MoSPI+1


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
1. Open VS Code.
2. Select File → Open Folder.
3. Create a folder named filesure-cin-checker.
4. Inside it, create these three files:
   - index.html
   - style.css
   - script.js
5. Open the folder and make sure all three files are visible.
Don't start writing code yet. We'll create each file together and understand what it does.
6. How we will make this stand out
I want the final website to look like a real FileSure product, not a basic college assignment.

Our design will include:
- Professional purple and white theme.
- Clean heading and short instructions.
- Large input area with sample CIN/LLPIN option.
- Validate button and clear button.
- Summary showing total, valid and invalid entries.
- Individual result cards with decoded information.
- Clear error messages.
- Copy results and download CSV.
- Mobile-responsive design.
We will also prepare genuine examples and test cases so that you can demonstrate the project confidently.
