import { getRandomInteger, getRandomArrayElement } from './util.js';

const PHOTOS_COUNT = 25;
const MIN_MESSAGES_COUNT = 1;
const MAX_MESSAGES_COUNT = 2;
const MIN_AVATAR_NUMBER = 1;
const MAX_AVATAR_NUMBER = 6;
const MIN_COMMENTS_COUNT = 0;
const MAX_COMMENTS_COUNT = 30;
const MIN_LIKES_COUNT = 15;
const MAX_LIKES_COUNT = 200;

const DESCRIPTIONS = [
  'Закат на море',
  'Утренний завтрак',
  'Вкусное кофе',
  'Отдых за границей',
  'Зелёное поле',
  'Вкусный ужин',
  'Подарок родственнику',
  'Ремонт дома',
  'Тик-ток поколение'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = [
  'Ваня',
  'Вася',
  'Витя',
  'Анна',
  'Дарья',
  'Ольга',
  'Пётр',
  'Фёдор',
  'Дмитрий',
  'Евгения'
];

let nextCommentId=0;

const createMessage = () => {
  const count = getRandomInteger(MIN_MESSAGES_COUNT, MAX_MESSAGES_COUNT);
  const messages = [];
  for(let k =0 ; k < count; k++){
    messages.push(getRandomArrayElement(MESSAGES));
  }
  return messages.join(' ');
};

const createComment = () => {
  const id = nextCommentId;
  nextCommentId+=1;

  return{
    id,
    avatar: `img/avatar-${getRandomInteger(MIN_AVATAR_NUMBER, MAX_AVATAR_NUMBER)}.svg`,
    message: createMessage(),
    name: getRandomArrayElement(NAMES)
  };
};

const generateComments = () => {
  const commentsCount = getRandomInteger(MIN_COMMENTS_COUNT, MAX_COMMENTS_COUNT);
  const comments = [];
  for(let i = 0; i < commentsCount; i++){
    comments.push(createComment());
  }return comments;
};

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(MIN_LIKES_COUNT, MAX_LIKES_COUNT),
  comments: generateComments()
});

const photos= [];

for(let j = 1; j <= PHOTOS_COUNT; j++){
  photos.push(createPhoto(j));
}
export{ photos };
