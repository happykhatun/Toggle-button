let themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
    themeBtn.innerText = "light";
}

const toggleTheme = ()=>{
    document.documentElement.classList.toggle("dark")
    if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("theme","dark")
        themeBtn.innerText = "light"
        
    }else{
        localStorage.setItem("theme", "light")
        themeBtn.innerText = "dark"
    }
}

