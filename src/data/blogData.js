export const posts = [
  {
    id: 1,
    title: 'My First Blog Post',
    content:
      'Welcome to my blog! This is my very first post, built with React and Vite. I am learning how components, props, and state work together, and I hope you enjoy following along as I build more.',
    author: 'Radhey Patel',
    date: '2026-10-16',
  },
  {
    id: 2,
    title: 'Learning React Hooks',
    content:
      'This week I started using hooks like useState and useEffect. Hooks let function components hold state and run side effects, which makes my code a lot shorter than the class components I read about at first.',
    author: 'Radhey Patel',
    date: '2026-10-23',
  },
  {
    id: 3,
    title: 'Why I Like Component-Based Design',
    content:
      'Breaking a page into small components, like a header, a post, and a comment section, makes each piece easier to build, test, and reuse. Props let the pieces talk to each other without getting tangled.',
    author: 'Radhey Patel',
    date: '2026-10-30',
  },
];

export const getPostById = (id) => posts.find((post) => post.id === Number(id));