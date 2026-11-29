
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
var trigLessons = [
  {
    title: "1. Ratios",
    content: `
      <h2 style="margin-top: 0; font-family: fantasy;">Primary Ratios (SOH-CAH-TOA)</h2>
      <p>Trigonometric ratios connect an acute angle (&theta;) in a right triangle to its side lengths:</p>
      <p><b>Sin(&theta;)</b> = Opposite / Hypotenuse</p>
      <p><b>Cos(&theta;)</b> = Adjacent / Hypotenuse</p>
      <p><b>Tan(&theta;)</b> = Opposite / Adjacent</p>
    `
  },
  {
    title: "2. Reciprocals",
    content: `
      <h2 style="margin-top: 0; font-family: fantasy;">Reciprocal Ratios</h2>
      <p>Flip the three primary ratios upside down:</p>
      <p><b>Csc(&theta;)</b> = Hypotenuse / Opposite (1 / Sin)</p>
      <p><b>Sec(&theta;)</b> = Hypotenuse / Adjacent (1 / Cos)</p>
      <p><b>Cot(&theta;)</b> = Adjacent / Opposite (1 / Tan)</p>
    `
  },
  {
    title: "3. Standard Angles",
    content: `
      <h2 style="margin-top: 0; font-family: fantasy;">Standard Angles</h2>
      <p><b>0&deg;:</b> Sin = 0 | Cos = 1 | Tan = 0</p>
      <p><b>30&deg;:</b> Sin = 1/2 | Cos = &radic;3/2 | Tan = 1/&radic;3</p>
      <p><b>45&deg;:</b> Sin = &radic;2/2 | Cos = &radic;2/2 | Tan = 1</p>
      <p><b>60&deg;:</b> Sin = &radic;3/2 | Cos = 1/2 | Tan = &radic;3</p>
      <p><b>90&deg;:</b> Sin = 1 | Cos = 0 | Tan = Undefined</p>
    `
  }
];

function loadTrigLesson(index){
    var contentBox=document.querySelector("#trigContent");
    if(contentBox){
        contentBox.innerHTML=trigLessons[index].content;
    }
}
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
        deselectIcon(selectIcon);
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
