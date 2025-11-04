import {connect} from "mongoose"
const connectdb = async () => {
    try {
        await connect(process.env.MONGODB_URI)
        console.log("connected succsfully")
    } catch (error) {
        console.log(error)
    }
}

export default connectdb;