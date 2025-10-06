

//login
function login(){

    mname=document.getElementById('managerid').value
    pass=document.getElementById('password').value

    if(mname=="" || pass==""){
        alert("please enter all fields")
    }
    else if(mname && pass in localStorage){
        alert('welcome'+ mname)
        window.location="./employeelist.html"
    }
    else{
        alert("please register...!")
        window.location="./register.html"
    }
}

function reg(){
     window.location="./register.html"
}

function employees(){
     window.location="./employeelist.html"
}
/* ---------------------------------------------------------------- */

//register

function registerman(){

    manid=document.getElementById("manid").value
    manname=document.getElementById("manager").value
    pass=document.getElementById("pass").value
    mail=document.getElementById("mail").value

     if(manid=="" |manname=="" || pass=="" || mail==""){
        alert("please enter all fields")
    }
    else if((manid&&manname&&pass&&mail) in localStorage){
        alert("user already registered....")
        alert("please login....")
        window.location="./login.html"
    }
    else{
        manager={
            managerid:manid,
            managername:manname,
            manpassword:pass,
            manmail:mail
        }

        localStorage.setItem(manager.managerid,JSON.stringify(manager));
        alert("Registration completed")
        alert("please login....")
        window.location="./login.html"
    }

}
function log(){
    window.location="./login.html"
}


/* ---------------------------------------------------------------- */

//emplist


function add(){

    empname=document.getElementById('empname').value
    empnum=document.getElementById('empnum').value
    if(empname=="" || empnum==""){
        alert("Please enter all fields...");
    }
    else{

        tr=document.createElement('tr');

        tr.innerHTML=`<tr class="border border-dark p-2" >
                 <td class="border border-dark p-2 fw-bold"> ${empname}
                    <button class="btn" onclick="update(this)"><i class="fa-solid fa-pencil"></i></button>
                    
                </td>

                <td class="border border-dark p-2 fw-bold"> ${empnum}
                  <button class="btn"  onclick="update(this)"><i class="fa-solid fa-pencil"></i></button>
                    
                    </td>
                    <td>
                         <button class="btn d-flex" onclick="del(this)"><i class="fa-solid fa-trash"></i></button>
                    </td>
                    </tr>`

                    document.getElementById('empname').value=""
                    document.getElementById('empnum').value=""

    }

 document.getElementById("empdetails").appendChild(tr)  

}

function update(em){
    tr=em.parentNode;
    console.log(tr);

    oldtext=tr.childNodes[0].textContent.trim();
    newtext=prompt("Update",oldtext)

    if(newtext !==null || newtext.trim()!==""){
        tr.childNodes[0].textContent=" "+newtext+" "
    }
}

function del(em){
   
     em.parentNode.previousElementSibling.previousElementSibling.remove()
     em.parentNode.previousElementSibling.remove()
     em.parentNode.remove()
    
}

function logout(){
    window.location='./login.html'
}