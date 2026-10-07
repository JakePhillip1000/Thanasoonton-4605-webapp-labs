import { GitHubInfo } from './GitHubInfo.jsx';
import { users } from '../shared/users.js';
import "./App.css"

export default function App() {
    return (
        <>
            <h1 className="heading-title">Sample GitHub Repositories</h1>
            <ol>
                {users.map((user) => (
                    <GitHubInfo key={user.url} userInfo={user} />
                ))}
            </ol>
        </>
    );
}
