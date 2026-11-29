
function updatetime() {
    var time = new Date().toLocaleString();
    var timetext = document.querySelector("#LiveTime");
    if (timetext) {
        timetext.innerHTML = time;
    }
}
updatetime();
setInterval(updatetime, 1000);

var welcomeScreen = document.querySelector("#welcome");
var welcomeScreenClose = document.querySelector("#welcomeclose");
var welcomeScreenOpen = document.querySelector("#welcomeopen");
var trigscreen=document.querySelector("#trig")
var trigclose=document.querySelector("#trigclose")
var biggestIndex=10;
var topbar=document.querySelector("#top")

function openwindow(element){
    element.style.display="flex";
    biggestIndex++;
    element.style.zIndex=biggestIndex;
    topbar.style.zIndex=biggestIndex+1;
}
function handlewindowtap(element){
    biggestIndex++
    element.style.zIndex=biggestIndex
    topbar.style.zIndex=biggestIndex+1;
    if(selectedIcon){
        deselectIcon(selectIcon)
    }
}

function addwindowtaphandling(element){
    element.addEventListener("mousedown",function(){
        handlewindowtap(element)
});
}
addwindowtaphandling(welcomeScreen)
addwindowtaphandling(trigscreen)
trigclose.addEventListener("click",function(){
    closewindow(trigscreen);
});
DragElement1(trigscreen);
function closewindow(element) {
    element.style.display = "none";
}

function openwindow(element) {
    element.style.display = "flex";
}

welcomeScreenClose.addEventListener("click", function() {
    closewindow(welcomeScreen);
});

welcomeScreenOpen.addEventListener("click", function() {
    openwindow(welcomeScreen);
});

DragElement1(welcomeScreen);

function DragElement1(element) {
    var initialX = 0;
    var initialY = 0;
    var newX = 0;
    var newY = 0;

    var header = document.getElementById(element.id + "header");
    if (header) {
        header.onmousedown = startdragging;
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

var selectedIcon = undefined;

function selectIcon(element) {
    if (selectedIcon && selectedIcon !== element) {
        deselectIcon(selectedIcon);
    }
    element.classList.add("selected");
    selectedIcon = element;
}

function deselectIcon(element) {
    element.classList.remove("selected");
    selectedIcon = undefined;
}

function handleIconTap(element, targetWindow) {
    if (element.classList.contains("selected")) {
        deselectIcon(element);
        if (targetWindow) {
            openwindow(targetWindow);
        }
    } else {
        selectIcon(element);
    }
}
