export function addItem(list, item){
    //estrarre id, title, type, rating e watched
    const { id, title, type = 'movie', rating = null, watched = false} = item;
    return [...list, { id, title, type, rating, watched }];
}
export function formatItem(item) {
  const { title, type, rating, watched } = item;
  const mark = watched ? '✓' : '✗';
  const displayRating = rating !== null ? rating : 'N/A';
  return `[${mark}] ${title} (${type}) - Voto: ${displayRating}`;
}
