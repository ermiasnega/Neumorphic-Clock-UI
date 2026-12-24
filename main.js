const dayEl = document.querySelector(".date"),
  stackSecond = document.querySelector(".stack-second"),
  stackMinutes = document.querySelector(".stack-minute"),
  stackHours = document.querySelector(".stack-hour"),
  digitalTimeEl = document.querySelector(".digital-time")

setInterval(function() {
  const date = new Date()
  
  //implement the date and the month  
  const days = date.getDate()
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec"
  ]
  
  const month = months[date.getMonth()]
  
  dayEl.innerHTML = `${days} <span>${month}</span>`
  
  //implement a analog clock  
  const seconds = date.getSeconds()
  const minutes = date.getMinutes()
  const hours = date.getHours()
  
  stackSecond.style.transform = "rotate(" + seconds * 6 + "deg)"
  stackMinutes.style.transform = "rotate(" + minutes * 6 + "deg)"
  stackHours.style.transform = "rotate(" + (hours * 30 + minutes / 12) + "deg)"
  
  //implement digital time  
  const ampm = hours >= 12 ? "PM" : "AM"
  const time = `<p>${String(hours % 12 || 12).padStart(2, '0')}<i>:</i>${String(minutes).padStart(2, '0')} <span>${ampm}</span></p>`
  
  digitalTimeEl.innerHTML = time
  
})