const nav = document.createElement("nav");

const logo = document.createElement("h2");
logo.textContent= "S.U CLINIC";
nav.appendChild(logo);

const navLinks = document.createElement("ul");
["Home", "Course", "Career Advice", "Company"].forEach(element => {
  const li = document.createElement("li");
  li.textContent= element;
  navLinks.appendChild(li);
});
nav.appendChild(navLinks);

const buttonDiv = document.createElement("div");
buttonDiv.className="buttons";
const loginBtn = document.createElement("button");
loginBtn.textContent="Login";
loginBtn.className="btn-login";
const registerBtn = document.createElement("button");
registerBtn.textContent="Register";
registerBtn.className = "btn-register";
buttonDiv.appendChild(loginBtn);
buttonDiv.appendChild(registerBtn);
nav.appendChild(buttonDiv);

document.body.appendChild(nav);


const container = document.createElement("div");
container.className="container";

const textSection = document.createElement("div");
textSection.className= "text-section";
const heading = document.createElement("h1");
heading.textContent = "Find your Dream job with us";
const para = document.createElement("p");
para.textContent = "Find job on us, the job search app built to help you every step of the way. Get free access to millions of job postings personalise your search and submit job applications."


const searchBox = document.createElement("div");
searchBox.className = "search-box"

const jobInput = document.createElement("input");
jobInput.type = "text";
jobInput.placeholder = "Job or keyword";

const locationInput = document.createElement("input");
locationInput.type = "text";
locationInput.placeholder = "City or zip code";

const searchBtn = document.createElement("button");
searchBtn.textContent ="Search";


searchBox.appendChild(jobInput);
searchBox.appendChild(locationInput);
searchBox.appendChild(searchBtn);


textSection.appendChild(heading);
textSection.appendChild(para);
textSection.appendChild(searchBox);


const imageSection = document.createElement("div");
imageSection.className = "image-section";
const img = document.createElement("img");
img.src = "image/find-job-concept-photo-removebg-preview.png";
img.alt = "job search image";
imageSection.appendChild(img); 






container.appendChild(textSection);
container.appendChild(imageSection);
document.body.appendChild(container);