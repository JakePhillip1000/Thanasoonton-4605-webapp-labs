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
function DisplayUserInfo({username}){
  const [userData, setUserData] = useState(null);
  
  useEffect(() => {
    const GetUser = async() => {
      const githubData = await GithubProfile(username);
      setUserData(githubData);
    }

    GetUser();
  }, [username]);

  if (!userData) {
    return <h1>Loading {username} data</h1>
  }

  return (
    <div className="my-github">
      <h1>My Github Information</h1>
      <img src={userData.avatar_url} />
      <a href={userData.html_url} target="_blank" alt="my github image">My Github repository</a>
    </div>
  );
}

export default function App() {
  return (
    <div className="github-profile"> 
      <DisplayUserInfo username={"JakePhillip1000"} />
    </div>
  )
}

