const mongoose = require('mongoose');

const dbConnect = async () => {
 
        await mongoose.connect(process.env.DB_URL);
        console.log('Database connected successfully');
    
    // } catch (error) {
    //     console.error('Database connection error:', error);
    //     process.exit(1); // Exit the process with failure
    // }
}


module.exports = dbConnect;