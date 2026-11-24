export type Developer = {
  name: string
  role: string
  about: string
  avatar: string
  github: string
}

const placeholderRole = 'выбрать'
const placeholderAbout = 'написать'

export const developers: Developer[] = [
  {
    name: 'Милан',
    role: 'Тимлидер',
    about: placeholderAbout,
    avatar: 'https://github.com/MilanZdravkovich.png',
    github: 'https://github.com/MilanZdravkovich',
  },
  {
    name: 'Анастасия',
    role: 'Помошник тимлидера',
    about: placeholderAbout,
    avatar: 'https://github.com/beluza-n.png',
    github: 'https://github.com/beluza-n',
  },
  {
    name: 'Юлия',
    role: placeholderRole,
    about: placeholderAbout,
    avatar: 'https://github.com/Yulia-Pospelova.png',
    github: 'https://github.com/Yulia-Pospelova',
  },
  {
    name: 'Дарья',
    role: 'Junior, укротитель отступов',
    about:
      'Начинающий frontend-разработчик. Осваиваю React, TypeScript и CSS, учусь превращать макеты в интерфейсы и понимать, что происходит под капотом проекта. Пока иногда воюю с отступами, зато уже знаю, что npm install — не заклинание, а начало приключения.',
    avatar: 'https://github.com/shurupova-dara.png',
    github: 'https://github.com/shurupova-dara',
  },
  {
    name: 'Мария',
    role: placeholderRole,
    about: placeholderAbout,
    avatar: 'https://github.com/bartM04.png',
    github: 'https://github.com/bartM04',
  },
  {
    name: 'SawyLynx',
    role: placeholderRole,
    about: placeholderAbout,
    avatar: 'https://github.com/SawyLynx.png',
    github: 'https://github.com/SawyLynx',
  },
  {
    name: 'meylishemrayev',
    role: placeholderAbout,
    about: placeholderAbout,
    avatar: 'https://github.com/meylishemrayev.png',
    github: 'https://github.com/meylishemrayev',
  },
  {
    name: 'shaleevm',
    role: placeholderRole,
    about: placeholderAbout,
    avatar: 'https://github.com/shaleevm.png',
    github: 'https://github.com/shaleevm',
  },
  {
    name: 'Роман',
    role: placeholderRole,
    about: placeholderAbout,
    avatar: 'https://github.com/roman-vorobev.png',
    github: 'https://github.com/roman-vorobev',
  },
]
