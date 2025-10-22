const express = require('express');
const pool = require('./db');
const cors = require('cors')
const app = express();
app.use(express.json());


// enable CORS
app.use(cors({
    origin: "http://localhost:5173",   // React app ka URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
// console.log(pool.query('select * from users'))

// const getDataUsers = async ()=>{
//     try{
//         const data = await pool.query('select * from  products')
//         const data_json = JSON.stringify(data.rows)
//         console.log(data.rows)
//     }
//     catch(err){
//         console.log('Error :', err)
//     }
// }
// getDataUsers()
// Example route to test DB

app.get('/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users'); // assuming you have a users table
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching data");
    }
});

app.get('/getting_all_vendors_list', async (req, res) => {
    try {
        const response = await pool.query('Select * from vendors')
        res.json(response.rows);
    }
    catch (error) {
        console.log('Something wrong to fetch vendors list')
    }
})

app.post('/login', async (req, res) => {
    try {
        const { user, pass } = req.body;
        // res.json({
        //     'username' :user, 
        //     'password' :pass, 
        // })

        const result = await pool.query(
            'SELECT * FROM vendors WHERE username = $1 AND password = $2',
            [user, pass]
        );

        if (result.rows.length > 0) {
            res.json({
                success: true,
                message: 'Login successful',
                user: result.rows[0]   // Sirf ek record bhejna
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }
    }
    catch (err) {
        res.json({
            'messege': 'something wrong with getting data'
        })
    }
}

)

app.get('/vednor_profile_get', async (req, res) => {
    try {
        const { vendorRef } = req.query;


        const result = await pool.query(
            'SELECT * FROM vendors WHERE vendorref = $1',
            [vendorRef]
        );

        if (result.rows.length > 0) {
            res.json({
                success: true,
                message: 'Vendor Profile',
                user: result.rows[0]   // Sirf ek record bhejna
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'Invalid vendor reference'
            });
        }
    }
    catch (err) {
        res.json({
            'messege': 'something wrong with getting data'
        })
    }
})

app.get('/get_products', async (req, res) => {
    try {
        const data = await pool.query('')
    }
    catch (err) {
        res.json({
            "messege": "something wrong to get data from the backend"
        })
    }
})



app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
