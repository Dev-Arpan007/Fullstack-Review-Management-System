// models/Platform.js

import mongoose from "mongoose";

const platformSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true
        }
    },
    { timestamps: true }
);

const Platform = mongoose.model("Platform", platformSchema);
export default Platform;
