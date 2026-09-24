import axios from "axios";

async function createPost() {
    let urlInformation = "https://jsonplaceholder.typicode.com/posts";

    try {
        const response = await axios.post(urlInformation, 
            {
                title: "Learning axios",
                body: "This is a sample post for web development classs",
                userId: 1,
            }, 
            {
                heaeders: {"Content-Type": "application/json"}
            }
        );
        console.log(response.data);
        return response.data;
    }
    catch(error) {
        console.log("Request Failed: " + error.response?.data || error.message);
    }
}

async function createPostWithConfig() {
    const config = {
        method: "post",
        url: "https://jsonplaceholder.typicode.com/posts",
        headers: {"Content-Type": "application/json"},
        data: {
            title: "Config example",
            body: "Using configuration object",
            userId: 1,
        },
    }

    try {
        const response = await axios(config);
        console.log(response.data);
    }
    catch(error) {
        console.log("Error " + error);
    }
}

createPost();
createPostWithConfig();