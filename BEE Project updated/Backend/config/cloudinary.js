import {v2 as cloudinary} from 'cloudinary'

const connectCloudinary =async ()=>{
    cloudinary.config({
        cloud_name:'di0mgbr4v',
        api_key:'382372356945669',
        api_secret:'Mc9iWuUU_ktUlYO5jqGQwobe2vw'

    })
}

export default connectCloudinary