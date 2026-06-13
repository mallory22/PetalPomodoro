//variables
let reps = 0;
let timerID = null;
let ispaused = false;
let timeleft = 0;
let currentsessiontype = null;
let sessionduration = 0;
// elements
const timerdisplay = document.getElementById("timer-display");
const timerstatetext = document.getElementById("timer-state");
const flowerstage = document.getElementById("flower-stage");
const startbutton = document.getElementById("start-btn");
const pausebutton = document.getElementById("pause-btn");
const resetbutton = document.getElementById("reset-btn");

// input config
const workinput = document.getElementById("work-duration");
const shortbreakinput = document.getElementById("short-break-duration");
const longbreakinput = document.getElementById("long-break-duration");

// event listeners
startbutton.addEventListener("click", startTimer);
pausebutton.addEventListener("click", togglePause);
resetbutton.addEventListener("click", resetTimer);
//timer mechanism
function startTimer() {
    reps++;
    ispaused = false;
    pausebutton.disabled = false;
    pausebutton.textContent = "Pause";
    startbutton.disabled = true;

    const worksec = (parseInt(workinput.value) || 25 * 60);
    const shortbreaksec = (parseInt(shortbreakinput.value) || 5 * 60);
    const longbreaksec = (parseInt(longbreakinput.value) || 20 * 60);

    if (reps % 8 === 0) {
        timeleft = longbreaksec;
        currentsessiontype = "long break";
        timerstatetext.textContent = "Long Break";
        timerstatetext.style.color = "#d4f5d1";
    } else if (reps % 2 === 0) {
        timeleft = shortbreaksec;
        currentsessiontype = "short break";
        timerstatetext.textContent = "Short Break";
        timerstatetext.style.color = "#f5d4d1";
    } else {
        timeleft = worksec;
        currentsessiontype = "work";
        timerstatetext.textContent = "Work Time";
        timerstatetext.style.color = "#f082b0";
    }
    sessionduration = timeleft;
    runcountdown();
}
// countdown function
function runcountdown() {
    if (timerID) clearInterval(timerID);

    timerID = setInterval(() => {
        if (!ispaused) {
            timeleft--;
            updatedisplay(timeleft);
            updateflower();

            if (timeleft <= 0) {
                clearInterval(timerID);
                handlesessionend();
            }
        }
    }, 1000);
}

// pause and resume function
function handlepauseresume() {
    if (ispaused) {
        ispaused= true;
        pausebutton.textContent = "Resume";
    } else {
        ispaused = false;
        pausebutton.textContent = "Pause";
    }
}
//reset function
function resetTimer() {
    if (timerID) clearInterval(timerID);
    reps = 0;
    ispaused = false;
    timeleft = 0;
    currentsessiontype = null;
    
    timerdisplay.textContent = "00:00";
    timerstatetext.textContent = "Timer";
    timerstatetext.style.color = "";
    flowerstage.textContent = "🌱";
    startbutton.disabled = false;
    pausebutton.disabled = true;
    pausebutton.textContent = "Pause";
}
// ui format and updates
function updatedisplay(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    const displayMin = min < 10 ? `0${min}` : min;
    const displaySec = sec < 10 ? `0${sec}` : sec;
    timerdisplay.textContent = `${displayMin}:${displaySec}`;
}   
function updateflower() {
    if (currentsessiontype === "work") {
        flowerstage.textContent = "⏳";
        return;
    }
    const elapsed = sessionduration - timeleft;
    const progress = elapsed / sessionduration;

    if (progress < 0.33) {
        flowerstage.textContent = "🌱"
    } else if (progress < 0.66) {
            flowerstage.textContent = "🌿";
    } else {
            flowerstage.textContent = "🌸";
    }
}

function handlesessionend() {
    if (currentsessiontype === "work") {
        flowerstage.textContent = "💐";

        let totalworksessions = Math.floor(reps / 2) + 1;
    } else {
        flowerstage.textContent = "🌱";
    }

    starttimer();
}

// additional features
const notesbutton = document.getElementById("notes-btn");
const notesmodal = document.getElementById("notes-modal");
const notesclose = document.getElementById("notes-close");
const savenotesbutton = document.getElementById("save-notes-btn");
const notebox = document.getElementById("notes-box");

const calendarbutton = document.getElementById("calendar-btn");
const calendarmodal = document.getElementById("calendar-modal");
const calendarclose = document.getElementById("calendar-close");
const datepicker = document.getElementById("datepicker");
const savedatebutton = document.getElementById("save-date-btn");
const saveddatescontainer = document.getElementById("saved-dates");
const nodatestext = document.getElementById("no-dates-text");

const audiobutton = document.getElementById("audio-btn");
const bgaudio = document.getElementById("bg-audio");
let audioisplaying = false;
let saveddateslist = [];

const todaystr = new Date().toISOString().split("T")[0];
datepicker.min = todaystr;
// notes
notesbutton.addEventListener("click",() => notesmodal.classList.remove("hidden"));
notesclose.addEventListener("click",() => notesmodal.classList.add("hidden"));

savenotesbutton.addEventListener("click", () => {
    const notecontent = notebox.value;
    console.log("Saved note:", notecontent);
    localStorage.setItem("petal_pomodoro_note", notecontent);
    alert("Note saved!");
    notesmodal.classList.add("hidden");

});
if (localStorage.getItem("petal_pomodoro_note")) {
    notebox.value = localStorage.getItem("petal_pomodoro_note");

}
// calendar
calendarbutton.addEventListenerListener("click", () => calendarmodal.classList.remove("hidden"));
calendarclose.addEventListener("click", () => calendarmodal.classList.add("hidden"));

savedatebutton.addEventListener("click", () => {
    const selecteddate = datepicker.value;
    if (!selecteddate) {
        alert("Please select a valid date.");
        return;
    }
    if (selecteddate <= todaystr) {
        alert("Please select a future date.");
        return;
    }
    if (saveddateslist.includes(selecteddate)) {
        alert("${selecteddate} is already saved.");