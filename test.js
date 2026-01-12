const { Builder, By, Key, Browser } = require("selenium-webdriver");
const expect = require("chai").expect;
const driver = new Builder().forBrowser("chrome").build();


/*async function runtest() {
    await driver.get("https://demo.evershop.io/"); //main website get
    //await driver.sleep(2000);
    await driver.manage().window().maximize();// maximum window size
    //await driver.sleep(2000);
    await driver.findElement(By.xpath("//a[@class='search__icon']")).click(); // to find elements nme search
    //await driver.sleep(2000);
      await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys("Nike air", Key.ENTER); //in search bar type nick air then search
    //await driver.sleep(2000);
    await driver.quit();
}

runtest(); */


/*async function runtest() {
    await driver.manage().window().maximize();// maximum window size
    //await driver.sleep(2000);
    await driver.get("https://google.com"); //main website get
    //await driver.sleep(2000);
    await driver.findElement(By.id("APjFqb")).sendKeys("ostad app", Key.ENTER);
    await driver.findElement(By.className("LC20lb MBeuO DKV0Md")).click();
    //await driver.sleep(2000);
    await driver.quit();
}

runtest(); */

/*async function runtest() {
    await driver.manage().window().maximize();// maximum window size
    //await driver.sleep(2000);
    await driver.get("https://demo.evershop.io/"); //main website get
    //await driver.sleep(2000);
    await driver.findElement(By.css(".search__icon")).click(); // css using class i can also use 'a[class='search__icon']' 
    //await driver.sleep(2000);
      await driver.findElement(By.css("input[placeholder='Search']")).sendKeys("Nike air", Key.ENTER); //css using placeholder
    //await driver.sleep(2000);
    await driver.quit();
}

runtest(); */


/* some xpath command
(//input[@type='text'])[1] // for no unique input

//h3[text()='Stainless Steel Thermos - Yellow']  //search by name of products

//h3[contains(text(),'Stainless ')] //for partial search


//div[@class='product__list__item__inner group overflow-hidden']//a//div//h3[contains(@class,'name')] //to go from parents to child

//h3[contains(text(),'Stainless Steel Thermos - Yellow')]/following-sibling::div[contains(@class,'product__list__price')] // when both are in same parents

//h3[contains(text(),'Stainless Steel Thermos - Yellow')]/ancestor::div[contains(@class,'product__list__info mt-3')] // to go child to parents
*/

///// Dynamic of Selenium

const searchTextList = ["Stainless Steel Thermos - Yellow", "Modern Ceramic Vase", "Green"];

function getRandomIntInclusive(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

async function runtest() {
    await driver.get("https://demo.evershop.io/"); //main website get
    await driver.manage().window().maximize();// maximum window size
    await driver.findElement(By.xpath("//a[@class='search__icon']")).click(); // to find elements nme search
    const searchText = searchTextList[getRandomIntInclusive(0, 2)];
    await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(searchText, Key.ENTER); //in search bar type nick air then search

    //const actualproductName = await driver.findElement(By.xpath(`(//h3[contains(text(),'${searchText}')])[1]`)).getText();
    //expect(actualproductName).to.include(searchText);

    const actualproductList = await driver.findElements(By.xpath(`//h3[contains(text(),'${searchText}')]`));
    for (let i = 0; i < actualproductList.length; i++) {

        //console.log(await actualproductList[i].getText());
        let actualproductName = await actualproductList[i].getText();
        expect(actualproductName).to.include(searchText);
        console.log(`PASSED: Expected "${searchText}" into "${actualproductName}"`);



    }

    await driver.sleep(5000);
    await driver.quit();
}

runtest();