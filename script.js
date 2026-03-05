function openCards() {
    let allElems = document.querySelectorAll(".elem");
    let fullElemPage = document.querySelectorAll(".fullelem");
    let fullElemPageBackBtn = document.querySelectorAll(".fullelem .back");

    allElems.forEach(function (e) {
        e.addEventListener("click", function () {
            fullElemPage[e.id].style.display = "block";

        })
    })

    fullElemPageBackBtn.forEach(function (back) {
        back.addEventListener("click", function () {
            fullElemPage[back.id].style.display = 'none'

        })
    })
}
openCards();

let form = document.querySelector(".addtask form");
let taskInput = document.querySelector(".addtask form input");
let taskArea = document.querySelector(".addtask form textarea");
let taskCheckBox = document.querySelector(".addtask form #check");

// ToDo list
function toDoList() {

    // Adding localStorage 
    var currentTask = []
    if (localStorage.getItem("currentTask")) {
        currentTask = JSON.parse(localStorage.getItem("currentTask"))
    }
    else {
        console.log('task is empty');
    }

    // Add task to allTasks
    function renderTask() {
        localStorage.setItem("currentTask", JSON.stringify(currentTask))
        let allTasks = document.querySelector(".alltasks");
        var sum = '';
        currentTask.forEach(function (e, idx) {
            sum += `<div class="task">
                        <h4>${e.task} <span class="${e.imp}">imp</span></h4>
                        <button id="${idx}">Mark as Completed</button>
                    </div>`

        })

        allTasks.innerHTML = sum;

        // Task delete feature
        var markCompletedBtn = document.querySelectorAll(".task button");
        markCompletedBtn.forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentTask.splice(btn.id, 1);
                renderTask();
            })
        })
    }
    renderTask();

    // When form is get submitted task will be added in alltasks
    form.addEventListener("submit", function (dets) {
        dets.preventDefault();
        // console.log(taskInput.value);
        // console.log(taskArea.value);
        // console.log(taskCheckBox.checked);
        currentTask.push(
            {
                task: taskInput.value,
                details: taskArea.value,
                imp: taskCheckBox.checked
            }
        )

        taskInput.value = ''
        taskArea.value = ''
        taskCheckBox.checked = false
        renderTask();

    })



}
toDoList();


// Daily Plnner
function dayPlanner() {
    let dailyPlanner = document.querySelector('.day-planner');
    var dayPlannerData = JSON.parse(localStorage.getItem("dayPlannerData")) || {};

    let hours = Array.from({ length: 18 }, (elem, idx) => `${6 + idx}:00 - ${7 + idx}:00`)

    let hr = '';
    hours.forEach(function (e, idx) {
        var saveData = dayPlannerData[idx] || '';

        hr += `<div class="day-planner-time">
    <p>${e}</p>
    <input id="${idx}" type="text" placeholder="..." value=${saveData}>
    </div>`

    })

    // console.log(dayPlannerData);

    dailyPlanner.innerHTML = hr;
    var dayPlannerInput = document.querySelectorAll(".day-planner input");

    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            dayPlannerData[elem.id] = elem.value
            localStorage.setItem("dayPlannerData", JSON.stringify(dayPlannerData))
        })

    })

}
dayPlanner();


// Motivation
function motivationalPage() {
    var MotivationQuote = document.querySelector(".motivation-2 h1")
    var MotivationAuthor = document.querySelector(".motivation-3 h2")


    async function getQuote() {
        try {
            const res = await fetch(
                'https://corsproxy.io/?' +
                encodeURIComponent('https://type.fit/api/quotes')
            );

            const data = await res.json();

            const random = data[Math.floor(Math.random() * data.length)];
            MotivationQuote.innerHTML = random.text
            MotivationAuthor.innerHTML = random.author

        } catch (err) {
            console.error(err);
        }

    }

    // Page load hote hi run hoga
    getQuote();
}
motivationalPage();



// Pomodoro Page
function pomodoroTimer() {
    let timer = document.querySelector(".pomo-timer h1");
    let startBtn = document.querySelector(".pomo-timer .start");
    let pauseBtn = document.querySelector(".pomo-timer .pause");
    let resetBtn = document.querySelector(".pomo-timer .reset");
    let session = document.querySelector(".pomodoro-fullpage .session");
    let isWorkSession = true
    let totalSecond = 25 * 60
    let timerInterval = null

    function upDateTime() {
        let minutes = Math.floor(totalSecond / 60)
        let seconds = totalSecond % 60
        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`

    }


    function setTimer() {
        clearInterval(timerInterval)
        if (isWorkSession) {

            timerInterval = setInterval(function () {
                if (totalSecond > 0) {
                    totalSecond--;
                    upDateTime();
                }
                else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = "05:00"
                    totalSecond = 5 * 60
                    session.innerHTML = "Break Time";
                    session.style.backgroundColor = "#ee4444";


                }
            }, 1000)
        }
        else {


            timerInterval = setInterval(function () {
                if (totalSecond > 0) {
                    totalSecond--;
                    upDateTime();
                }
                else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = "25:00"
                    totalSecond = 25 * 60
                    session.innerHTML = "Work Time";
                    session.style.backgroundColor = "#2270c2";

                }
            }, 1000)
        }
    }


    function pauseTimer() {
        clearInterval(timerInterval)
    }

    function resetTimer() {
        clearInterval(timerInterval);
        totalSecond = 25 * 60;
        upDateTime();
    }
    startBtn.addEventListener("click", setTimer)
    pauseBtn.addEventListener("click", pauseTimer)
    resetBtn.addEventListener("click", resetTimer)
}
pomodoroTimer();


// Weather 
function weatherFunctionality(){
let apikey = `6070bc545b1a454a99b62341260303`
var header1Time = document.querySelector(".header1 h1");
var header1Date = document.querySelector(".header1 h2");
var header2Temp = document.querySelector(".header2 h2");
var header2Condition = document.querySelector(".header2 h4");
var header2Humidity = document.querySelector(".header2 #humidity");
var header2Wind = document.querySelector(".header2 #wind");
var data = null;
async function weatherApi(city) {
    let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`)
    data = await response.json();
    console.log(data.current);
    
    header2Temp.innerHTML = `${data.current.temp_c}°C`;
    header2Condition.innerHTML = `${data.current.condition.text}`
    header2Humidity.innerHTML = `Humidity: ${data.current.humidity}`
    header2Wind.innerHTML =   `Wind: ${data.current.wind_kph} km/h`
}
weatherApi("Bhubaneswar");



