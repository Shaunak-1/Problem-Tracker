const bookmarkImgURL = chrome.runtime.getURL("assets/bookmark.png");
const probKey = "probKey"

const observer = new MutationObserver(() =>{
    addButton();
});

observer.observe(document.body,{childList: true, subtree: true});

function onProblem(){
    return window.location.pathname.startsWith('/problems/');
}

function addButton(){

    if(!onProblem || document.getElementById("add-button")) return;

    const bookmarkbutton = document.createElement('img');
    bookmarkbutton.id = "add-button";
    bookmarkbutton.src = bookmarkImgURL;
    bookmarkbutton.style.height = "30px";
    bookmarkbutton.style.width = "30px";

    const askDoubtButton = document.getElementsByClassName("coding_problem_info_heading__G9ueL")[0];

    askDoubtButton.parentNode.insertAdjacentElement("afterend",bookmarkbutton)

    bookmarkbutton.addEventListener("click",storeChrome)
}

async function storeChrome(){
    const curBookmarks = await getbookmarks();
    const probURL = window.location.href
    const id = extractProblemId(probURL);
    const probName = document.getElementsByClassName("coding_problem_info_heading__G9ueL")[0].innerText;

    if(curBookmarks.some((bookmark)=>bookmark.id===id)) return;

    const bookmarkObj = {
        id: id,
        Name: probName,
        url: probURL
    }

    const updatedbookmark = [...curBookmarks,bookmarkObj];

    chrome.storage.sync.set({probKey: updatedbookmark},() =>{
        console.log("Updated the bookmarks correctly to",updatedbookmark);
    });
}

function extractProblemId(url) {
    const pattern = /problems\/([^?]+)/;
    
    const match = url.match(pattern);
    if (match) {
      return match[1]; 
    }
    return null;
}

function getbookmarks(){
    return new Promise((resolve,reject)=>{
        chrome.storage.sync.get([probKey], (results) => {
            resolve(results[probKey] || []);
        })
    })
}
  
  