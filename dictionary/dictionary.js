const input = document.querySelector('input')
const button = document.querySelector('button')

 const dictionary = document.querySelector('.dictionary-app')


 // https://api.dictionaryapi.dev/api/v2/entries/en/<word>

 async function dictionaryFn(word){
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const res = await response.json(); 

    return res[0]
}

button.addEventListener('click',fetchchandCreateCard)

async function fetchchandCreateCard() {
    const data = await dictionaryFn(input.value)

    console.log(data)

    let partofSpeechArray= []

    for(let i=0;i<data.meanings.length;i++){
        partofSpeechArray.push(data.meanings[i].partOfSpeech)
    }
    
     let synonymsArray= []

    for(let i=0;i<data.meanings.length;i++){
        synonymsArray.push(...data.meanings[i].synonyms)
    }
    

dictionary.innerHTML = `
    <div class="card">

                        <div class="property"> 
                        <span>📖Word:</span>  
                        <span>${data.word}</span>
                        </div>

                        <div class="property"> 
                        <span>🔊Phonetic:</span>
                        <span>${data.phonetic}</span>
                        </div>

                        <div class="property"> 
                        <span>
                        <audio controls src="${data.phonetics?.[0]?.audio||""}"></audio>
                        </span>    
                        </div>

                        <div class="property"> 
                        <span>Definition:</span>   
                        <span>${data.meanings?.[0]?.definitions?.[0]?.definition ||"no definition"}</span> 
                        </div>

                        <div class="property"> 
                        <span>💡Example:</span>
                        <span>${data.meanings?.[0]?.definitions?.[0]?.example||synonymsArray[0]||"no example"}</span>    
                        </div>

                        <div class="property"> 
                        <span>🏷️Parts of speech: </span>
                        <span>${partofSpeechArray?.map(e => e).join(',')||"not available"}</span>    
                        </div>

    `
}


