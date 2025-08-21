const form_container = document.getElementById("form_container");

const remove_form = document.querySelectorAll(".remove_form");
const appointment = document.getElementById("appointment");
const container = document.getElementById("container")
// const remove_form = document.getElementById("remove_form");

form_container.style.display = "none";
container.style.display = "none";

appointment.addEventListener("click", () => {
    // e.preventDefault();
    form_container.style.display = "grid";
    container.style.display = "grid";
});


   

const submit = document.getElementById("submit")
const F_name = document.getElementById("name")
const dob = document.getElementById("dob")
const gender = document.getElementById("gender")
const phone = document.getElementById("phone")
const email = document.getElementById("email")
const date = document.getElementById("date")
const time = document.getElementById("time")
const department = document.getElementById("depart")
const reason = document.getElementById("reason")
const id_display = document.getElementById("id_display")
const id = document.getElementById("id")
const show = document.getElementById("show")
const user_id = document.getElementById("user_id")
const appoint = document.getElementById("appoint")

id.style.display="none"
show.style.display="flex"
remove_form.forEach((remove)=>{
    remove.addEventListener(("click"),(e)=>{
        e.target.parentElement.parentElement.style.display="none"
        form_container1.style.display="none"
        form_container.style.display="none"
        form_container2.style.display="none"
    })
 })

    container.addEventListener("submit",(e)=>{
        e.preventDefault()
        let name_value = F_name.value;
        let dob_value = dob.value;
        let gender_value = gender.value;
        let phone_value = phone.value;
        let email_value = email.value;
        let date_value = date.value;
        let time_value = time.value;
        let dept_value = department.value;
        let reason_value = reason.value;


        console.log(name_value, dob_value, gender_value, phone_value, email_value, date_value, time_value, dept_value, reason_value);


        
   if(name_value && dob_value && gender_value && phone_value && email_value && date_value && time_value && dept_value && reason_value){

    let data_user ={
       user_name: name_value,
       user_dob: dob_value,
       user_gender: gender_value,
       user_phone: phone_value,
       user_email: email_value,
       user_date: date_value,
       user_time: time_value,
       user_dept: dept_value,
       user_reason: reason_value
    }
    
    if(data_user){
        let user_data2 = JSON.parse(localStorage.getItem("user1")) || [];
        localStorage.setItem("user1", JSON.stringify(user_data2));
        user_data2.push(data_user);
        alert("Appointment Booked Successfully!")
        window.location.replace("Appointment.html")


        F_name.value = "";
        dob.value = "";
        gender.value = "";
        phone.value = "";
        email.value = "";
        date.value = "";
        time.value = "";
        department.value = "";
        reason.value = "";
        
    }
   }
   else{
    alert("Fill the form")
   }
    });
    
    



    const form_container1 = document.getElementById("form_container1");
    const nav_login = document.getElementById("nav_login");
    const nav_signup = document.getElementById("nav_signup");
   
    const login_form = document.getElementById("login_form");
    const userid = document.getElementById("userid");
    const userpw = document.getElementById("userpw");
   
    const signup_form = document.getElementById("signup_form");
    const signup_userid = document.getElementById("signup_userid");
    const signup_username = document.getElementById("signup_username");
    const signup_userpw = document.getElementById("signup_userpw");
    const signup_usercpw = document.getElementById("signup_usercpw");
   
    const showpw = document.querySelectorAll(".showpw")
   
    const sign = document.getElementById("sign")
    const log = document.getElementById("log")
    const admin1 = document.getElementById("admin1")
    const form_container2 = document.getElementById("form_container2")
    const admin_login = document.getElementById("admin_login")
    const login_admin = document.getElementById("login_admin")
   
    form_container2.style.display="none"
    form_container1.style.display="none"
    login_form.style.display="none"
    signup_form.style.display="none"
   
    nav_login.addEventListener("click",()=>{
       form_container1.style.display="grid"
       login_form.style.display="flex"
       signup_form.style.display="none"
    })
    nav_signup.addEventListener("click",()=>{
       form_container1.style.display="grid"
       login_form.style.display="none"
       signup_form.style.display="flex"
    })
   
    log.addEventListener("click",()=>{
       form_container1.style.display="grid"
       login_form.style.display="flex"
       signup_form.style.display="none"
    })
   //  sign.addEventListener("click",()=>{
   //     form_container1.style.display="grid"
   //     login_form.style.display="none"
   //     signup_form.style.display="flex"
   //  })

    admin1.addEventListener("click", ()=>{
      form_container2.style.display="grid"
      admin_login.style.display="flex"
    })

   
   
    let check = true
    showpw.forEach((item)=>{
       item.addEventListener(("click"),(e)=>{
           if(check){
               e.target.previousElementSibling.setAttribute("type","text")
               check=false
               e.target.setAttribute("class","fa-solid fa-eye-slash showpw")
           }
           else{
               e.target.previousElementSibling.setAttribute("type","password")
               check= true
               e.target.setAttribute("class","fa-solid fa-eye showpw")
           }
       })
    })
   
    signup_usercpw.addEventListener("input",()=>{
     if(signup_userpw.value != signup_usercpw.value){
       signup_usercpw.parentElement.style.outline = "3px solid red"
     }
     else{
       signup_usercpw.parentElement.style.outline = "none"
     }
    })
   
   signup_form.addEventListener("submit",(e)=>{
      e.preventDefault()
   
      let signup_userid_value = signup_userid.value;
      let signup_username_value = signup_username.value;
      let signup_userpw_value = signup_userpw.value;
      let signup_usercpw_value = signup_usercpw.value;
   
      if(signup_userid_value && signup_username_value && signup_userpw_value && signup_usercpw_value){
         let signup_user ={
            user_id: signup_userid_value,
            user_name: signup_username_value,
            user_pw: signup_userpw_value
         }
   
         let user_data1 = JSON.parse(localStorage.getItem("user"))
         let user_data = JSON.parse(localStorage.getItem("user")) || []
   
         if(user_data1 == null){
            user_data.push(signup_user)
            localStorage.setItem("user", JSON.stringify(user_data))
         }
   
         else if(user_data){
            let checkuser = user_data.find((curData)=>{
               return curData.user_id == signup_userid_value
            })
            if(!checkuser){
               user_data.push(signup_user)
               localStorage.setItem("user", JSON.stringify(user_data))
            }
            else{
               alert("Already account exists!")
            }
   
            signup_userid.value = ""
            signup_username.value = ""
            signup_userpw.value = ""
            signup_usercpw.value = ""
         }
      }
      else{
         alert("Fill all input form")
      }
   })
   
   // --------------------------------------------------------------------------------------
   // login form
   login_form.addEventListener("submit", (e)=>{
      e.preventDefault()
   
      let login_userid_value = userid.value
      let login_userpw_value = userpw.value
   
      if(login_userid_value && login_userpw_value){
         let user_data = JSON.parse(localStorage.getItem("user")) || []
   
         if(user_data){
            let login_user = user_data.find((data)=>{
               return data.user_id == login_userid_value && data.user_pw == login_userpw_value
            })
   
            if(login_user){
               alert("login Successfully")
               localStorage.setItem("login_user", JSON.stringify(login_user))
               window.location.replace("admin.html")
               show.style.display="none"
               id.style.display="flex"
               id_display.innerHTML=userid.value;
            }
            else{
               alert("Userid not found")
            }
         }
      }
      else{
         alert("Enter Userid and password")
      }
   })
 

   if (!localStorage.getItem("adminData")) {
      localStorage.setItem("adminData", JSON.stringify([
         { name: "Dr. Kelvin Smith", Id: "kelvin123", pin: "123", Designation: "Cardiologist" },
         { name: "Dr. Kate Winslot", Id: "kate123", pin: "345", Designation: "Neurologist" },
         { name: "Dr. Helen Wilmore", Id: "helen123", pin: "567", Designation: "Dentist" },
      ]));
   }
   
   
document.addEventListener("DOMContentLoaded", function () {
   document.getElementById("login_admin").addEventListener("submit", function (event) {
       event.preventDefault();

       let adminIdValue = document.getElementById("adminid").value.trim();
       let adminPwValue = document.getElementById("adminpw").value.trim();

       if (adminIdValue === "" || adminPwValue === "") {
           alert("Please fill in both User ID and Password.");
           return;
       }

       // Retrieve admin data from local storage
       let adminData = JSON.parse(localStorage.getItem("adminData")) || [];

       let authenticatedUser = adminData.find(user => 
           adminIdValue === user.Id && adminPwValue === user.pin
       );
      //  user_id.innerText= adminIdValue

       if (authenticatedUser) {
           alert("Login Successful!");

           // Store logged-in user in local storage for session tracking
           localStorage.setItem("loggedInUser", JSON.stringify(authenticatedUser));

           setTimeout(() => {
               window.location.href = "admin.html";
           }, 500);


           id.style.display="none"
           show.style.display="flex"
           
       } else {
           alert("Incorrect User ID or Password. Please try again.");
       }
   });
});
