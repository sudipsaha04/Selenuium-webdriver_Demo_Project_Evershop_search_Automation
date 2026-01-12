# Selenuium-webdriver_Demo_Project_Evershop_search_Automation

## 📌 Project Overview
This project demonstrates **Selenium WebDriver automation using JavaScript (Node.js)**.  
It includes **multiple practice scenarios** (commented sections) and one **final dynamic test case** that validates the search functionality of a demo e-commerce website.

🔗 Test Website: https://demo.evershop.io/

This repository is designed for:
- Selenium beginners
- SQA/QA automation learners
- XPath & CSS selector practice
- Dynamic test execution with assertions

---

## 🛠 Tech Stack

| Tool | Description |
|-----|------------|
| Node.js | JavaScript runtime |
| Selenium WebDriver | Browser automation |
| Google Chrome | Execution browser |
| Chai | Assertion library |

---

## 📂 Project Structure

```bash
Selenuium-webdriver/
│
├── node_modules/
├── test.js # Selenium automation script (with practice + final test)
├── package.json
├── package-lock.json
└── README.md # Documentation


```


---

## ⚙️ Prerequisites

Make sure you have the following installed:

- ✅ Node.js (v18+ recommended)
- ✅ Google Chrome browser
- ✅ Internet connection

Check installation:
```bash
node -v
npm -v

📦 Installation
node --version
npm --version
npm init 
npm i selenium-webdriver --save-dev
npm install chai

#For run code
node test.js

```


🧪 Test Script Explanation (test.js)

Your test.js file contains multiple commented practice sections and one final dynamic test.

🔹 Commented Practice Sections (Learning Purpose)

These sections are commented intentionally to practice different Selenium concepts.

✅ Basic Website Launch & Search (XPath)
```bash
await driver.get("https://demo.evershop.io/");
await driver.manage().window().maximize();
await driver.findElement(By.xpath("//a[@class='search__icon']")).click();
await driver.findElement(By.xpath("//input[@placeholder='Search']"))
  .sendKeys("Nike air", Key.ENTER);


```

✔ Demonstrates:

Browser launch

XPath locator

Sending keys

✅ Google Search Automation

```bash
await driver.get("https://google.com");
await driver.findElement(By.id("APjFqb")).sendKeys("ostad app", Key.ENTER);

```
✔ Demonstrates:

ID locator

Search execution

Multiple website handling

✅ CSS Selector Practice
```bash
await driver.findElement(By.css(".search__icon")).click();
await driver.findElement(By.css("input[placeholder='Search']"))
  .sendKeys("Nike air", Key.ENTER);

```

✔ Demonstrates:

CSS class selector

Attribute-based selector

✅ XPath Learning Notes (Commented)

The following XPath expressions are kept for reference & practice:
```bash
(//input[@type='text'])[1]                       // Non-unique input
//h3[text()='Stainless Steel Thermos - Yellow']  // Exact match
//h3[contains(text(),'Stainless')]               // Partial match
//h3/following-sibling::div                      // Sibling traversal
//h3/ancestor::div                               // Child → parent

```
These help understand real-world XPath navigation.

🔁 Final Dynamic Test (ACTIVE CODE)
🔹 Dynamic Search Data
```bash
const searchTextList = [
  "Stainless Steel Thermos - Yellow",
  "Modern Ceramic Vase",
  "Green"
];
```
🔹 Random Selection Logic
```bash
function getRandomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

```

Ensures different data is tested every run.

🔹 Final Test Flow

Launch Chrome

Open demo.evershop.io

Click search icon

Randomly select a search keyword

Perform search

Capture all product names

Validate product names using assertions

Log PASS messages

Close browser

🔹 Assertion & Logging

```bash
expect(actualproductName).to.include(searchText);
console.log(`PASSED: Expected "${searchText}" into "${actualproductName}"`);

```
✔ Uses Chai assertion
✔ Uses template literals
✔ Professional test logging














