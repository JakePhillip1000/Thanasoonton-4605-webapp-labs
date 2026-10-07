import React from "react";
import { useState, useEffect } from "react";
import { GitHubAvatar, GitHubRepoURL } from "../shared/GithubComponents.jsx";

export function GitHubInfo({userInfo}) {
    return (
        <div className="github-info">
            <h1>{userInfo.alt}</h1>
            <GitHubAvatar imageURL={userInfo.imgURL} alt={userInfo.alt} size={200}/>
            <GitHubRepoURL url={userInfo.url} />
        </div>
    );
}