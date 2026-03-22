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
const errorcontainer=document.querySelector(".error-container");
const repocontainer=document.querySelector("#repo-container");
async function fetchProfile(name) {
       errorcontainer.style.display="none";
  errorcontainer.innerHTML="";
 
    const finalurl=baseUrl+name;
    const response=await fetch(finalurl);
     if(!response.ok){
            showError(`No GitHub user found !<br>
                Try another username`);
        console.log("error");
                   return;
        } 
    
    const data=await response.json();
    profileContainer.style.display="block";
  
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
 fetchrepos(name);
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
    
    errorcontainer.style.display="block";
errorcontainer.innerHTML=`<div style="text-align:center
;font-weight:bold;
font-size:42px ;
color:#7f1d1d;
padding:50px
">
${message}
</div>`;
 profileContainer.style.display="none";

} 
async function  fetchrepos(name) {
    console.log("fetchrepos",name)
    repocontainer.innerHTML=`<p style="color:black;font-size:20px">Loading repositories...</p>`
    const repoUrl=`https://api.github.com/users/${name}/repos`;
    const response= await fetch(repoUrl);
    if(!response.ok){
        throw new Error("Failed");
    }
    const data= await response.json();
    console.log(data);  
  
 repocontainer.innerHTML="";
    const toprepos=data.sort((a,b)=>b.stargazers_count-a.stargazers_count).slice(0.5);
    toprepos.forEach(repo => {
        const card=document.createElement("div");
        card.innerHTML=`
        <h3>${repo.name}</h3>
        <p style="font-size:13px;color:#ccc">${repo.description? repo.description : "No description available"} </p>
       <div class="repo-info" > <span>Language: ${repo.language || "Unknown"}</span>
        <span>⭐ ${repo.stargazers_count}</span>`;
        card.classList.add("card");
        repocontainer.appendChild(card);
        
    });
  
        
    
}