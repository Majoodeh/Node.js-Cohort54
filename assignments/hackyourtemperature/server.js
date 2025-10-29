import express from 'express';

const app = express();

app.use(express.json());

//GET request that sends the message [hello from backend to frontend!] to the client
app.get('/', (req, res) => {
  res.send('Hello From Backend to Frontend');
});

//5.1 Adding a POST request

app.post('/weather', (req, res) => {
  console.log(req.body);
  const { cityName } = req.body;
  res.json(`the city name is ${cityName} `);
});

//
app.listen(3000, () => {
  console.log('Server on Port 300 is running');
});
