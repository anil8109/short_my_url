import mongoose, {Document, Schema} from "mongoose";

export interface IUrl extends Document {   
    originalUrl: string;
    shortUrl: string;
    clicks: number;
    createdAt: Date;
    updatedAt: Date;
}

const urlSchema: Schema = new Schema({
    originalUrl: { type: String, required: true },
    shortUrl: { type: String, required: true, unique: true, index: true },
    clicks: { type: Number, default: 0 }
}, {
    timestamps: true
});

export const Url = mongoose.model<IUrl>("Url", urlSchema);