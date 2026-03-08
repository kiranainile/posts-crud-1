const cl = console.log;

const cardForm = document.getElementById("cardForm");
const title = document.getElementById("title");
const content = document.getElementById("content");
const userId = document.getElementById("userId");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

const cardContainer = document.getElementById("cardContainer");

const BASE_URL = "https://jsonplaceholder.typicode.com";
const POST_URL = `${BASE_URL}/posts`;

let EDIT_ID = null;

//get posts

function fetchPosts(){

let xhr = new XMLHttpRequest();

xhr.open("GET", POST_URL);

xhr.send();

xhr.onload = function(){

if(xhr.status >=200 && xhr.status <300){

let data = JSON.parse(xhr.response);

data.forEach(post => createCard(post));

}

       }

}

fetchPosts();
// crete cards

function createCard(post){

let card = document.createElement("div");

card.className = "card mb-4";

card.id = post.id;

card.innerHTML = `
<div class="card-header">
<h5>${post.title}</h5>
</div>

<div class="card-body">
<p>${post.body}</p>
</div>

<div class="card-footer d-flex justify-content-between">
<button class="btn btn-success btn-sm" onclick="onEdit(this)">Edit</button>
<button class="btn btn-danger btn-sm" onclick="onRemove(this)">Remove</button>
</div>
`;

cardContainer.prepend(card);

}
// Add posts

function onSubmit(e){

e.preventDefault();

let obj = {

title : title.value,
body : content.value,
userId : userId.value

}

let xhr = new XMLHttpRequest();

xhr.open("POST", POST_URL);

xhr.send(JSON.stringify(obj));

xhr.onload = function(){

if(xhr.status >=200 && xhr.status <300){

let res = JSON.parse(xhr.response);

createCard(res);

cardForm.reset();

}

}

}

cardForm.addEventListener("submit", onSubmit);
// edit posts

function onEdit(ele){

let card = ele.closest(".card");

EDIT_ID = card.id;

title.value = card.querySelector("h5").innerText;
content.value = card.querySelector("p").innerText;

submitBtn.classList.add("d-none");
updateBtn.classList.remove("d-none");

}
// update posts

function onUpdate(){

let obj = {

title : title.value,
body : content.value,
userId : userId.value

}

let xhr = new XMLHttpRequest();

xhr.open("PATCH", `${POST_URL}/${EDIT_ID}`);

xhr.send(JSON.stringify(obj));

xhr.onload = function(){

if(xhr.status >=200 && xhr.status <300){

let card = document.getElementById(EDIT_ID);

card.querySelector("h5").innerText = obj.title;
card.querySelector("p").innerText = obj.body;

cardForm.reset();

submitBtn.classList.remove("d-none");
updateBtn.classList.add("d-none");

}

}

}

updateBtn.addEventListener("click", onUpdate);
// delete posts

function onRemove(ele){

let confirmDelete = confirm("Are you sure?");

if(confirmDelete){

let card = ele.closest(".card");

let id = card.id;

let xhr = new XMLHttpRequest();

xhr.open("DELETE", `${POST_URL}/${id}`);

xhr.send();

xhr.onload = function(){

if(xhr.status >=200 && xhr.status <300){

card.remove();

}

}

}

}