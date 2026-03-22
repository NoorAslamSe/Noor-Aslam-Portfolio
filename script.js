
//  ---------------About Section----------------------
 var tablinks = document.getElementsByClassName("tab-links");
        var tabcontents = document.getElementsByClassName("tab-contents");
        function opentab(tabname){
            for(tablink of tablinks){
                tablink.classList.remove("active-links");
            }
            for(tabcontent of tabcontents){
                tabcontent.classList.remove("active-tab");
            }
            event.currentTarget.classList.add("active-links");
            document.getElementById(tabname).classList.add("active-tab");
        };
// mobile menu script
var menu = document.querySelector("nav ul");
var openmenu = document.getElementById("openmenu");
var closemenu = document.getElementById("closemenu");
// openmenu.addEventListener("click", () =>{
//     menu.computedStyleMap.right = "0";
// })
openmenu.onclick = function (){
    menu.style.right = "0";
};
closemenu.onclick = function(){
    menu.style.right = "-200px";
};