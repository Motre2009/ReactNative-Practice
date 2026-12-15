export type DestinationItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  rating: string;
  description: string;
  imageUrl: string;
  isFeatured: boolean;
};

export const CATEGORIES = ['Усі', 'Гори', 'Озера', 'Замки', 'Природа', 'Печери'];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: '1',
    title: 'Озеро Синевир',
    category: 'Озера',
    location: 'Закарпаття',
    rating: '4.9 ★',
    description: 'Найбільше гірське озеро Карпат з кришталево чистою водою.',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Говерла',
    category: 'Гори',
    location: 'Івано-Франківщина',
    rating: '5.0 ★',
    description:
      'Найвища вершина України, що відкриває неймовірні панорами на Чорногірський хребет.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Кам’янець-Подільська фортеця',
    category: 'Замки',
    location: 'Хмельницька обл.',
    rating: '4.8 ★',
    description:
      'Середньовічна фортеця над річкою Смотрич, пам’ятка фортифікаційного мистецтва.',
    imageUrl: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=800',
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Олешківські піски',
    category: 'Природа',
    location: 'Херсонщина',
    rating: '4.7 ★',
    description:
      'Один із найбільших піщаних масивів у Європі з унікальним пустельним ландшафтом.',
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800',
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Озеро Бребенескул',
    category: 'Озера',
    location: 'Закарпаття',
    rating: '4.8 ★',
    description:
      'Найвисокогірніше озеро України на схилі Чорногори, оточене альпійськими луками.',
    imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800',
    isFeatured: true,
  },
  {
    id: '6',
    title: 'Гора Піп Іван',
    category: 'Гори',
    location: 'Івано-Франківщина',
    rating: '4.9 ★',
    description:
      'Друга за висотою вершина України з кам’яною обсерваторією на верхівці.',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    isFeatured: false,
  },
  {
    id: '7',
    title: 'Букові праліси Карпат',
    category: 'Природа',
    location: 'Закарпаття',
    rating: '4.9 ★',
    description:
      'Старовікові букові ліси, внесені до спадщини ЮНЕСКО, з густим зеленим підліском.',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    isFeatured: false,
  },
  {
    id: '8',
    title: 'Хребет Свидовець',
    category: 'Гори',
    location: 'Закарпаття',
    rating: '4.7 ★',
    description:
      'Полонини та гострі скелі Свидовця, звідки видно весь масив Чорногори.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    isFeatured: false,
  },
];
