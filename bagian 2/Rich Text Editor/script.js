let optionButtons = document.querySelectorAll('.option-button');
let advanceOptionButton = document.querySelectorAll('.adv-option-button');
let fontName = document.getElementById('fontName');
let fontSize = document.getElementById('fontSize');
let writingArea = document.getElementById('text-input');
let linkButton = document.getElementById('createLink');
let alignButton = document.querySelectorAll('.align');
let spacingButton = document.querySelectorAll('.spacing');
let formatButton = document.querySelectorAll('.format');
let scriptButton = document.querySelectorAll('.script');

//list of font
let fontList = ["Arial", "Verdana", "Times New Roman", "Garamond", "Georgia", "Courier New", "cursive"];


const initializer = () => {
    highlighter(alignButton , true);
    highlighter(spacingButton , true);
    highlighter(formatButton , false);
    highlighter(scriptButton , true);

    fontList.map((value) => {
        let option = document.createElement('option');
        option.value = value;
        option.innerHTML = value;
        fontName.appendChild(option);
    })

    for(var i = 1 ; i <= 7 ; i++ ){
        let option = document.createElement('option');
        option.value = i ;
        option.innerHTML = i ;
        fontSize.appendChild(option);

    }
    fontSize.value = 3;
};

const modifyTxt = (command , defaultUi , value) => {
    document.execCommand(command , defaultUi , value);
}

optionButtons.forEach((button) =>{
    button.addEventListener('click' , () => {
        modifyTxt(button.id, false, null )
    });
});

advanceOptionButton.forEach((button) => {
    button.addEventListener('change' , () => {
        modifyTxt(button.id ,false , button.value)
    })
})

linkButton.addEventListener('click', () => {
    let userLink = prompt("Enter a URL");
    if(/http/i.test(userLink)){
        modifyTxt(linkButton.id , false , userLink)
    }else{
        userLink = "http://" + userLink;
        modifyTxt(linkButton.id , false , userLink)
    }
})

const highlighter = (className , needsRemoval) => {
    className.forEach((button) => {
        button.addEventListener('click' , function(){
           if(needsRemoval){
            let alreadyActive = false;
           if(button.classList.contains("active")){
            alreadyActive = true
           }
           highlighterRemover(className);
           if(!alreadyActive){
            button.classList.add("active")
           }
        }else{
            button.classList.toggle("active")
        }

        });
    });
};

const highlighterRemover = (className) => {
    className.forEach(button => {
        button.classList.remove('active');
    })
}

initializer()