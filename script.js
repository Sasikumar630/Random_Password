
const btn = document.querySelector('.btn');
const input = document.querySelector(".input");
const copyTxt = document.querySelector('.fa-copy');
const alert_container = document.querySelector('.alert_container');
const lengthnum = document.querySelector('.Length');

//Checkbox Values
const Symbols = document.querySelector('.Symbols');
const number = document.querySelector('.number');
const Lowercase = document.querySelector('.Lowercase');
const Uppercase = document.querySelector('.Uppercase');


btn.addEventListener("click", function(){
    genpass();

})

//Random Random Char

function generateRandomChar(min, max){
    const limit = max - min -1;
    return String.fromCharCode(Math.floor(Math.random() * limit) + min);
}

// capital values
function capitalValue(){
    return generateRandomChar(65,90)
}

// Lower Values
function smallValue(){
    return generateRandomChar(97,122)
}

// Numbers
function numbersValues(){
    return generateRandomChar(48,57)
}

//Symbols
function SymbolValues(){
    const symbols = "~!@#%^&*()_+{}|:<>?";
    return symbols[Math.floor(Math.random()*symbols.length)];
}

const functionArray = [
    {
        element : number,
        fun : numbersValues,
    },

     {
        element : Uppercase,
        fun : capitalValue,
    },

    {
        element : Lowercase,
        fun : smallValue,
    },

    {
        element : Symbols,
        fun : SymbolValues,
    },
]

//Generate Password
function genpass(){
    let password = "";
    const limit = lengthnum.value;
    const funArray = functionArray.filter(({element}) => element.checked);

    if(limit >= 6){
        if(Symbols.checked || number.checked || Lowercase.checked || Uppercase.checked){

            for(let i=0; i<limit; i++){
                const index = Math.floor(Math.random()*funArray.length);
                const letters = funArray[index].fun();
                password += letters;
                input.value = password;
                alert_container.innerText = password + "-->( copied )";
            }

        }
        else{
            alert_container.classList.add("active");
            alert_container.innerHTML = "Please select atleast one check box"
        }

    }
    else{
        alert_container.classList.add("active");
            alert_container.innerHTML = "Please Enter atleast 6 characters"
    }
}


// generate even on btn copy
copyTxt.addEventListener("click",function(){
    copypassword();
    alert_container.classList.add("active");
    setTimeout(() =>{
        alert_container.classList.remove("active");
    }, 3000);
});

//copy function
function copypassword(){
    input.select();
    input.setSelectionRange(0, 1000);
    navigator.clipboard.writeText(input.value);
}


