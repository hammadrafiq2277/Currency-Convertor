document.querySelector('form').onsubmit = function (){
    fetch("https://v6.exchangerate-api.com/v6/e2ee28d6457614391df45f44/latest/USD")
.then(response=>response.json())
.then(data =>{
    console.log(data)
    const currency = document.querySelector('#currency').value;
    const rates = data.conversion_rates[currency];
    if(rates!==undefined){
        document.querySelector('#result').innerHTML = `<h3>1 US dollars are equal to${rates.toFixed(3)} ${currency}</h3>`
      }
      else{
        document.querySelector('#result').innerHTML = `Invlaid Currency`

      }
    });
    
        return false;
}