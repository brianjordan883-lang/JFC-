const norm = (s) => String(s ?? '').toLowerCase().replaceAll('ё', 'е').trim();

// Поиск по словам в любом порядке: «александр покат» найдёт «ПОКАТИЛОВ АЛЕКСАНДР»
export function matches(text, query) {
  const q = norm(query);
  if (!q) return true;
  const t = norm(text);
  return q.split(/\s+/).every((word) => t.includes(word));
}

export function filterByName(list, query, getName = (x) => x.name) {
  return list.filter((item) => matches(getName(item), query));
}
