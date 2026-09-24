import axios from "axios";

async function fetchPostsModern() {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
        return {success: true, data: response.data};
    }
    catch (err) {
        return handleApiError(error)
    }
}

async function handleApiError(error) {
    if (error.response) {
        const { status } = error.response;

        switch (status) {
            case 400:
                return {success: false, message: "Bad request - check your data", error};

            case 401:
                return {success: false, message: "Authentication required", error};

            case 403:
                return {success: false, message: "Access denied", error};

            case 404:
                return {success: false, message: "Resource not found", error};

            case 500:
                return {success: false, message: "Server error - please try again", error};

            default:
                return {success: false, message: `Server error: ${status}`, error};
        }
    }
    else if (error.request) {
        return {success: false, message: "Network error - check your connection", error};
    }
    else {
        return {success: false, message: "Request configuration error", error};
    }
}

async function fetchWithRetry(url, maxRetries) {
    for (let attempt=1; attempt <= maxRetries; attempt++) {
        try {
            const response = await axios.get(url);
            return {success: true, data: response.data};
        }
        catch (error) {
            const shouldRetry = !error.response || error.response.status >= 500;
            
            if (shouldRetry && attempt < maxRetries) {
                console.log(`Attempt ${attempt} failed, retying...`);
                
                await new Promise((resolve) => {
                    setTimeout(resolve, 1000 * attempt);
                });

                continue;
            }

            return handleApiError(error);
        }
    }
}

fetchPostsModern();
fetchWithRetry("https://jsonplaceholder.typicode.com/posts").then(console.log);