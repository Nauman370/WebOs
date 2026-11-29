function updatetime() {
    var time = new Date().toLocaleString();
    var timetext = document.querySelector("#LiveTime");
    timetext.innerHTML = time;
}
updatetime();
setInterval(updatetime, 1000);

DragElement1(document.getElementById("welcome"));

var welcomeScreen=document.querySelector("#welcome")
function closewindow(element){
    element.style.display="none"

}
function openwindow(element){
    element.style.display="flex"
}
var selectedIcon=undefined

var welcomeScreenClose=document.querySelector("#welcomeclose")
var welcomeScreenOpen=document.querySelector("#welcomeopen")

welcomeScreenClose.addEventListener ("click",function() {

    closewindow(welcomeScreen)
})
welcomeScreenOpen.addEventListener("click",function(){
    openwindow(welcomeScreen)
})

function DragElement1(element) {
    var initialX = 0;
    var initialY = 0;
    var newX = 0;
    var newY = 0;

    if (document.getElementById(element.id + "header")) {
        document.getElementById(element.id + "header").onmousedown = startdragging;
    } else {
        element.onmousedown = startdragging;
    }

    function startdragging(e) {
        e = e || window.event;
        e.preventDefault();

        initialX = e.clientX;
        initialY = e.clientY;

        document.onmouseup = stopDragging;
        document.onmousemove = DragElement; 
    }

    function DragElement(e) {
        e = e || window.event;
        e.preventDefault();

        newX = initialX - e.clientX;
        newY = initialY - e.clientY;

        initialX = e.clientX;
        initialY = e.clientY;

        element.style.top = (element.offsetTop - newY) + "px";
        element.style.left = (element.offsetLeft - newX) + "px";
    }

    function stopDragging() {
        document.onmouseup = null; 
        document.onmousemove = null;
    }
}
