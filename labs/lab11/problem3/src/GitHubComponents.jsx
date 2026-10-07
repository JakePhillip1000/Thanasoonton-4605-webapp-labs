import React from "react";
import { useState, useEffect } from "react";

export function GitHubRepoURL({url}){
    return (
        <a href={url} target="_blank" rel="noopener noreferrer">Github repository</a>
    );
}

export function GitHubAvatar({imageURL, alt, size=50}){
    return (
        <img src={imageURL} alt={alt} width={size} height={size}/>
    );
}