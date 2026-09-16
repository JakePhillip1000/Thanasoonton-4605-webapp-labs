const GithubUser = async (username) => {
    const promise = new Promise(async(resolve, reject) => {
            let githubUrl = `https://api.github.com/users/${username}`;

            try {
                const response = await fetch(githubUrl);
                console.log("Remain: " + response.headers.get("x-ratelimit-remaining"));

                if (response.ok) {
                    const jsonData = await response.json();
                    //console.log(jsonData);
                    resolve(jsonData);
                }
                else {
                    const errData = await response.json();
                    reject(`Error: ${response.status}`);
                    alert(`Error: Github error with status: ${response.status} --> ${errData.message}`);
                }
            }
            catch (err) {
                reject(`ERROR: ${err.message}`);
                alert(`Catch ERR: ${err.message}`);
            }
    });

    let result = await promise;
    console.log(result);

    promise.then((user) => {
        console.log(user);
        
        let titleName = document.createElement("h1");
        let link = document.createElement("a");
        link.href = user.html_url;
        link.target = "_blank";
        link.textContent = user.name;
        titleName.style.textAlign = "center";

        let userImage = document.createElement("img");
        userImage.src = user.avatar_url;
        userImage.style.display = "block";

        document.body.appendChild(titleName);
        titleName.appendChild(link);
        document.body.appendChild(userImage);
        userImage.classList.add("avatar-img");

    })

    .catch((error) => {
        alert(error)
    })
    .finally(() => {
         console.log("ended operation")
    });
}

GithubUser("JakePhillip1000");
