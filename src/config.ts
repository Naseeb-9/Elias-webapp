// Fix: Replaced placeholder content with a basic configuration setup.
import dotenv from 'dotenv';
dotenv.config();

export default {
    port: process.env.PORT || 3001,
};
