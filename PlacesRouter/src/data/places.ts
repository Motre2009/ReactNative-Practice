export interface Place {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  rating: number;
}

export const PLACES: Place[] = [
  {
    id: 'synevyr',
    title: 'Озеро Синевир',
    category: 'Озера',
    location: 'Закарпатська область',
    description:
      'Найбільше гірське озеро Карпат, перлина Закарпаття з кришталево чистою водою та неймовірною природою навколо.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
    rating: 4.9,
  },
  {
    id: 'hoverla',
    title: 'Гора Говерла',
    category: 'Гори',
    location: 'Івано-Франківська область',
    description:
      'Найвища точка України (2061 м), розташована на Чорногірському хребті. Популярний туристичний маршрут для активного відпочинку.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    rating: 5.0,
  },
  {
    id: 'kamianets',
    title: 'Кам’янець-Подільська фортеця',
    category: 'Замки',
    location: 'Хмельницька область',
    description:
      'Середньовічний замок-фортеця над мальовничим каньйоном річки Смотрич. Одне з найвідоміших історичних укріплень України.',
    imageUrl: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=800',
    rating: 4.8,
  },
  {
    id: 'oleshkiv',
    title: 'Олешківські піски',
    category: 'Природа',
    location: 'Херсонська область',
    description:
      'Унікальний піщаний масив, напівпустеля з барханами висотою до 5 метрів та неповторною флорою і фауною.',
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800',
    rating: 4.7,
  },
];

export function getPlaceById(id: string): Place | undefined {
  return PLACES.find((place) => place.id === id);
}
