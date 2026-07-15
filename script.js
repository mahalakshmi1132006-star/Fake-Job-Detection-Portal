// ======================================
// JobShield AI
// script.js - Part 1
// ======================================

// Dashboard Statistics

let totalChecked = 0;
let safeJobs = 0;
let scamJobs = 0;
let totalReports = 3;

// ======================================
// Scroll to Verification Section
// ======================================

function scrollToVerify(){

    document.getElementById("verify").scrollIntoView({

        behavior:"smooth"

    });

}

// ======================================
// Verify Job
// ======================================

function verifyJob(){

    let company =
    document.getElementById("company").value.trim();

    let website =
    document.getElementById("website").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let salary =
    Number(document.getElementById("salary").value);

    let interview =
    document.getElementById("interview").value;

    let risk = 0;

    // ----------------------------
    // Company Name
    // ----------------------------

    if(company === ""){

        alert("Please enter company name.");

        return;

    }

    // ----------------------------
    // Website Validation
    // ----------------------------

    if(
        website.startsWith("https://")
    ){

        risk += 0;

    }

    else{

        risk += 10;

    }

    // ----------------------------
    // Email Validation
    // ----------------------------

    if(

        email.includes("@gmail.com") ||

        email.includes("@yahoo.com") ||

        email.includes("@outlook.com")

    ){

        risk += 25;

    }

    // ----------------------------
    // Salary Check
    // ----------------------------

    if(salary > 2500000){

        risk += 15;

    }

    // ----------------------------
    // Interview Platform
    // ----------------------------

    if(

        interview === "WhatsApp" ||

        interview === "Telegram"

    ){

        risk += 20;

    }

    // ======================================
    // Scam Checklist
    // ======================================

    if(document.getElementById("money").checked){

        risk += 40;

    }

    if(document.getElementById("aadhaar").checked){

        risk += 10;

    }

    if(document.getElementById("pan").checked){

        risk += 10;

    }

    if(document.getElementById("offer").checked){

        risk += 15;

    }

    if(document.getElementById("training").checked){

        risk += 20;

    }

    if(document.getElementById("urgent").checked){

        risk += 20;

    }

    // Maximum

    if(risk > 100){

        risk = 100;

    }

    showResult(risk);

}
// ======================================
// JobShield AI
// script.js - Part 2
// ======================================

// Display Risk Result

function showResult(risk){

    let score = document.getElementById("riskScore");
    let message = document.getElementById("riskMessage");

    score.classList.remove("safe");
    score.classList.remove("medium");
    score.classList.remove("high");

    score.innerHTML = risk + "%";

    if(risk <= 25){

        score.classList.add("safe");

        message.innerHTML =
        "✅ Low Risk - This job appears safer. Always verify through the company's official careers page.";

        safeJobs++;

    }

    else if(risk <= 60){

        score.classList.add("medium");

        message.innerHTML =
        "⚠ Medium Risk - Be careful. Verify the recruiter and avoid paying any money.";

        scamJobs++;

    }

    else{

        score.classList.add("high");

        message.innerHTML =
        "🚨 High Risk - This job has several warning signs. Do not share personal documents or pay fees.";

        scamJobs++;

    }

    totalChecked++;

    updateDashboard();

    saveHistory(risk);

}

// ======================================
// Dashboard Update
// ======================================

function updateDashboard(){

    document.getElementById("checkedJobs").innerHTML =
    totalChecked;

    document.getElementById("safeJobs").innerHTML =
    safeJobs;

    document.getElementById("scamJobs").innerHTML =
    scamJobs;

    document.getElementById("reports").innerHTML =
    totalReports;

}

// ======================================
// Save History
// ======================================

function saveHistory(risk){

    let company =
    document.getElementById("company").value;

    let email =
    document.getElementById("email").value;

    let website =
    document.getElementById("website").value;

    let history = JSON.parse(
        localStorage.getItem("jobHistory")
    ) || [];

    history.push({

        company:company,

        email:email,

        website:website,

        risk:risk,

        date:new Date().toLocaleString()

    });

    localStorage.setItem(

        "jobHistory",

        JSON.stringify(history)

    );

}

// ======================================
// Show Console History
// (Temporary)
// ======================================

function loadHistory(){

    let history = JSON.parse(

        localStorage.getItem("jobHistory")

    ) || [];

    console.log("Verification History");

    console.table(history);

}

// ======================================
// Run when page loads
// ======================================

window.onload = function(){

    loadHistory();

    updateDashboard();

};
// ======================================
// JobShield AI
// script.js - Part 3 (Final)
// ======================================

// ----------------------------
// Show Verification History
// ----------------------------

function displayHistory(){

    let history = JSON.parse(localStorage.getItem("jobHistory")) || [];

    let container = document.getElementById("historyContainer");

    if(container == null){

        return;

    }

    if(history.length == 0){

        container.innerHTML = "<p>No verification history available.</p>";

        return;

    }

    container.innerHTML = "";

    history.reverse().forEach(function(item){

        let color = "green";

        let status = "Safe";

        if(item.risk > 25 && item.risk <= 60){

            color = "orange";

            status = "Medium Risk";

        }

        if(item.risk > 60){

            color = "red";

            status = "High Risk";

        }

        container.innerHTML += `

        <div class="card">

            <h3>${item.company}</h3>

            <p><b>Email:</b> ${item.email}</p>

            <p><b>Website:</b> ${item.website}</p>

            <p><b>Checked:</b> ${item.date}</p>

            <h2 style="color:${color};">

                ${item.risk}% - ${status}

            </h2>

        </div>

        <br>

        `;

    });

}

// ----------------------------
// Clear History
// ----------------------------

function clearHistory(){

    let result = confirm("Delete all verification history?");

    if(result){

        localStorage.removeItem("jobHistory");

        displayHistory();

        alert("History Deleted Successfully.");

    }

}

// ----------------------------
// Dark Mode
// ----------------------------

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}

// ----------------------------
// Random Cyber Tip
// ----------------------------

const tips = [

"Never pay money for a job interview.",

"Always verify recruiter email domain.",

"Check the company's official careers page.",

"Don't share Aadhaar before verification.",

"Avoid WhatsApp-only interviews.",

"Research the company on LinkedIn.",

"Beware of unrealistic salary offers.",

"Read employee reviews before applying."

];

function showTip(){

    let box = document.getElementById("tipBox");

    if(box){

        let random = Math.floor(Math.random()*tips.length);

        box.innerHTML =

        "<b>💡 Safety Tip:</b><br><br>" +

        tips[random];

    }

}

// ----------------------------
// Form Reset
// ----------------------------

function clearForm(){

    document.getElementById("company").value="";

    document.getElementById("website").value="";

    document.getElementById("email").value="";

    document.getElementById("salary").value="";

    document.getElementById("interview").selectedIndex=0;

    document.querySelectorAll("input[type='checkbox']").forEach(function(c){

        c.checked=false;

    });

}

// ----------------------------
// Initialize
// ----------------------------

window.onload = function(){

    loadHistory();

    updateDashboard();

    displayHistory();

    showTip();

};
