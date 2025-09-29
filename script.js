//<!--<alert("loading...")--!>;
function addWorkExperience(){
    //console.log("Adding new field");
    let newNode=document.createElement('textarea');
    newNode.classList.add('form-control');
    newNode.classList.add('weField');
    newNode.classList.add('mt-2');
    //newNode.setAttribute("rows",3);
    newNode.setAttribute("placeholder","Enter here");
    let weOb=document.getElementById("we");
    let weAddbuttonOb=document.getElementById("weAddButton");
    weOb.insertBefore(newNode,weAddbuttonOb);
}

function addAcademicQualification(){
    let newNode=document.createElement('textarea');
    newNode.classList.add('form-control');
    newNode.classList.add('eqField');
    newNode.classList.add('mt-2');
    newNode.setAttribute("rows",3);
    newNode.setAttribute("placeholder","Enter here");
    let eqOb=document.getElementById("eq");
    let eqAddbuttonOb=document.getElementById("eqAddButton");
    eqOb.insertBefore(newNode,eqAddbuttonOb);
    
}
function addSkills(){
    let newNode=document.createElement('textarea');
    newNode.classList.add('form-control');
    newNode.classList.add('skillsField');
    newNode.classList.add('mt-2');
    newNode.setAttribute("rows",3);
    newNode.setAttribute("placeholder","Enter here");
    let sOb=document.getElementById("s");
    let sAddbuttonOb=document.getElementById("sAddButton");
    sOb.insertBefore(newNode,sAddbuttonOb);
}

//generating cv

function generateResume(){
    //console.log("generating cv");
    let nameField=document.getElementById("fullName").value;

    let nameT=document.getElementById("nameT").innerHTML=nameField;
    let nameT2=document.getElementById("nameT2").innerHTML=nameField;

    //let contact=document.getElemenById("phoneNumber").value;
    //let contactT=document.getElementById("contactT").innerHTML=contact;

    //let email=document.getElementById("emailAddress").value;
   // let emailT=document.getElementById("emailT").innerHTML=email;
    // Personal Info
   // document.getElementById("nameT").innerHTML = document.getElementById("fullName").value;
    //document.getElementById("nameT2").innerHTML = document.getElementById("fullName").value;
    document.getElementById("contactT").innerHTML = document.getElementById("phoneNumber").value;
    document.getElementById("emailT").innerHTML = document.getElementById("emailAddress").value;
    document.getElementById("addressT").innerHTML = document.getElementById("contactField").value;
   //link
    document.getElementById("fbT").innerHTML = document.getElementById("fbField").value;
    document.getElementById("fbT").href = document.getElementById("fbField").value;

    document.getElementById("linkedinT").innerHTML = document.getElementById("linkedinField").value;
    document.getElementById("linkedinT").href = document.getElementById("linkedinField").value;

    document.getElementById("instaT").innerHTML = document.getElementById("InstagramField").value;
    document.getElementById("instaT").href = document.getElementById("InstagramField").value;
    // Objective
    document.getElementById("objectiveT").innerHTML = document.getElementById("Objective").value;

    // Work Experience
    let wes=document.getElementsByClassName("weField");
    let str="";
    for(let e of wes){
        str=str+`<li> ${e.value} </li>`;
    }
    document.getElementById("weT").innerHTML=str;
    // Academic Qualifications
    let aqs=document.getElementsByClassName("eqField");
    let str1="";
    for(let e of aqs){
        str1=str1+`<li> ${e.value} </li>`;
    }
    document.getElementById("eqT").innerHTML=str1;
    //skills
    let sks=document.getElementsByClassName("skillsField");
    let str2="";
    for(let e of sks){
        str2=str2+`<li> ${e.value} </li>`;
    }
    document.getElementById("sT").innerHTML=str2;
    //print cv
    document.getElementById("cv-form").style.display="none";
    document.getElementById("cv-template").style.display="block";

//code for sellecting photo
    let file=document.getElementById("imgField").files[0];
    console.log(file);
    let reader=new FileReader();
    reader.readAsDataURL(file);
    console.log(reader.result);
    //set the image to template
    reader.onloadend=function(){
    document.getElementById("imgT").src=reader.result;
    };
}
function downloadCV() {
    const cvElement = document.getElementById("cv-template");

    // button hide kore dibo jate print-e na ashe
    const downloadBtn = cvElement.querySelector("button");
    if (downloadBtn) downloadBtn.style.display = "none";

    // Notun window open kore cv-template er content pathabo
    const printWindow = window.open('', '', 'height=800,width=1000');
    printWindow.document.write('<html><head><title>CV Preview</title>');

    // Bootstrap + custom CSS add
    printWindow.document.write(`
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet">
        <link rel="stylesheet" href="style.css">
        <style>
            @media print {
                button { display: none !important; } /* kono button dekhabe na */
                body { background: white !important; }
            }
        </style>
    `);

    printWindow.document.write('</head><body>');
    printWindow.document.write(cvElement.outerHTML);  // shudhu CV part
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    // CSS load howar por print preview dibe
    printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
    };

    // abar button abar visible kore dibo
    if (downloadBtn) downloadBtn.style.display = "block";
}

