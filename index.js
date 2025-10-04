const inputSlider = document.querySelector(".slider");
const lengthDisplay = document.querySelector("[data-length]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyButton = document.querySelector(".copyButton");
const copyMsg = document.querySelector("[data-copyMSG]");
const upperCaseCheck = document.querySelector("#uppercase");
const lowerCaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#numbers");
const SymbolCheck = document.querySelector("#symbols");
const indicator = document.querySelector("#indicator");
const generateBtn = document.querySelector(".generate-password");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '~!@#$%^&*()_+=-{[}]|/";:>.<,';

let password = "";
let passwordLength = 10;
let checkCount = 0;
handleSlider();

function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerHTML = passwordLength; 
}

function setIndicator(color){
   indicator.style.backgroundColor = color;
    // shahow Home work
}

function getRandomInteger(min,max ){
    return Math.floor(Math.random() * (max-min)) + min;
}

function generateRandomNumber(){
    return getRandomInteger(0,9);
}

function generateLowerCase(){
    return String.fromCharCode(getRandomInteger(97,123));
}

function generateUpperCase(){
    return String.fromCharCode(getRandomInteger(65,91));
}

function generateSymbol(){
    const randNum = getRandomInteger(0,symbols.length);
    return symbols.charAt(randNum);
}

function calStrength(){
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;

    if(upperCaseCheck.checked) hasUpper = true;
    if(lowerCaseCheck.checked) hasLower = true;
    if(numberCheck.checked) hasNum = true;
    if(SymbolCheck.checked) hasSym = true;

    if(hasLower && hasUpper && (hasSym||hasNum) && passwordLength >= 8){
        setIndicator("rgba(17, 206, 127, 1)")
    }

    else if((hasLower || hasUpper) && (hasNum || hasSym) && (passwordLength >=6)){
        setIndicator("#ff0");
    }
    else{
        setIndicator("#f00");
    }
}

 async function copyContent(){
    try{
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "Copied";
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }

    //To make visible copied text
    copyButton.classList.add("active");

    setTimeout(()=>{
        copyMsg.classList.remove("active");
    },2000);
}

inputSlider.addEventListener('input',(e)=> {
    passwordLength = e.target.value;
    handleSlider();
});

copyButton.addEventListener('click', ()=>{
    if(passwordDisplay.value){
        copyContent();
    }
});

function handleCheckBoxChange(){
    checkCount =0;
    allCheckBox.forEach((i)=>{
        if(i.checked) checkCount++;
    });

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
}

allCheckBox.forEach((i)=>{
    i.addEventListener('change', handleCheckBoxChange);
});

function shufflePassword(array){ // Fisher Yates Method
    for(let i= array.length -1; i>0; i--){
        const j = Math.floor(Math.random() * (i+1));
        const temp = array[i];
        array[i]=array[j];
        array[j]=temp;
    }

  let str = "";
  array.forEach((i)=> (str+=i));
  return str;
}
 
generateBtn.addEventListener('click',()=>{
    if(checkCount ==0) 
        return;

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }

    password = "";
    // let's create the password

    // if(upperCaseCheck.checked){
    //     password+=generateUpperCase();
    // }
    // if(lowerCaseCheck.checked){
    //     password+=generateUpperCase();
    // }
    // if(numberCheck.checked){
    //     password+=generateRandomNumber();
    // }
    // if(SymbolCheck.checked){
    //     password+=generateSymbol();
    // }

    let arr =[];

    if(upperCaseCheck.checked)
        arr.push(generateUpperCase);

    if(lowerCaseCheck.checked)
        arr.push(generateLowerCase);

    if(numberCheck.checked)
        arr.push(generateRandomNumber);

    if(SymbolCheck.checked)
        arr.push(generateSymbol);

   for(let i=0; i<arr.length; i++){
    password+= arr[i]();
   }

   for(let i=0; i<passwordLength-arr.length; i++){
         let randIndex = getRandomInteger(0,arr.length);
         password+=arr[randIndex]();
   }

   //shuffle the password

   password = shufflePassword(Array.from(password));

   passwordDisplay.value = password;

   calStrength();

});