const url = "https://script.google.com/macros/s/AKfycbyErl10XAzVIk03DBwesoF-xh8cJKmj4kjJHhFR16UYn-uEiwpdouILkLl9Vf5gpRxz/exec";

async function addPost(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

await fetch(url,{
method:"POST",
body: JSON.stringify({
title:title,
content:content
})
});

loadPosts();

}

async function loadPosts(){

let response = await fetch(url);
let data = await response.json();

let container = document.getElementById("blogContainer");

container.innerHTML="";

data.reverse().forEach(post => {

let div = document.createElement("div");
div.classList.add("post");

div.innerHTML = `
<h3>${post[0]}</h3>
<p>${post[1]}</p>
`;

container.appendChild(div);

});

}

window.onload = loadPosts;