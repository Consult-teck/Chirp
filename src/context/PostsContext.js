import React, { createContext, useContext, useState, useEffect } from 'react';

const PostsContext = createContext();

const INITIAL_POSTS = [
  { id: 1, userId: 2, username: 'ada_codes', name: 'Ada Okonkwo', avatar: '👩🏾‍💻', verified: false,
    content: 'Just shipped a major feature at work 🚀 Three weeks of debugging and it finally works. The feeling is UNMATCHED. #ReactJS #WebDev',
    image: null, likes: 142, reposts: 38, replies: 21, liked: false, reposted: false,
    timestamp: new Date(Date.now() - 1000 * 60 * 14).toISOString(), comments: [
      { id: 101, username: 'xander_dev', name: 'Xander', avatar: '🦊', content: 'This is huge! Congrats 🎉', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() }
    ]
  },
  { id: 2, userId: 3, username: 'tolu_designer', name: 'Tolu Fashola', avatar: '🎨', verified: true,
    content: 'Hot take: Dark mode is not just aesthetic — it\'s accessibility. If your app doesn\'t support it by 2026 you\'re falling behind. Period.',
    image: null, likes: 320, reposts: 95, replies: 67, liked: false, reposted: false,
    timestamp: new Date(Date.now() - 1000 * 60 * 47).toISOString(), comments: [
      { id: 102, username: 'ada_codes', name: 'Ada Okonkwo', avatar: '👩🏾‍💻', content: 'Facts only here 🔥', timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString() }
    ]
  },
  { id: 3, userId: 4, username: 'emeka_ai', name: 'Emeka Nwosu', avatar: '🤖', verified: false,
    content: 'Studying machine learning while taking React seriously might be the most chaotic combo ever but I\'m here for it. Anyone else on this path? 🧠💻',
    image: null, likes: 88, reposts: 22, replies: 14, liked: false, reposted: false,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), comments: []
  },
  { id: 4, userId: 5, username: 'ngozi_writes', name: 'Ngozi Eze', avatar: '✍🏾', verified: false,
    content: 'A reminder that rest is productive. You cannot pour from an empty cup. Take the break. 🫶🏾',
    image: null, likes: 512, reposts: 178, replies: 43, liked: false, reposted: false,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), comments: []
  },
  { id: 5, userId: 6, username: 'chidi_crypto', name: 'Chidi Obi', avatar: '💎', verified: true,
    content: 'Web3 + React = the future of the internet. Building something exciting. Drop your email below if you want early access 👇 #Web3 #DeFi',
    image: null, likes: 204, reposts: 57, replies: 89, liked: false, reposted: false,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(), comments: []
  },
];

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    const stored = localStorage.getItem('chirp_posts');
    return stored ? JSON.parse(stored) : INITIAL_POSTS;
  });

  useEffect(() => {
    localStorage.setItem('chirp_posts', JSON.stringify(posts));
  }, [posts]);

  const addPost = (content, user) => {
    const newPost = {
      id: Date.now(), userId: user.id, username: user.username,
      name: user.name, avatar: user.avatar, verified: user.verified || false,
      content, image: null, likes: 0, reposts: 0, replies: 0,
      liked: false, reposted: false,
      timestamp: new Date().toISOString(), comments: []
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const toggleLike = (postId) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  const toggleRepost = (postId) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, reposted: !p.reposted, reposts: p.reposted ? p.reposts - 1 : p.reposts + 1 }
        : p
    ));
  };

  const addComment = (postId, content, user) => {
    const comment = {
      id: Date.now(), username: user.username, name: user.name,
      avatar: user.avatar, content, timestamp: new Date().toISOString()
    };
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, comments: [...p.comments, comment], replies: p.replies + 1 }
        : p
    ));
  };

  const deletePost = (postId) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, toggleLike, toggleRepost, addComment, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() { return useContext(PostsContext); }
