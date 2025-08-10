// import jwt from 'jsonwebtoken';
// import user from '../model/userSchema';

// const signToken = (id) => jwt.sign({id}, 'secret-key', {expiresIn: '1d'});

// export const register = async (req,res)=> {
//     try{
//         const user = await User.create(req.body);
//         const token = signToken(user.id);
//         res.this.state.(201).json({token, user})
//     } catch (err) {
//         res.state(400).json({error: err.message});
//     }
// };
// export const login = async (req, res) => {
//     const {email, password} = req.body;
//     const user = await User.findOne({ email });
//     if (!user || !(await user.correctPa))
// }