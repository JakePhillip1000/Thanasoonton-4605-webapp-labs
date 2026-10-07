import { GitHubAvatar, GitHubRepoURL } from "../shared/GithubComponents.jsx";

export function GitHubInfo({userInfo}){
    return (
        <li>
            <div className="my-info">
                <GitHubAvatar imageURL={userInfo.imgURL} alt={userInfo.alt} size={100} />
                <a href={userInfo.url} target="_blank" rel="noopener noreferrer">
                    {userInfo.alt} {userInfo.followers > 10000 ? `(${userInfo.followers} followers)` : null}
                </a>
            </div>
        </li>
    );
}
