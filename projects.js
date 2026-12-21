/* Проєкти нової вкладки. Порядок тут = порядок на сторінці.
   Кожен рядок у rows стає одним рядом на сторінці, size = ширина і висота файлу.
   image  – картинка          loop – короткий ролик без звуку, грає сам
   video  – ролик із плеєром  youtube – id відео з YouTube, грає саме, коли його видно */
window.PROJECTS=[
  {title:{uk:'Назва проєкту 1',en:'Project title 1'},client:{uk:'Клієнт: назва',en:'Client: name'},
   about:{uk:'Одне-два речення: яке було завдання і що ви зробили.',en:'One or two sentences: the task and what you made.'},
   rows:[[{image:'media/demo-a.svg',size:[1080,1350]},{image:'media/demo-b.svg',size:[1080,1350]},{image:'media/demo-c.svg',size:[1080,1350]}]]},
  {title:{uk:'Назва проєкту 2',en:'Project title 2'},client:{uk:'Клієнт: назва',en:'Client: name'},
   about:{uk:'Приклад ряду, де вертикальні ролики стоять поруч із фото.',en:'An example row with vertical clips next to a photo.'},
   rows:[[{loop:'media/demo-loop.mp4',size:[720,1280]},{image:'media/demo-d.svg',size:[1500,1000]},{loop:'media/demo-loop.mp4',size:[720,1280]}]]},
  {title:{uk:'Гра в Instagram stories',en:'Instagram stories game'},client:{uk:'Клієнт: Vodafone',en:'Client: Vodafone'},
   about:{uk:'Приклад відео з YouTube: грає одразу на сторінці, без звуку.',en:'An example YouTube video: it plays right on the page, muted.'},
   rows:[[{youtube:'rtMwdffjJMs',size:[16,9]}]]},
  {title:{uk:'Назва проєкту 4',en:'Project title 4'},client:{uk:'Клієнт: назва',en:'Client: name'},
   about:{uk:'Приклад довшого відео зі звуком і плеєром.',en:'An example of a longer video with sound and a player.'},
   rows:[[{video:'media/demo-video.mp4',poster:'media/demo-video.jpg',size:[1280,720]}]]}
];
