const chatBox = document.querySelector('#chatbox');
const loader = document.getElementById('loader');
const inputBox = document.getElementById('inputbox');
const sendBtn = document.getElementById('sendbtn');
const GEMINI_API_KEY = "AIzaSyB8GBXWtYE6myMa570hIbaY4Pp7vUT6R-w";
const GEMINT_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

console.log();

 sendBtn.addEventListener('click',sendMessage);
function sendMessage() {
  const inputValue = inputBox.value.trim();
  if (inputValue == "") {
    return;
  }

  addMessage("You:",inputValue);
  inputBox.value=""; 
  loader.style.display="block"

  fetch(GEMINT_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body:JSON.stringify({
    "contents": [
      {
        "parts": [
          {
            "text": inputValue
          }
        ]
      }
    ]
  })
  }).then((res)=>res.json())
  .then((data)=>{
     const geminiResponse=data.candidates[0].content.parts[0].text;
    addMessage("bot:",marked.parse(geminiResponse))
  }).catch((err)=>{
    addMessage("bot:","Something Went wrong!")
  }).finally(()=>{
    loader.style.display= "none";
  })
}

function addMessage(You,message){
    const div=document.createElement('div');
    div.className=You;
    div.innerHTML=`<b>${You}</b> ${message}`
    chatBox.appendChild(div);
}

