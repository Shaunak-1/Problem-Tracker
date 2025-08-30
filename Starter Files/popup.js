const probKey = "probKey";
const urlMap = {
    "play": chrome.runtime.getURL("assets/play.png"),
    "delete": chrome.runtime.getURL("assets/delete.png"),
}
const booksection = document.getElementById("bookmarks");

document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get([probKey], (data) =>{
        const curbook = data[probKey] || [];
        viewbook(curbook);
    });
});

function viewbook(bookmar){
    booksection.innerHTML = "";

    if(bookmar.length==0){
        booksection.innerHTML = "<i>No bookmarks to show</i>";
        return;
    }

    bookmar.forEach(element => {
        addnewBook(element);
    });
}

function addnewBook(book){
    const newbook = document.createElement('div');
    const bookName = document.createElement('div');
    const bookControl = document.createElement('div');

    bookControl.classList.add("bookmark-controls");
    newbook.classList.add("bookmark");
    
    bookName.textContent = book.Name;
    bookName.classList.add("bookmark-title");

    setControl(urlMap["play"],onplay,bookControl);
    setControl(urlMap["delete"],ondelete,bookControl);

    newbook.setAttribute("url",book.url);
    newbook.appendChild(bookName);
    newbook.appendChild(bookControl);
    booksection.appendChild(newbook);

}

function setControl (src,handler,parentd){
    const controlEl = document.createElement('img');
    controlEl.src = src;
    controlEl.addEventListener("click",handler);
    parentd.appendChild(controlEl);
}

function onplay(event){
    const tr = event.target.parentNode.parentNode.getAttribute("url");
    window.open(tr,"_blank");
}

function ondelete(event){
    const bitem = event.target.parentNode.parentNode;
    const id = bitem.getAttribute("url");
    bitem.remove();
    deletefromStore(id);
}

function deletefromStore(id){
    chrome.storage.sync.get([probKey], (data) =>{
        const cub = data[probKey] || [];
        const updb = cub.filter((book)=>book.url!=id);
        chrome.storage.sync.set({probKey:updb});
    })
}
