import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const TokenGenerator = (payload, expiresIn = '1d') => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET not defined in environment variables');
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
    return token;

  } catch (error) {
    console.error('Error generating token:', error.message);
    throw new Error('Failed to generate token');
  }
};
