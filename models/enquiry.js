import {Schema, model} from "mongoose"

const enquirySchema = new Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    courseIntrest: {
        type: String,
        rewuired: true
    },

    claimed: {
        type: Boolean,
        default: false
    },

    counselordID: {
        type: Schema.Types.ObjectId,
        ref: 'Employee',
        default: null
    }
})


const Enquiry = model('Enquiry', enquirySchema);
export default Enquiry;