import {v2 as cloudinary} from 'cloudinary';

cloudinary.config({
    cloud_name : process.env.CLOUDNAME,
    api_key : process.env.CAPIKEY,
    api_secret : process.env.CAPISECRETKEY
})

export default cloudinary;
