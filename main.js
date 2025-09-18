const form = document.querySelector('form')
const input = document.querySelector("input")
const holidayCard = document.querySelector('.holiday-card')
const h1 = document.querySelector('h1')
const h2 = document.querySelector('#holiday')
const p = document.querySelector('p')
const selectCountry = document.querySelector('#selectCountry')
const timer = document.querySelector('#timer')

const countryfun = () => {
     if(selectCountry.value == "IN"){
        h1.innerText = "India"
    }
    else if(selectCountry.value == "US"){
        h1.innerText = "United States"
    }
    else if(selectCountry.value == "JP"){
        h1.innerText = "Japan"
    }
    
    else if(selectCountry.value == "CN"){
        h1.innerText = "Chaina"
    }
    else if(selectCountry.value == "RU"){
        h1.innerText = "Russia"
    }
}


const searchHoliday = async (e) => {
    e.preventDefault()

    const year = input.value.split("-")[0]
    const month = input.value.split("-")[1]
    const day = input.value.split("-")[2]

    const response = await fetch(`https://holidays.abstractapi.com/v1/?api_key=f5aa2711ebc94e67861a208a148b9e35&country=${selectCountry.value}&year=${year}&month=${month}&day=${day}`)
    const data = await response.json()

    


    if (data.length === 0) {
        countryfun()
        h2.innerText = "No Holiday"
        p.innerText = "On This Date"
    } else {
        h2.innerText = data[0].name
        p.innerText = data[0].date
        countryfun()
    }

    holidayCard.className = "card holiday-card"
    form.reset()

    removeAout()
}

const removeItem = () => {
    h1.innerText = ""
    h2.innerText = ""
    p.innerText = ""
    holidayCard.style.display = "none"


}

const removeAout = () =>{
    let time = 10


    setInterval(()=>{
        time--
        timer.innerText = time
    }, 1000)
    
    setTimeout(removeItem, 10000)
}

form.addEventListener("submit", searchHoliday)