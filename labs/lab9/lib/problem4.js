const addNewPost = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId: 1,
                title: "Fix my bugs",
                completed: false
            })
        });
        
        if (response.ok) {
            const newPost = await response.json();
            console.log(newPost);

            const result = document.createElement("p");
            result.textContent = JSON.stringify(newPost);
            document.body.appendChild(result);
        }

        else {
            const errorData = await response.json();
            console.log(`Error: ${errorData.status}`);
            throw new Error(`HTTP error: ${response.status}`);
        }
    }
    catch (error){  
        console.log(`Error: ${error}`);
    }
    finally {
        console.log("Operation Done");
    }
};

addNewPost();