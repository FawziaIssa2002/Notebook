import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // بدلاً من 'bcrypt'
// import User from '../model/userSchema';
// const userSchema =new mongoose.Schema({
//     name: {
//         type : String,
//         required: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true,
//     }
// },
//     {timestamps: true});

    // Hash password before saving
    // userSchema.pre('save', async function (next) {
    // if (!this.isModified('password')) return next();
    // this.password=await bcrypt.hash(this.password, 12);
    // next();
    // });
    // Compare hashed password
    // userSchema.methods.correctPassword = async function (input, hashed) {
    //     return await bcrypt.compare(input, hashed)
        
    // };
    // export default mongoose.model('User', userSchema);
