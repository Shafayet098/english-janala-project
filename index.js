//Window 
const window1 = () =>{
    const nav1 = document.getElementById('nav1');
    const header1 = document.getElementById('header1')
    const main1 = document.getElementById('main1')
    const footer1 = document.getElementById('footer1');
    nav1.classList.add('hidden')
    header1.classList.remove('hidden')
    main1.classList.add('hidden')
    // footer1.classList.add('hidden')
}
window1()

const enterWindow = () =>{
    const nav1 = document.getElementById('nav1');
    const header1 = document.getElementById('header1')
    const main1 = document.getElementById('main1')
    const footer1 = document.getElementById('footer1');
    nav1.classList.remove('hidden')
    header1.classList.add('hidden')
    main1.classList.remove('hidden')
    // footer1.classList.remove('hidden')
}
document.getElementById("log_out").addEventListener('click',()=>{
    window1();
})

document.getElementById("btn-get-started").addEventListener('click', ()=>{
    const pass = document.getElementById('text-pass').value;
    const name = document.getElementById('text-name')
    if(name.value == '')
    {
        alert("enter Your name first")
        return
    }
    if(pass == '')
    {
        alert("wrong password")
        return
    }
    if(pass == '123456')
       {
        enterWindow()
       }
    else{

    }
    
})


//FAQ Event
document.getElementById('btn_FAQ').addEventListener('click', () => {
    document.getElementById('question_section').scrollIntoView(
        {
            behavior: 'smooth'
        }
    )
})
//Learn Event
document.getElementById('btn_learn').addEventListener('click', () => {
    document.getElementById('learn_section').scrollIntoView(
        {
            behavior: 'smooth'
        }
    )
})

//API Load Section
const loadCategories = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => displayBtnCategories(data.data))
}
const displayBtnCategories = (elements) => {
    // console.log(elements)
    const lessonsBtnContainer = document.getElementById('lessons_btn_container');
    for (const element of elements) {
        const div = document.createElement('div');
        // console.log(element)
        div.innerHTML = `
        <button id="btn-lesson-${element.level_no}" onclick="loadcategoryWiseWords(${element.level_no})" class="btn btn-outline btn-primary"><i
                        class="fa-solid fa-book"></i>Lesson-${element.level_no}</button>
        `
        lessonsBtnContainer.appendChild(div);

    }

}
loadCategories()

//Display Section

const loadcategoryWiseWords = (id) => {
    addSpiner();
    inActivateButton();
    activeButton(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(data => displayCategoryWiseWords(data.data))
}

const loadCardDetails = (id) =>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    fetch(url)
    .then(res => res.json())
    .then(data =>displayCardDetails(data.data)) 
    // console.log(id) 
}

const displayCardDetails = (obj) =>{
    console.log(obj)
    const cardDetailsInternal = document.getElementById('card_details_internal');
    cardDetailsInternal.innerHTML=``;
    cardDetailsInternal.innerHTML=`
    <div class="flex items-center">
                    <h3 class="text-2xl font-bold">${obj.word}(</h3>
                    <img class="w-11" src="./assets/icons8-mic-48.png" alt="">
                    <h3 class="text-2xl font-bold">:${obj.pronunciation})
                    </h3>
    </div>
    <div>
                    <h1 class="font-bold">Meaning</h1>
                    <p>${obj.meaning ==null?`<span>অর্থ নেই</span>`:`<span>${obj.meaning}</span>`}</p>
    </div>
    <div>
                    <h1 class="font-bold">Example</h1>
                    <p>${obj.sentence}</p>
    </div>
    <div>
                    <h1 class="font-bold">সমার্থক শব্দ গুলো</h1>
        <div id="btn-somarthok">

        </div>
    </div>
    `
    synonyms(obj.synonyms)
    
    card_details.showModal()
}

const synonyms = (synonyms) =>{
 const btnSomarthok = document.getElementById('btn-somarthok')
    for(let syn of synonyms)
    {
        // console.log(syn)
        const btn = document.createElement('button');
        btn.innerText=syn;
        btn.classList.add('btn')

        btnSomarthok.appendChild(btn)
        btnSomarthok.classList.add('gap-2')
    }
}
   
    

const displayCategoryWiseWords = (words) => {
    // console.log(words)
    noLessonSelection();
    const wordCardContainer = document.getElementById('word_card_container');
    wordCardContainer.innerHTML = ``;
    removeSpiner();
    if (words.length === 0) {
        const noLessonContainer = document.getElementById("no_lession_selection_container")
        noLessonContainer.innerHTML = `
        <div class="flex flex-col items-center">
                    <img class="w-40" src="./assets/alert-error.png" alt="">
                    <p class="text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                    <h1 class="text-center font-bold text-2xl">নেক্সট Lesson এ যান</h1>
                </div>
        `
        
        return;
    }
    for (let word of words) {
        // console.log(word)
        const div = document.createElement('div');
        div.innerHTML = `
<div class="card shadow-lg text-black ">
        <div class="card-body items-center text-center">
             <h2 class="card-title">${word.word}</h2>
             <p class="text-md">Meaning/Pronounciation</p>
             <p class="text-xl">${word.meaning==null?`<span>অর্থ নেই</span>`:`<span>${word.meaning}</span>`}/${word.pronunciation}</p>
        </div>
        <div class="flex justify-between px-10 pb-10">
            <button onclick="loadCardDetails(${word.id})" class="btn"><img src="./assets/icons8-details-30.png" alt="" srcset=""> </button>
            <button class="btn"><img class="w-8" src="./assets/icons8-sound-50.png" alt="" srcset=""></button>
        </div>
</div>
        `
        wordCardContainer.appendChild(div);

        
    }

}

const noLessonSelection = () => {
    document.getElementById("no_lession_selection_container").innerHTML = ``;
}

const activeButton = (id) =>{
    const button = document.getElementById(`btn-lesson-${id}`);
    button.classList.add('active')
}
const inActivateButton = () =>{
    const btns = document.getElementsByClassName('active')
    // console.log(btns);
    for(let btn of btns){
        btn.classList.remove('active')     
    }
    
}


const addSpiner=()=>{
    document.getElementById('loader').classList.remove('hidden')
    document.getElementById('word_card_container').classList.add('hidden')

}
const removeSpiner=()=>{
    document.getElementById('loader').classList.add('hidden')
    document.getElementById('word_card_container').classList.remove('hidden')
}