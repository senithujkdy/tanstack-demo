export const postsKeys = {
  all: ['posts'],
  infinite: () => [...postsKeys.all, 'infinite'],
};
