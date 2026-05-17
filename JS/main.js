const dailyBtn = document.getElementById("daily");
const weeklyBtn = document.getElementById("weekly");
const monthlyBtn = document.getElementById("monthly");

fetch("JSON/data.json")
.then((respons) => respons.json())
.then((data) => {
    data.forEach(data => {
        const buttons = document.querySelectorAll("button");
        // Event on Daily
        dailyBtn.addEventListener("click",()=> {
            // Display Data in Dashboard
            displayHoursOfDaily(data);
            // Remove active button on All Buttons
            buttons.forEach((btn) => {
                btn.classList.remove("active-button");
            });
            // Add active-button on Daily
            buttons[0].classList.add("active-button");
        });
        // Event on Weekly
        weeklyBtn.addEventListener("click",()=>{
            displayHoursOfWeekly(data);
            buttons.forEach((btn)=>{
                btn.classList.remove("active-button");
            });
            buttons[1].classList.add("active-button");
        });
        // Event on Monthly
        monthlyBtn.addEventListener("click",()=>{
            displayHoursOfMonthly(data);
            buttons.forEach((btn)=>{
                btn.classList.remove("active-button");
            });
            buttons[2].classList.add("active-button");
        });
    });
    // console.log(data);
});

function displayHoursOfDaily(data) {
    if(data.title == "Work") {
        const currentHours = document.getElementById("currentHoursOfWork");
        const previoustHours = document.getElementById("previoustHoursOfWork");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
    if(data.title == "Play") {
        const currentHours = document.getElementById("currentHoursOfPlay");
        const previoustHours = document.getElementById("previoustHoursOfPlay");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
    if(data.title == "Study") {
        const currentHours = document.getElementById("currentHoursOfStudy");
        const previoustHours = document.getElementById("previoustHoursOfStudy");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
    if(data.title == "Exercise") {
        const currentHours = document.getElementById("currentHoursOfExercise");
        const previoustHours = document.getElementById("previoustHoursOfExercise");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
    if(data.title == "Social") {
        const currentHours = document.getElementById("currentHoursOfSocial");
        const previoustHours = document.getElementById("previoustHoursOfSocial");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
    if(data.title == "Self Care") {
        const currentHours = document.getElementById("currentHoursOfSelfCare");
        const previoustHours = document.getElementById("previoustHoursOfSelfCare");
        currentHours.textContent = data.timeframes.daily.current;
        previoustHours.textContent = data.timeframes.daily.previous;
    };
};

function displayHoursOfWeekly(data) {
    if(data.title == "Work") {
        const currentHours = document.getElementById("currentHoursOfWork");
        const previoustHours = document.getElementById("previoustHoursOfWork");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
    if(data.title == "Play") {
        const currentHours = document.getElementById("currentHoursOfPlay");
        const previoustHours = document.getElementById("previoustHoursOfPlay");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
    if(data.title == "Study") {
        const currentHours = document.getElementById("currentHoursOfStudy");
        const previoustHours = document.getElementById("previoustHoursOfStudy");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
    if(data.title == "Exercise") {
        const currentHours = document.getElementById("currentHoursOfExercise");
        const previoustHours = document.getElementById("previoustHoursOfExercise");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
    if(data.title == "Social") {
        const currentHours = document.getElementById("currentHoursOfSocial");
        const previoustHours = document.getElementById("previoustHoursOfSocial");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
    if(data.title == "Self Care") {
        const currentHours = document.getElementById("currentHoursOfSelfCare");
        const previoustHours = document.getElementById("previoustHoursOfSelfCare");
        currentHours.textContent = data.timeframes.weekly.current;
        previoustHours.textContent = data.timeframes.weekly.previous;
    };
};

function displayHoursOfMonthly(data) {
    if(data.title == "Work") {
        const currentHours = document.getElementById("currentHoursOfWork");
        const previoustHours = document.getElementById("previoustHoursOfWork");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
    if(data.title == "Play") {
        const currentHours = document.getElementById("currentHoursOfPlay");
        const previoustHours = document.getElementById("previoustHoursOfPlay");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
    if(data.title == "Study") {
        const currentHours = document.getElementById("currentHoursOfStudy");
        const previoustHours = document.getElementById("previoustHoursOfStudy");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
    if(data.title == "Exercise") {
        const currentHours = document.getElementById("currentHoursOfExercise");
        const previoustHours = document.getElementById("previoustHoursOfExercise");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
    if(data.title == "Social") {
        const currentHours = document.getElementById("currentHoursOfSocial");
        const previoustHours = document.getElementById("previoustHoursOfSocial");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
    if(data.title == "Self Care") {
        const currentHours = document.getElementById("currentHoursOfSelfCare");
        const previoustHours = document.getElementById("previoustHoursOfSelfCare");
        currentHours.textContent = data.timeframes.monthly.current;
        previoustHours.textContent = data.timeframes.monthly.previous;
    };
};