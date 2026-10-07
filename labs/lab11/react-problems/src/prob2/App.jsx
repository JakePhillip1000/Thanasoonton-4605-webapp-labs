import { GitHubAvatar, GitHubRepoURL } from "../shared/GithubComponents.jsx";
import './App.css';

export default function App() {
  const userInfo = {
    url: 'https://github.com/JakePhillip1000',
    imgURL: 'https://github.com/JakePhillip1000.png',
    alt: 'JakePhillip1000'
  };

  return (
    <div className="App">
      <h1>{userInfo.alt}</h1>
      <GitHubAvatar imageURL={userInfo.imgURL} alt={userInfo.alt} size={200}/>
      <GitHubRepoURL url={userInfo.url} />

    </div>
  );
}
