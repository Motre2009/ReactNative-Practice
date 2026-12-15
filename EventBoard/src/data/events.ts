export type EventData = {
  id: string;
  title: string;
  location: string;
  date: string;
  price: string;
  description: string;
  imageUrl: string;
};

export const EVENTS: EventData[] = [
  {
    id: '1',
    title: 'IT Conference 2026',
    location: 'Київ, КВЦ «Парковий»',
    date: '25 Вересня, 10:00',
    price: '1 500 ₴',
    description:
      'Масштабна подія про технології, штучний інтелект та мобільну розробку. На вас чекають понад 20 практичних доповідей, воркшопи та нетворкінг.',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
  },
  {
    id: '2',
    title: 'Design Workshop',
    location: 'Київ, простір «Арт-Квартира»',
    date: '2 Жовтня, 18:30',
    price: '900 ₴',
    description:
      'Практичний воркшоп з UI/UX дизайну: розберемо макети, типографіку та створимо прототип мобільного застосунку разом з менторами.',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
  },
  {
    id: '3',
    title: 'Jazz Night',
    location: 'Київ, клуб «Культ»',
    date: '12 Жовтня, 20:00',
    price: '700 ₴',
    description:
      'Вечір живого джазу з київським квартетом. Дві години музики, тепла атмосфера та напої для всіх гостей.',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
  },
];
