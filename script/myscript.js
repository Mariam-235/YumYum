function validation() {
    var valid = true;
    formLabels = document.getElementsByTagName("label");
    var fullName = document.regForm.fullName.value;
    if (fullName === "") {
        formLabels[0].innerHTML = "Full Name: * [required]";
        formLabels[0].style.color = "red";
        valid = false;
    }
    else if (!isNaN(fullName)){
        formLabels[0].innerHTML = "Full Name: * [Text Only]";
        formLabels[0].style.color = "red";
        valid = false;
    }
    else{
        formLabels[0].innerHTML = "Full Name: * ";
        formLabels[0].style.color = "black";
        valid = (valid) ? true :false;
    }
     var email = document.regForm.email.value;
     var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (email === "") {
        formLabels[1].innerHTML = "Email: * [required]";
        formLabels[1].style.color = "red";
        valid = false;
    }
    else if (!re.test(email)){
        formLabels[1].innerHTML = "Email: * [Incorrect Email]";
        formLabels[1].style.color = "red";
        valid = false;
    }
    else{
         formLabels[1].innerHTML = "Email: *";
        formLabels[1].style.color = "black";
        valid = (valid) ? true :false;
    }
    
    var password = document.regForm.password.value;
    if (password === "") {
        formLabels[2].innerHTML = "Password: * [required]";
        formLabels[2].style.color = "red";
        valid = false;
    }
    else if (password.length<8) {
        formLabels[2].innerHTML = "Password: * [Must be > 8]";
        formLabels[2].style.color = "red";
        valid = false;
    }
    else{
        formLabels[2].innerHTML = "Password: *";
        formLabels[2].style.color = "black";
        valid = (valid) ? true :false;
    }
    var age = document.regForm.age.value;
    if (age<0 || age>100) {
        formLabels[3].innerHTML = "Age:  [Must be between 0 and 100]";
        formLabels[3].style.color = "red";
        valid = false;
    }
    else{
        formLabels[3].innerHTML = "Age: ";
        formLabels[3].style.color = "black";
        valid = (valid) ? true :false;
    }
    var mobile = document.regForm.mobile.value;
    if (isNaN(mobile)) {
        formLabels[4].innerHTML = "mobile:  [Numbers Only]";
        formLabels[4].style.color = "red";
        valid = false;
    }
    else{
        formLabels[4].innerHTML = "mobile: ";
        formLabels[4].style.color = "black";
        valid = (valid) ? true :false;
    }
 return valid;
}     

 function checkPasswordStrength(password) {
    const strengthDiv = document.getElementById('passwordStrength');
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    if (password.length === 0) {
      strengthDiv.textContent = "";
      strengthDiv.className = "";
      return;
    }

    switch (strength) {
      case 0:
      case 1:
        strengthDiv.textContent = "Weak";
        strengthDiv.className = "weak";
        break;
      case 2:
        strengthDiv.textContent = "Medium";
        strengthDiv.className = "medium";
        break;
      case 3:
      case 4:
      case 5:
        strengthDiv.textContent = "Strong";
        strengthDiv.className = "strong";
        break;
    }
  }


function clear2(){
     var myLabels = new Array();
  myLabels[0] = "Full Name: *";
  myLabels[1] = "Email: *";
  myLabels[2] = "Password: *";
  myLabels[3] = "Age:";
  myLabels[4] = "Mobile:";

  for (var i = 0; i < myLabels.length; i++) {
    formLabels[i].innerHTML = myLabels[i];
    formLabels[i].style.color = "black"; 
  }
}
function openMenu() {
document.getElementById("sideMenu").style.width = "200px";
}
function closeMenu() {
document.getElementById("sideMenu").style.width = "0";
}        


var i =1;
window.onload = function () {
    setInterval(next, 3000);
};
function next(){
    if (i==4){
        i=1;
    }
    else{
        i++;
    }
    document.getElementById("slideshow").src="images/"+i+".jpg";
}
function prev(){
    if (i==1){
        i=4;
    }
    else{
        i--;
    }
    document.getElementById("slideshow").src = "images/" + i + ".jpg";

}
setInterval(next,3000);

function myFunction() {
   var element = document.body;
   element.classList.toggle("dark-mode");
}


  document.addEventListener('DOMContentLoaded', () => {
  const zoomableImage = document.querySelector('.zoomable');

  zoomableImage.addEventListener('click', () => {
    zoomableImage.classList.toggle('zoomed');
  });
});
  