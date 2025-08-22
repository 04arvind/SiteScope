export function validateUrl(url){
    try {
        const validUrl = new URL(url);
        return validUrl.protocol === "http:" || validUrl.protocol === "https:";
    } catch (error) {
        console.error("Invalid URL:", error.message);
        return false;
    }
}

export function formatError(error){
    return {error:error.message||"Something went wrong"};
}