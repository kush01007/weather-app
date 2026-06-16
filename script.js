let cityInput=document.getElementById("city_input");
let searchBtn=document.getElementById("searchBtn");
let locationBtn=document.getElementById("locationBtn");
const api_key='bcec6f7787c666ad8d89572a803abd8e';
let currentWeatherCard=document.querySelectorAll("#left")[0],
fiveDaysForecastCard=document.querySelector('.day-forecast'),
aqiCard=document.querySelectorAll('.highlights .card')[0];
let sunriseCard=document.querySelectorAll('.highlights .card')[1];
let hourlyForecastCard=document.querySelector('.hourly-forecast');

let humidityVal=document.getElementById('humidity');
let pressureVal=document.getElementById('pressure');
let visibilityVal=document.getElementById('visibility');
let wind=document.getElementById('wind');
let feels=document.getElementById('feels');
let aqiList=['Good','Fair','Moderate','Poor','Very Poor'];

function getWeatherDetails(name,lat, lon, country, state){
    const forecast_API=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${api_key}`,
    weather_API=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}`,
    airPollution_API=`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${api_key}`,
    days=[
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ],
    months=[
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
   ];


   fetch(weather_API)
   .then((res)=>{
    return res.json();
   })
   .then((data)=>{
        console.log(data);
        let date = new Date();
        currentWeatherCard.innerHTML= `
        <div class="curent-weather">
            <div class="details">
                <p>Now</p>
                <h2>${(data.main.temp-273.15).toFixed(2)}&deg;C</h2>
                <P>${data.weather[0].description}</P>
            </div>
            <div class="weather-icon">
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">
            </div>
        </div>
        <hr>
        <div class="card-footer">
           <p><i class="fa-regular fa-calendar"></i>${days[date.getDay()]},${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}
           </p>
           <p><i class="fa-solid fa-location-dot"></i>${name},${country}</p>
        </div>`;
        let{sunrise,sunset}=data.sys,
        {timezone,visibility}=data,
        {humidity,pressure,feels_like}=data.main,
        {speed}=data.wind,
        sRiseTime=moment.utc(sunrise,'X').add(timezone,'second').format('hh:mm A'),
        sSetTime=moment.utc(sunset,'X').add(timezone,'second').format('hh:mm A');
        sunriseCard.innerHTML=`
           <div class="card-head">
               <p>Sunrise & Sunset</p>
           </div>
           <div class="sunrise-sunset">
               <div class="item">
                   <div class="icon">
                   <i class="fi fi-rs-sunrise-alt"></i>
                   </div>
                   <div>
                       <p>Sunrise</p>
                       <h2>${sRiseTime}</h2>
                   </div>
               </div>
               <div class="item">
                   <div class="icon">
                   <i class="fi fi-rs-sunset"></i>
                   </div>
                   <div>
                       <p>Sunset</p>
                       <h2>${sSetTime}</h2>
                   </div>
               </div>
           </div>`;

        humidityVal.innerHTML=`${humidity}%`;
        pressureVal.innerHTML=`${pressure}hPa`;
        visibilityVal.innerHTML=`${visibility/1000}km`;
        wind.innerHTML=`${speed}m/s`;
        feels.innerHTML=`${(feels_like -273.15).toFixed(2)}&deg;C`;
    })
   
   .catch(() => {
        alert("failed to fetch current weather");
    });



    fetch(airPollution_API)
    .then((res)=>res.json())
    .then((data)=>{
        console.log(data);
        let {co,no,no2,so2,pm2_5,pm10,nh3}=data.list[0].components;
        aqiCard.innerHTML=`
            <div class="card-head">
            <p>Air Quality Index</p>
            <p class="air-index aqi-${data.list[0].main.aqi} ">${aqiList[data.list[0].main.aqi-1]}</p>
            </div>
            <div class="air-indices">
                <i class="fa-solid fa-wind fa-3x"></i>
                <div class="item">
                    <p>PM2.5</p>
                    <H2>${pm2_5}</H2>
                </div>
                <div class="item">
                    <p>PM10</p>
                    <H2>${pm10}</H2>
                </div>
                <div class="item">
                    <p>SO2</p>
                    <H2>${so2}</H2>
                </div>
                <div class="item">
                    <p>CO</p>
                    <H2>${co}</H2>
                </div>
                <div class="item">
                    <p>NO</p>
                    <H2>${no}</H2>
                </div>
                <div class="item">
                    <p>NO2</p>
                    <H2>${no2}</H2>
                </div>
                <div class="item">
                    <p>NH3</p>
                    <H2>${nh3}</H2>
                </div>
            </div> `
    })
    .catch((err)=>{
        alert("Failed pollution api");
    });



    fetch(forecast_API)
   .then((res)=>{
    return res.json();
   })
   .then((data)=>{
    let hourlyForecast=data.list;
    hourlyForecastCard.innerHTML=``;
    for(let i=0;i<7;i++){
        let hrForecastDate= new Date(hourlyForecast[i].dt_txt);
        let hr=hrForecastDate.getHours();
        let a="PM";
        if(hr<12) a='AM';
        if(hr>12) hr=hr-12;
        if(hr==0) hr=12;
        hourlyForecastCard.innerHTML +=`
        <div class="card">
            <p>${hr} ${a}</p>
            <img src="https://openweathermap.org/img/wn/${hourlyForecast[i].weather[0].icon}.png" alt="">
            <p>${(hourlyForecast[i].main.temp-273.15).toFixed(2)}&deg;C</p>
        </div>
        `;

    }

    console.log(data);
    let uniqueForecastDay=[];
    let fiveDaysForecast=data.list.filter(forecast =>{
        let forecastDate= new Date(forecast.dt_txt).getDate();
        if(!uniqueForecastDay.includes(forecastDate)){
            return uniqueForecastDay.push(forecastDate);
        }
    })
    console.log(fiveDaysForecast);
    fiveDaysForecastCard.innerHTML="";
    for(i=0;i<fiveDaysForecast.length;i++){
        let date=new Date(fiveDaysForecast[i].dt_txt);
        fiveDaysForecastCard.innerHTML+=`
        
        <div class="forecast-item">
            <div class="iconwrapper">
                <img src="https://openweathermap.org/img/wn/${fiveDaysForecast[i].weather[0].icon}.png" alt="">
                <span>${(fiveDaysForecast[i].main.temp -273.15).toFixed(2)}&deg;C</span>
            </div>
            <p id="day">${date.getDate()} ${months[date.getMonth()]}</p>
            <p>${days[date.getDay()]} </p>
        </div>
        `;
   }    
})
.catch(() => {
        alert(`failed to fetch weather forecast`);
    });

};

