
export const friendsData: FriendItem[] = [
    {
        "id": 1,
        "title": "阿B",
        "imgurl": "https://cdn.iconscout.com/icon/premium/png-256-thumb/bilibili-icon-svg-download-png-7196953.png?f=webp&w=256",
        "desc": "阿木的b站个人空间",
        "siteurl": "https://space.bilibili.com/233594416",
        "tags": [
            "阿木个人友链"
        ]
    },
    {
        "id": 2,
        "title": "网易云",
        "imgurl": "https://p1.music.126.net/hMyFgwAWEv7rjaHcmPg8Tg==/109951168927082561.jpg?param=180y180",
        "desc": "阿木的歌单神了",
        "siteurl": "https://music.163.com/#/user/home?id=1695448500",
        "tags": [
            "阿木个人友链"
        ]
    },
    {
        "id": 4,
        "title": "Github",
        "imgurl": "https://avatars.githubusercontent.com/u/123864680?v=4",
        "desc": "阿木的GitHub个人主页",
        "siteurl": "https://github.com/amu263",
        "tags": [
            "阿木个人友链"
        ]
    },
    {
        "id": 5,
        "title": "窥窥",
        "imgurl": "https://cdn.iconscout.com/icon/premium/png-256-thumb/eye-icon-svg-download-png-4295468.png?f=webp&w=256",
        "desc": "视奸来的",
        "siteurl": "https://amu-netlife.amu326.top",
        "tags": [
            "阿木个人友链"
        ]
    },
    {
        "id": 6,
        "title": "芒辰Official ",
        "imgurl": "https://avatars.githubusercontent.com/u/255502672?v=4",
        "desc": "一个认真学习手搓代码的初中生b站up主",
        "siteurl": "https://space.bilibili.com/2009275394",
        "tags": []
    }
];

// 获取所有友情链接数据
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
