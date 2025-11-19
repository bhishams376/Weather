console.log('client side javascript file');

const weatherForm = document.querySelector('form'); //conatins full form
const search = document.querySelector('input');     //contains input details

const msg1 = document.querySelector('#message1');
const msg2 = document.querySelector('#message2');

weatherForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const place = search.value;                     //conatins the text searched
    // console.log(place);

    msg1.textContent = 'Loading...';
    msg2.textContent = '';

    fetch('http://localhost:3000/weather?address= '+ place +'').then((response) => {
        response.json().then((data) => {
            if(data.error)
            {
                // console.log(data.error);
                msg1.textContent = data.error;
            }
            else
            {
                msg1.textContent = data.location;
                msg2.textContent = data.forecast;
                console.log(data.location);
                console.log(data.forecast);
            }
        })
    })
})