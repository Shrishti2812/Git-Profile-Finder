const baseUrl="https://api.github.com/users/";
 
const input=document.querySelector("input");
const btn=document.querySelector("button");
const avatar=document.querySelector("#avatar");
const names=document.querySelector("#name");
const username=document.querySelector("#username");
const bio=document.querySelector("#bio");
const viewProfile=document.querySelector(".profile-link");
const profileContainer=document.querySelector("#profile-container");
const followers=document.querySelector("#followers");
const following=document.querySelector("#following");
const repos=document.querySelector("#repos");

async function fetchProfile(name) {
    const finalurl=baseUrl+name;
    const response=await fetch(finalurl);
    if(!response.ok){
        if(response.status==404){
            showError(`No GitHub user found !<br>
                Try another username`);
                input.focus();
            return ;
        }else if(response.status===401){
            console.log("Error 401: Your API token is invalid or expired");
        }return;
    }
    const data=await response.json();
    console.log(data);
         profileContainer.style.visibility="visible";
     names.textContent=data.name|| data.login;
     username.textContent=`@${data.login}`;
     bio.textContent=data.bio||"No bio available";
     followers.textContent=` ${data.followers} followers`;
     following.textContent=` ${data.following} following`;
 repos.textContent=` ${data.public_repos} repositories`;
     avatar.src=data.avatar_url;
viewProfile.onclick=()=>{
    window.open(data.html_url,"_blank");
 } ;
}
 btn.addEventListener("click",()=>{
    const inputvalue=input.value.trim();
    const safeusername=inputvalue.replace(/\s+/g,'-');
    if(safeusername){
fetchProfile(safeusername);
}})
window.onload=()=>{
    fetchProfile("Shrishti2812");
}
function showError(message){
profileContainer.innerHTML=`<div style="text-align:center
;font-weight:bold;
font-size:42px ;
color:#7f1d1d;
padding:50px
">
${message}
</div>`;
}