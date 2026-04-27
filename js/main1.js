var wakeuptime;
var dstime;
var sleeptime;
var noon = 12;

function showCurrentTime(){
    var clock = document.getElementById('clock');

    var currentTime = new Date();

    var hours = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();

    var meridian = "AM";
    if(hours >= noon){
        meridian = "PM";
    }

    if(minutes<10){
        minutes = "0" + minutes;
    }
    if(seconds<10){
        seconds = "0" + seconds;
    }

    var clockTime = hours + ":" + minutes + ":"+seconds + meridian;
    clock.innerText = clockTime;
    changeImage();
}
function changeImage(){
    var time = new Date().getHours();
    var imageHTML = document.getElementById("timeImage");
    var image = "images/ds_clock.png"; //default image

    if(time === wakeuptime ){
        image = "images/morning.gif";
        console.log("morning");
    }
    else if(time === dstime){
        image = "images/class.gif";
        console.log("class")
    }
    else if(time === sleeptime){
        image = "images/night.gif";
        console.log("night")
    }
    imageHTML.src = image;
}

function updateClock(){
    var wakeUpTimeSelector = document.getElementById('wakeUpTimeSelector');
    wakeuptime = parseInt(wakeUpTimeSelector.value);

    var sleepTimeSelector = document.getElementById('sleepTimeSelector');
    sleeptime = parseInt(sleepTimeSelector.value);

    var dsTimeSelector = document.getElementById('dsTimeSelector');
    dstime = parseInt(dsTimeSelector.value);
}

updateClock();
var saveButton = document.getElementById('saveButton');
saveButton.addEventListener("click",updateClock)



setInterval(showCurrentTime,1000);

