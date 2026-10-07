const response = await fetch("https://api.github.com/users/JakePhillip1000");
const myData = await response.json()

export const users = [
  {
    url: 'https://github.com/JakePhillip1000',
    imgURL: 'https://github.com/JakePhillip1000.png',
    alt: 'JakePhillip1000',
    followers: myData.followers
  },
  {
    url: 'https://github.com/facebook/react',
    imgURL: 'https://avatars.githubusercontent.com/u/69631?s=48&v=4',
    alt: 'react',
    followers: 36883,
  },
  {
    url: 'https://github.com/vercel/next.js',
    imgURL: 'https://avatars.githubusercontent.com/u/14985020?s=48&v=4',
    alt: 'next.js',
    followers: 31246,
  },
];

//console.log(myData.followers);