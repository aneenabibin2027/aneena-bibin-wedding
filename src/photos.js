// Vite includes every image in these folders automatically on build.
const files = import.meta.glob('./assets/photos/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}', { eager: true, query: '?url', import: 'default' });
export const galleries = [
  { id: 'save-the-date', title: 'Save the date', sub: 'A beautiful beginning' },
  { id: 'betrothal', title: 'Betrothal', sub: 'The promise of forever' },
  { id: 'wedding', title: 'Marriage', sub: 'Two hearts, one journey' },
  { id: 'post-wedding', title: 'After the wedding', sub: 'Every day, a new memory' },
].map(g => ({ ...g, photos: Object.entries(files)
  .filter(([path]) => path.includes('/' + g.id + '/'))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, url]) => ({ url, sample: path.split('/').pop().startsWith('sample-'), alt: g.title + ' photograph' })) }));