function getCityCoordinates(){
    let cityName=cityInput.value.trim();
    console.log(cityName);
    cityInput.value="";
    if (!cityName) return;
    let GEOCODING_API=`https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=5&appid=${api_key}`;
    fetch(GEOCODING_API)
    .then((res)=>{
        // console.log(res);
        return res.json();
    } )
    .then((data)=>{
        // console.log(data);
        let {name,lat, lon, country, state}=data[0];
        getWeatherDetails(name,lat, lon, country, state);
    })
    .catch(() => {
        alert(`failed to fetch ${cityName}`);
    })
}

function getUserCoordinates(){
    navigator.geolocation.getCurrentPosition(position=>{
        let {latitude,longitude}=position.coords;
        let REVERSE_GEOCODING_URL=`https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${api_key}`;

        fetch(REVERSE_GEOCODING_URL).then(res=>res.json()).then((data)=>{
            let {name,country,state}=data[0];
            getWeatherDetails(name,latitude,longitude,country,state);
        }).catch((err)=>{
            alert("failed to fetch");
        });
    }
    ,error =>{
        if(error.code === error.PERMISSION_DENIED){
            alert("pls allow location permission");
        }
    }
);
};

searchBtn.addEventListener("click", getCityCoordinates);
locationBtn.addEventListener("click",getUserCoordinates);
cityInput.addEventListener('keyup',e=>e.key ==='Enter' &&getCityCoordinates())