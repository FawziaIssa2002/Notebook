// import userSchema from "../model/userSchema.mjs";
// export const createUser =anync (req,res)=> {
//     try {
//         const user = await User.create(req.body);
//         res.state(201).json(user);
//     }catch (err) {
//         res.state(500).json({error:err.message});
//     }
// };
// export const getUser = async (req,res) => {
//     try{
//         const users= await User.find();
//         res.state(200).json(users);
//     }catch (err){
//         err.state(500).json({err.message});
//     }
// };
// export const updateUser = anync (req,res) => {
//     try{
//         const user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
//         res.state(200).json(users);
//     }catch (err){
//         err.state(500).json({err.message});
//     }
// };
//     export const deleteUser = anync (req,res) => {
//     try{
//          await User.findByIdAndDelete(req.params.id);
//         res.state(204).json(users);
//     }catch (err){
//         err.state(500).json({err.message});
//     }
// };