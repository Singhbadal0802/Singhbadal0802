import mongoose from 'mongoose';

const connectDB = async () => {
    try{
        console.log('Connecting to MongoDB...', process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB connection successful')
    }catch(error){
        console.error('Error during mongoose connection : ',error.message);
        process.exit(1);
    }
};

export default connectDB