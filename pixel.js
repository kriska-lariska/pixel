const w = 30
const h = 10
let color = "red" 
let colors = [
    "rgba(0, 0, 0, 0)",
    "rgb(255, 0, 0)",
    "rgb(0, 0, 255)",
    "rgb(0, 128, 0)"
]
let zalivka = false
let pendown = false

let red = document.querySelector(".red")
let blue = document.querySelector(".blue")
let green = document.querySelector(".green")

let pen = document.querySelector(".pen")
let lastic = document.querySelector(".lastic")
let fill = document.querySelector(".fill")
let del = document.querySelector(".del")
let load = document.querySelector(".download")
let save = document.querySelector(".save")

lastic.addEventListener("click", function(){
    color = getComputedStyle(lastic).backgroundColor
})

fill.addEventListener("click", function(){
    zalivka = !zalivka
})

pen.addEventListener("click", function(){
    zalivka = false
})

del.addEventListener("click", function(){
    let pixels = document.querySelectorAll(".pixel")
    for (let pixel of pixels) {
        pixel.style.backgroundColor = " rgb(22, 22, 22)"
    }
})

red.addEventListener("click", function(){
    color = getComputedStyle(red).backgroundColor
})

blue.addEventListener("click", function(){
    color = getComputedStyle(blue).backgroundColor
})

green.addEventListener("click", function(){
    color = getComputedStyle(green).backgroundColor
})



let grid = document.querySelector(".grid")
function create_grid(w, h){
    grid.style.gridTemplateRows = `repeat(${h}, 1fr)`
    grid.style.gridTemplateColumns = `repeat(${w}, 0.6fr)`
    for (let i = 0; i < h ; i += 1) {
        for (let j = 0; j < w ; j += 1) {
            let pixel = document.createElement("div")
            pixel.classList.add("pixel")
            pixel.id=i+"-"+j
            pixel.addEventListener("click", function(){
                pixel.style.backgroundColor = color
            })
            pixel.addEventListener("mouseover", function(){
                if(pendown){
                    pixel.style.backgroundColor = color
                }
                    
            })
            grid.appendChild(pixel)
        }
    }
}

create_grid(w, h)

grid.addEventListener("click", function(){
    if(zalivka){
        let pixels = document.querySelectorAll(".pixel")
        for (let pixel of pixels) {
            pixel.style.backgroundColor = color
        }
    }
})

grid.addEventListener("mousedown", function(){
    pendown = true
})

grid.addEventListener("mouseup", function(){
    pendown = false
})


load.addEventListener("click", function(){

 

    domtoimage.toPng(grid)
        .then(function (dataUrl) {


            let pixels = document.querySelectorAll(".pixel")
            for (let pixel of pixels) {
                pixel.style.border = "none"
            }

            var img = new Image();
            img.src = dataUrl;
            let link = document.createElement("a")
            link.download = "pixel.png"
            link.href = dataUrl
            link.click()
            for (let pixel of pixels) {
                pixel.style.border = "0.5px solid grey"
            }

        })
        .catch(function (error) {
            console.error('oops, something went wrong!', error);
        });
})

function savecookies(){
    let result = ""
    let pixels = document.querySelectorAll(".pixel")
    for (let pixel of pixels) {
        let color = getComputedStyle(pixel).backgroundColor 
        let index = colors.indexOf(color)
        result += index
    }
    //console.log(result)
    
    document.cookie = `colors=${result};`
}

function get_cookies(){
    let cookies = document.cookie.split(";")
    for (let cookie of cookies) {
        cookie = cookie.split("=")
        if(cookie[0] == "colors"){
            return cookie[1]
        }
    }
    return"0" * (w*h)
    
    
}

function get_colors(){
    let result = get_cookies()
    let pixels = document.querySelectorAll(".pixel")
    for (let i = 0; i< w*h; i+=1) {
        let color = colors[+result[i]]
        pixels[i].style.backgroundColor = color
    } 
}

get_colors()

save.addEventListener("click", savecookies)


setInterval(function(){
    savecookies()
}, 6000)

