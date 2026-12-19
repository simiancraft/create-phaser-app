// husky is a devDependency: a production install (`bun install --production`)
// has no hooks to set up and no husky to set them up with.
try {
  const { default: husky } = await import('husky');
  console.log(husky());
} catch (error) {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
}
