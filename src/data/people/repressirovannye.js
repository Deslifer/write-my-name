import naRodineImg from '../../assets/images/people/repressirovannye/na-rodine.jpg';
import zaPredelamiImg from '../../assets/images/people/repressirovannye/za-predelami.jpg';
import prochieImg from '../../assets/images/people/repressirovannye/prochie.jpg';

export const repressirovannye = {
  breadcrumbs: [
    { label: 'Главная', to: '/' },
    { label: 'Наследие краеведа', to: '/legacy' },
    { label: 'Времен связующая нить', to: '/legacy/time-thread' },
    { label: 'Репрессированные' },
  ],
  name: 'Репрессированные',
  toc: true,
  blocks: [
    {
      type: 'section',
      id: 'na-rodine',
      title: 'Уроженцы Сунтарского улуса, репрессированные на родине',
      paragraphs: [],
    },
    {
      type: 'image-full',
      src: naRodineImg,
      label: 'Таблица: уроженцы Сунтарского улуса, репрессированные на родине',
    },
    {
      type: 'section',
      id: 'za-predelami',
      title: 'Уроженцы Сунтарского улуса, репрессированные за пределами улуса',
      paragraphs: [],
    },
    {
      type: 'image-full',
      src: zaPredelamiImg,
      label: 'Таблица: уроженцы Сунтарского улуса, репрессированные за пределами улуса',
    },
    {
      type: 'section',
      id: 'prochie',
      title: 'Уроженцы других мест, репрессированные на территории Сунтарского улуса. Прочие категории',
      paragraphs: [],
    },
    {
      type: 'image-full',
      src: prochieImg,
      label: 'Таблица: уроженцы других мест, репрессированные на территории Сунтарского улуса',
    },
  ],
};