function dateTime() {
    const TotalDaysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const TotalMonths = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    let date = new Date();
    let daysOfWeek = TotalDaysOfWeek[date.getDay()];
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let tarikh = date.getDate();
    let month = TotalMonths[date.getMonth()];
    let year = date.getFullYear();
    
    header1Date.innerHTML = `${tarikh} ${month}, ${year}`
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 ko 12 bana do

    // Add leading zero in minutes
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    header1Time.innerHTML = `${daysOfWeek}, ${String(hours).padStart('2','0')}:${minutes}:${String(seconds)} ${ampm}`

}

setInterval(function(){
    dateTime()
},1000)
}
weatherFunctionality();



// Theme
function themeChange(){
let theme = document.querySelector(".theme");
var rootElement = document.documentElement;
var flag = -1;
theme.addEventListener("click",function(){
    if(flag == -1){
    rootElement.style.setProperty("--pri",'#1b0e2b')
    rootElement.style.setProperty("--sec",'#4F1C51')
    rootElement.style.setProperty("--tri",'#A55B4B')
    rootElement.style.setProperty("--four",'#DCA06D')
    flag = 0
    }
    else if(flag==0){
    rootElement.style.setProperty("--pri",'#0C2C55')
    rootElement.style.setProperty("--sec",'#296374')
    rootElement.style.setProperty("--tri",'#629FAD')
    rootElement.style.setProperty("--four",'#EDEDCE')
    flag = 1
    }else if(flag == 1){
    rootElement.style.setProperty("--pri",'#280905')
    rootElement.style.setProperty("--sec",'#740A03')
    rootElement.style.setProperty("--tri",'#740A03')
    rootElement.style.setProperty("--four",'#E6501B')
    flag = 2
    }else if(flag == 2){
    rootElement.style.setProperty("--pri",'#222831')
    rootElement.style.setProperty("--sec",'#30475E')
    rootElement.style.setProperty("--tri",'#734046')
    rootElement.style.setProperty("--four",'#F05454')
    flag = 3
    }
    else if(flag == 3){
    rootElement.style.setProperty("--pri",'#222831')
    rootElement.style.setProperty("--sec",'#393E46')
    rootElement.style.setProperty("--tri",'#00ADB5')
    rootElement.style.setProperty("--four",'#EEEEEE')
    flag = -1
    }
    
   
    
})
}
themeChange();


// Goals Page
function goalPage(){
const goalInput = document.getElementById("goalText");
const addGoalBtn = document.getElementById("addGoal");
const goalList = document.getElementById("goalList");

// Load Goals When Page Loads
document.addEventListener("DOMContentLoaded", loadGoals);

addGoalBtn.addEventListener("click", function () {
    const text = goalInput.value.trim();

    if (text === "") return;

    const goal = {
        id: Date.now(),
        text: text,
        completed: false
    };

    addGoalToDOM(goal);
    saveGoal(goal);

    goalInput.value = "";
});

function addGoalToDOM(goal) {
    const li = document.createElement("li");
    li.setAttribute("data-id", goal.id);

    if (goal.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span>${goal.text}</span>
        <div>
            <button class="complete-btn">✔</button>
            <button class="delete-btn">X</button>
        </div>
    `;

    goalList.appendChild(li);
}

// Save Goal to LocalStorage
function saveGoal(goal) {
    let goals = JSON.parse(localStorage.getItem("goals")) || [];
    goals.push(goal);
    localStorage.setItem("goals", JSON.stringify(goals));
}

// Load Goals from LocalStorage
function loadGoals() {
    let goals = JSON.parse(localStorage.getItem("goals")) || [];
    goals.forEach(goal => addGoalToDOM(goal));
}

// Handle Delete & Complete
goalList.addEventListener("click", function (e) {
    const li = e.target.closest("li");
    const id = Number(li.getAttribute("data-id"));

    let goals = JSON.parse(localStorage.getItem("goals")) || [];

    // Delete
    if (e.target.classList.contains("delete-btn")) {
        li.remove();
        goals = goals.filter(goal => goal.id !== id);
    }

    // Complete
    if (e.target.classList.contains("complete-btn")) {
        li.classList.toggle("completed");
        goals = goals.map(goal => {
            if (goal.id === id) {
                goal.completed = !goal.completed;
            }
            return goal;
        });
    }

    localStorage.setItem("goals", JSON.stringify(goals));
});
}
goalPage();