const img = [
  "images/black1.jpeg",
  "images/black2.jpeg",
  "images/black3.jpeg",
  "images/black4.jpeg",
  "images/black5.jpeg",
];

let cuinde=0;

const sliders=document.getElementById("slideimg");
const deleteBtn=document.getElementById("deleteBtn");
const addBtn=document.getElementById("addBtn");
function showslide(index)
{
    if(index>=img.length)cuinde=0;
    if(index<0)cuinde=img.length-1;
    else cuinde=index;
    slideimg.src=img[cuinde];
}
function changeslide(dir)
{
    showslide(cuinde+dir);
}

function dleteimg(){
    img.pop();
}
function addimg()
{
    img.push("images/back.jpeg");
}
showslide(cuinde);
deleteBtn.addEventListener("click",dleteimg);
addBtn.addEventListener("click",addimg);