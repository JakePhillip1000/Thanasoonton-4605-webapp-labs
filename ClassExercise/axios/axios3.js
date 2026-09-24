import axios from "axios";

const fetchPostsFromAPI = async () => {
    let urlInformation = "https://jsonplaceholder.typicode.com/posts";

    try {
        const response = await axios.get(urlInformation);
        const posts = response.data;

        for (const post of posts) {
            console.log("Post " + post.id + ": " + post.title);
        }
    }
    catch (error) {
        console.log(error)
    }
}

fetchPostsFromAPI();