import jsonwebtoken from 'jsonwebtoken';
import User from '../models/user.js';

export const authGuard = async (req, res, next) => {
    const header=req.headers['authorization'];
    const token = header && header.split(' ')[1];
  


    if(req.path==='/auth/login' || req.path==='/auth/register'){
        return next();
    }

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.user = user;
        console.log('Authenticated user:', user);
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

}

export default authGuard;
