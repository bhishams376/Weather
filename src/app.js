const path = require('path');
const express = require('express');
const hbs = require('hbs');
const geocode = require('/Users/L4IN/Documents/ANGULAR/Learning Node/weatherApp/utils/geocode');
const forecast = require('/Users/L4IN/Documents/ANGULAR/Learning Node/weatherApp/utils/forecast');

const app = express();

// define paths for express config
const publicDirectoryPath = path.join(__dirname, '../public');  //location where express will find static html pages 
const viewPath = path.join(__dirname, '../templates/views'); //location where express will find views
const partialPath = path.join(__dirname, '../templates/partials'); //location where express will find partials

app.use(express.static(publicDirectoryPath));    //Serves static files (images, CSS, JavaScript, HTML) directly to clients

//set up handbars engine and views location
app.set('view engine', 'hbs');  //Sets Handlebars as the default template engine for your Express app
app.set('views', viewPath);     //Configures the directory where your template files are stored
hbs.registerPartials(partialPath);   //Registers partial templates (reusable components) with Handlebars

// app.get: specifically handles GET requests, which are used to retrieve data from the server, not to modify it.
// path (Required): The URL path/route to match (e.g., '/', '/users', '/products/:id')
// callback: The function that executes when the route is matched. Takes (req, res, next) parameters.

// shows on localhost
// app.com
app.get('', (req, res) => {
    res.render('index', {
        title: 'Weather',
        author: 'Bhisham Pratap Singh',
        note: 'WELCOME!, Use this site to get your weather'
    })
})

// app.com/about
app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About',
        author: 'Bhisham Pratap Singh',
        note: 'We tell Weather forecast for any place'
    })
})

// app.com/help
app.get('/help', (req, res) => {
    res.render('help',{
        title: 'Help',
        author: 'Bhisham Pratap Singh',
        note: 'Mail us your problem'
    })
})

app.get('/help/:undefinedRoute', (req, res) => {
    res.render('error', {
        title: 'Error 404',
        note: 'OOPS!! Something went wrong',
        author: 'Bhisham Pratap Singh'
    })
})

// app.com/weather
app.get('/weather', (req,res) => {
    
    if(!req.query.address) {
        return res.send({
            error: 'mention place'
        });
    }

    geocode(req.query.address, (error, {latitude, longitude, location} = {}) => {
        if(error) {
            return res.send({error});
        }

        forecast(latitude, longitude, (error, forecastData) => {
            if(error) {
                return res.send({error});
            }

            res.send({
                forecast: forecastData,
                location: location,
                address: req.query.address  
            });
        });
    });
});
// app.get('/weather', (req,res) => {
    
//     if(!req.query.address)
//     {
//         res.send({
//             error: 'mention place'
//         })
//     }

//     geocode(req.query.address, (error, data) => {
//         if(error)
//         {
//             return res.send({error});
//         }

//         forecast(latitude, longitude, (error, forecastData) => {
//             if(error)
//             {
//                 return res.send({error});
//             }

//             res.send({
//                 forecast: forecastData,data.location,
//                 address: req.query.address  
//             })
//         })
//     })
//     // res.render('weather',{
//     //     title: 'Weather',
//     //     forecast: 'snowing',
//     //     location: 'delhi',
//     //     address: req.query.address,
//     //     author: 'Bhisham',
//     //     note: 'Search for any Place'
//     // })
// })

// 404 handler - catch all unmatched routes
app.get('/:undefinedRoute', (req, res) => {
    res.render('error', {
        title: 'Error 404',
        note: 'OOPS!! Something went wrong',
        author: 'Bhisham Pratap Singh'
    });
});

// app.listen() is the method that starts your Express server and makes it 
// begin listening for incoming HTTP requests on a specific port.
// shows in terminal 
app.listen(3000, () => {
    console.log('server running')
})