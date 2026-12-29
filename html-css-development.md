# AI Conversation Export – FileSure

## Project
FileSure – CIN & LLPIN Checker

## Purpose
This document contains the AI-assisted discussion
used during this stage of project development.

## Conversation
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