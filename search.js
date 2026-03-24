let searchInputELe=document.getElementById("searchInput");
let searchResultsEle=document.getElementById("searchResults");
let spinnerEle=document.getElementById("spinner");
function createAndAppendSearchResult(result){
   let {link,title,description}=result;
   let resItemEle=document.createElement("div");
   resItemEle.classList.add("result-item");
   let titleEle=document.createElement("a");
   titleEle.href=link;
   titleEle.target="_blank";
   titleEle.textContent=title;
   titleEle.classList.add("result-title");
   resItemEle.appendChild(titleEle);
   let titleBreakEle=document.createElement("br");
   resItemEle.appendChild(titleBreakEle);
   let urlEle=document.createElement("a");
   urlEle.href=link;
   urlEle.target="_blank";
   urlEle.textContent=link;
   urlEle.classList.add("result-url");
   resItemEle.appendChild(urlEle);
   let lineBreakEle=document.createElement("br");
   resItemEle.appendChild(lineBreakEle);
   let descEle=document.createElement("p");
   descEle.textContent=description;
   descEle.classList.add("link-description");
   resItemEle.appendChild(descEle);
   searchResultsEle.appendChild(resItemEle);
}
function displayResults(search_results){
    spinnerEle.classList.add("d-none");
    for(let result of search_results){
        createAndAppendSearchResult(result);
    }
}
function searchWikipedia(event){
    if(event.key==="Enter"){
        searchResultsEle.textContent="";
        spinnerEle.classList.remove("d-none");
        let searchInput=searchInputELe.value;
        let url="https://apis.ccbp.in/wiki-search?search="+searchInput;
        let options={
            method:"GET"
        }
        fetch(url,options)
        .then(function(response){
            return response.json();
        })
        .then(function(jsonData){
            let {search_results}=jsonData;
            displayResults(search_results);
        })

    }
}
searchInputELe.addEventListener("keydown",searchWikipedia);