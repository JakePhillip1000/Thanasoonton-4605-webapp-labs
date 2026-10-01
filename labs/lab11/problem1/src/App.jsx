import { useState, useEffect } from "react";
import axios from "axios";
import './App.css';

{/* This is normal js function, cannot use useState and useEffect */}
async function GithubProfile(username){
  let githubUrl = `https://api.github.com/users/${username}`;
    try {
      const response = await axios.get(githubUrl);
      return response.data
    }
    catch (error){
      console.log(error.message);
      return null;
    }
}

{/* This one is the react component */}
function GitHubAvatar({avatar}){
  return <img className="github-avatar" src={avatar} alt="my github avatar"/>
}

{/* This one is the react component */}
function GitHubRepoURL({githubUrlRepo}) {
  return <a className="github-link" href={githubUrlRepo} target="_blank" rel="noopener noreferrer">My Github repository</a>
}

{/* This one also the react components */}
export default function GitHubInfo() {
  const username = "JakePhillip1000";
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const GetUser = async() => {
      const githubData = await GithubProfile(username);
      console.log(githubData);
      setUserData(githubData);
    }
    GetUser();
  }, [username]);

  if (userData === null) {
    return <h1>Loading {username} Github information</h1>
  }

  return (
    <div className="my-github-info">
      <h1 className="github-title">My Github Information</h1>
      <GitHubAvatar avatar = {userData.avatar_url}/>
      <GitHubRepoURL githubUrlRepo={userData.html_url} />
    </div>
  );
}
