import { Fragment } from "react";
import { GitHubAvatar, GitHubRepoURL } from "../shared/GithubComponents";
import "./App.css";
import { users } from "../shared/users.js";

function GithubUser({ userInfo }) {
    return (
        <li>
            <div className="github-user">
                <GitHubAvatar imageURL={userInfo.imgURL} alt={userInfo.alt} size={100} />
                <a href={userInfo.url} target="_blank" rel="noopener noreferrer">
                    {userInfo.alt} 
                </a>
                <span className="followers-num">{userInfo.followers > 10000 ? `(${userInfo.followers} followers)` : null}</span>
            </div>
        </li>
    );
}

export default function App() {
    const popularUsers = users.filter((u) => {
        return u.followers > 10000
    });

    const listItems = popularUsers.map((u1) => {
        return <GithubUser key={u1.url} userInfo={u1} />
    });

    return (
        <Fragment>
            <h1 className="title-heading">Popular GitHub Repositories</h1>
            <ol>{listItems}</ol>
        </Fragment>
    );
}