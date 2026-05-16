import Platform from "../models/platform.model.js";

let platformMap = {};

export async function loadPlatformMapping() {
    const platforms = await Platform.find();

    platformMap = {};

    platforms.forEach((p) => {
        platformMap[p.name] = p._id;
    });

    console.log("Platform Mapping Loaded");
    // console.log("Platform Map:", platformMap);
}

export function getPlatformObjectId(name) {
    return platformMap[name];
}