const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const swaggerUi = require('swagger-ui-express');
const authRoutes = require('./src/routes/authRoutes');

let swaggerDocument = {};

try {
    swaggerDocument = require('./swagger-output.json'); 
}
catch (error) {
    console.error('Error loading Swagger documentation: ', error);
}


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
connectDB();
const port = process.env.PORT || 3000;

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/auth', authRoutes);
app.use('/api/transactions', require('./src/routes/transactionRoutes'));
app.use('/api/wallet', require('./src/routes/walletRoutes'))

app.get('/', (req, res) => {
    res.send('PhonePe backend is running');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Swagger UI is available at http://localhost:${port}/api-docs`);
});