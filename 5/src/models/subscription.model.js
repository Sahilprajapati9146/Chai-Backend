import mongoose, {Schema} from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    subscriber: {
        type: Schema.Types.ObjectId,
        ref: "User"     // One who is subscribing
    }, 
    channel: {
        type: Schema.Types.ObjectId,
        ref: "User"     // One to whom 'subscriber' is subscribing
    }
})

export const Subscription = mongoose.model("Subscription", subscriptionSchema)