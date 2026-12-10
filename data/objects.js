/* ------------------------------------------------------------------
   Объекты связи Рыбно-Слободского района (РУЭС).
   Источник: Google-таблица «Наличие заземления на объектах КУЭС»,
   лист 506066227, РУЭС = «Рыбно-Слободский», адреса — столбец D.

   Правьте только этот файл. Поля записи:
     id       — служебный идентификатор
     name     — название объекта (как в таблице)
     type     — тип: «здание» (АТС), «Термошкаф», «контейнер»
     village  — населённый пункт
     address  — адрес из таблицы
     lat/lon  — координаты (десятичные, через точку!)
     approx   — true = точка поставлена по центру села (уточнить)
     ground   — наличие заземления
     date     — дата измерения
     ohm      — сопротивление, Ом
     ok       — соответствует / не соответствует
     photos   — пути к фото относительно index.html
------------------------------------------------------------------- */

window.OBJECTS = [
  {id:"o01",name:"Б.Кульга",type:"здание",village:"Большая Кульга",address:"Рыбно-Слободский р-н, с.Б.Кульга, ул. Школьная 11а",lat:55.5137,lon:50.35536,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,10",ok:"Соответсвует",photos:["media/atc/atc-76.jpg","media/atc/atc-77.jpg","media/atc/atc-78.jpg","media/atc/atc-79.jpg","media/atc/atc-80.jpg","media/atc/atc-81.jpg","media/atc/atc-82.jpg","media/atc/atc-83.jpg"]},
  {id:"o02",name:"Б.Машляк",type:"здание",village:"Большой Машляк",address:"Рыбно-Слободский р-н, с.Б.Машляк, ул. Школьная 1а",lat:55.68289,lon:50.68557,approx:true,ground:"Имеется",date:"05.06.2014",ohm:"2,30",ok:"Соответсвует",photos:[]},
  {id:"o03",name:"Бетьки",type:"здание",village:"Бетьки",address:"Рыбно-Слободский р-н, с.Бетьки, ул. Молодежная 1",lat:55.51833,lon:50.18322,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,30",ok:"Соответсвует",photos:["media/atc/atc-18.jpg","media/atc/atc-19.jpg","media/atc/atc-20.jpg","media/atc/atc-21.jpg","media/atc/atc-22.jpg","media/atc/atc-23.jpg","media/atc/atc-24.jpg"]},
  {id:"o04",name:"К.Букаш",type:"здание",village:"Кутлу-Букаш",address:"Рыбно-Слободский р-н, с.К.Букаш, ул. Маяковского 33",lat:55.63632,lon:50.63411,approx:true,ground:"Имеется",date:"05.06.2014",ohm:"2,30",ok:"Соответсвует",photos:[]},
  {id:"o05",name:"Корноухово",type:"здание",village:"Корноухово",address:"Рыбно-Слободский р-н, с.Корноухово, ул. Совхозная 5",lat:55.55052,lon:49.89321,approx:true,ground:"Имеется",date:"29.06.2026",ohm:"0,50",ok:"Соответсвует",photos:[]},
  {id:"o06",name:"Кугарчино",type:"здание",village:"Кугарчино",address:"Рыбно-Слободский р-н, с.Кугарчино, ул. Советская 43а",lat:55.55099,lon:50.46313,approx:false,ground:"Имеется",date:"10.07.2026",ohm:"1,30",ok:"Соответсвует",photos:[]},
  {id:"o07",name:"Кукеево",type:"здание",village:"Кукеево",address:"Рыбно-Слободский р-н, с.Кукеево, ул. Новая 5",lat:55.66,lon:50.42364,approx:true,ground:"Имеется",date:"10.07.2026",ohm:"0,50",ok:"Соответсвует",photos:["media/atc/atc-71.jpg","media/atc/atc-72.jpg","media/atc/atc-73.jpg","media/atc/atc-74.jpg","media/atc/atc-75.jpg"]},
  {id:"o08",name:"М.Атмас",type:"здание",village:"Малый Атмас",address:"Рыбно-Слободский р-н, с.М.Атмас, ул. Гагарина 9 б",lat:55.55587,lon:50.15498,approx:true,ground:"Имеется",date:"03.07.2026",ohm:"2,20",ok:"Соответсвует",photos:[]},
  {id:"o09",name:"Масловка",type:"здание",village:"Масловка",address:"Рыбно-Слободский р-н, с.Масловка, ул. Центральная 2",lat:55.44012,lon:49.99142,approx:true,ground:"Имеется",date:"02.06.2014",ohm:"2,40",ok:"Соответсвует",photos:[]},
  {id:"o10",name:"Новый Арыш",type:"здание",village:"Новый Арыш",address:"Рыбно-Слободский р-н, с.Н.Арыш, ул. Школьная 30",lat:55.65145,lon:50.29979,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,60",ok:"Соответсвует",photos:["media/atc/atc-64.jpg","media/atc/atc-65.jpg","media/atc/atc-66.jpg","media/atc/atc-67.jpg","media/atc/atc-68.jpg","media/atc/atc-69.jpg","media/atc/atc-70.jpg"]},
  {id:"o11",name:"ОПТС",type:"здание",village:"Рыбная Слобода",address:"Рыбно-Слободский р-н, пгт.Рыбная Слобода, ул.Ленина 52а",lat:55.46335,lon:50.14543,approx:true,ground:"Имеется",date:"29.06.2026",ohm:"0,29",ok:"Соответсвует",photos:[]},
  {id:"o12",name:"Полянка",type:"здание",village:"Полянка",address:"Рыбно-Слободский р-н, с.Полянка, ул. Механизаторов 3 б",lat:55.46761,lon:50.10995,approx:true,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:["media/atc/atc-01.jpg","media/atc/atc-02.jpg","media/atc/atc-03.jpg","media/atc/atc-04.jpg","media/atc/atc-05.jpg","media/atc/atc-06.jpg","media/atc/atc-07.jpg","media/atc/atc-08.jpg","media/atc/atc-09.jpg","media/atc/atc-10.jpg","media/atc/atc-11.jpg","media/atc/atc-12.jpg","media/atc/atc-13.jpg","media/atc/atc-14.jpg","media/atc/atc-15.jpg","media/atc/atc-16.jpg","media/atc/atc-17.jpg"]},
  {id:"o13",name:"Тавларово",type:"здание",village:"Тавларово",address:"Рыбно-Слободский р-н, с.Тавларово, ул. Ленина 50",lat:55.69428,lon:50.59015,approx:true,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:["media/atc/atc-35.jpg","media/atc/atc-48.jpg","media/atc/atc-49.jpg","media/atc/atc-50.jpg","media/atc/atc-51.jpg","media/atc/atc-52.jpg","media/atc/atc-53.jpg","media/atc/atc-54.jpg","media/atc/atc-55.jpg","media/atc/atc-56.jpg","media/atc/atc-57.jpg"]},
  {id:"o14",name:"Верхний Тимерлек",type:"здание",village:"Верхний Тимерлек",address:"Рыбно-Слободский р-н, с.Тимерлик, ул. Советская 4а",lat:55.59204,lon:50.39218,approx:false,ground:"Имеется",date:"04.06.2014",ohm:"2,20",ok:"Соответсвует",photos:["media/atc/atc-36.jpg","media/atc/atc-37.jpg","media/atc/atc-38.jpg","media/atc/atc-39.jpg","media/atc/atc-40.jpg","media/atc/atc-41.jpg","media/atc/atc-42.jpg","media/atc/atc-43.jpg","media/atc/atc-44.jpg","media/atc/atc-45.jpg","media/atc/atc-46.jpg"]},
  {id:"o15",name:"Урахча",type:"здание",village:"Урахча",address:"Рыбно-Слободский р-н, с.Урахча, ул. Ленина 15а",lat:55.49377,lon:50.44012,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,10",ok:"Соответсвует",photos:[]},
  {id:"o16",name:"Ш.Тулуш",type:"здание",village:"Шетнево-Тулуши",address:"Рыбно-Слободский р-н, с.Ш.Тулуши, ул. М.Джалиля 18",lat:55.6036,lon:49.79313,approx:true,ground:"Имеется",date:"11.07.2026",ohm:"3,50",ok:"Соответсвует",photos:["media/atc/atc-25.jpg","media/atc/atc-26.jpg","media/atc/atc-27.jpg","media/atc/atc-28.jpg","media/atc/atc-29.jpg","media/atc/atc-30.jpg","media/atc/atc-31.jpg","media/atc/atc-32.jpg","media/atc/atc-33.jpg"]},
  {id:"o17",name:"Шумбут",type:"здание",village:"Шумбут",address:"Рыбно-Слободский р-н, с.Шумбут, ул. Советская 18",lat:55.5598,lon:50.68683,approx:true,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:[]},
  {id:"o18",name:"Юлсубино",type:"здание",village:"Юлсубино",address:"Рыбно-Слободский р-н, с.Юлсубино, ул. Школьная 1",lat:55.6004,lon:50.46948,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,20",ok:"Соответсвует",photos:[]},
  {id:"o19",name:"Ямашево",type:"здание",village:"Ямашево",address:"Рыбно-Слободский р-н, с.Ямашево, ул. Х.Такташа 3а",lat:55.62987,lon:50.44699,approx:true,ground:"Имеется",date:"07.07.2026",ohm:"3,50",ok:"Соответсвует",photos:[]},
  {id:"o20",name:"Б.Ошняк",type:"контейнер",village:"Большой Ошняк",address:"Рыбно-Слободский р-н, с.Б.Ошняк, ул. Тукая 28а",lat:55.5241,lon:49.93715,approx:true,ground:"Имеется",date:"03.06.2014",ohm:"2,30",ok:"Соответсвует",photos:[]},
  {id:"o21",name:"Б.Салтан",type:"контейнер",village:"Большой Салтан",address:"Рыбно-Слободский р-н, с.Б.Салтан, ул.  Малая 1",lat:55.61537,lon:49.93435,approx:true,ground:"Имеется",date:"02.07.2026",ohm:"2,20",ok:"Соответсвует",photos:[]},
  {id:"o22",name:"М.Ошняк",type:"контейнер",village:"Малый Ошняк",address:"Рыбно-Слободский р-н, с.М.Ошняк, ул. Красноармейская 32",lat:55.5172,lon:49.98591,approx:true,ground:"Имеется",date:"10.07.2026",ohm:"3,50",ok:"Соответсвует",photos:[]},
  {id:"o23",name:"Ст.Арыш",type:"контейнер",village:"Старый Арыш",address:"Рыбно-Слободский р-н, с.Ст. Арыш, ул. Школьная 25а",lat:55.60641,lon:50.17353,approx:true,ground:"Имеется",date:"07.07.2026",ohm:"0,20",ok:"Соответсвует",photos:[]},
  {id:"o24",name:"ТШ Заводская",type:"контейнер",village:"Рыбная Слобода",address:"Рыбно-Слободский р-н, пгт.Рыбная Слобода, ул. Заводская 6а",lat:55.46457,lon:50.16559,approx:true,ground:"Имеется",date:"29.06.2026",ohm:"0,50",ok:"Соответсвует",photos:[]},
  {id:"o25",name:"Анатыш",type:"Термошкаф",village:"Анатыш",address:"Рыбно-Слободский р-н, с.Анатыш, ул. Центральная 37",lat:55.48022,lon:50.13816,approx:true,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:[]},
  {id:"o26",name:"Б.Елга",type:"Термошкаф",village:"Большая Елга",address:"Рыбно-Слободский р-н, с.Б.Елга, ул. Октябрьская 26",lat:55.42627,lon:49.88437,approx:true,ground:"Имеется",date:"26.06.2026",ohm:"0,70",ok:"Соответсвует",photos:[]},
  {id:"o27",name:"Б.Чукаево",type:"Термошкаф",village:"Балыклы-Чукаево",address:"Рыбно-Слободский р-н, с.Б.Чукаево, ул. Центральная 11",lat:55.59187,lon:50.11225,approx:true,ground:"Имеется",date:"02.07.2026",ohm:"1,80",ok:"Соответсвует",photos:[]},
  {id:"o28",name:"Биектау",type:"Термошкаф",village:"Биектау",address:"Рыбно-Слободский р-н, с.Биектау, ул. Сафиуллина 2",lat:55.60661,lon:50.67701,approx:true,ground:"Имеется",date:"02.07.2026",ohm:"1,00",ok:"Соответсвует",photos:[]},
  {id:"o29",name:"Р.Ошняк",type:"Термошкаф",village:"Русский Ошняк",address:"Рыбно-Слободский р-н, с.Р.Ошняк, ул. Профсоюзная 4",lat:55.47,lon:50.03591,approx:false,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:[]},
  {id:"o30",name:"Тр.Урай",type:"Термошкаф",village:"Троицкий Урай",address:"Рыбно-Слободский р-н, с.Т.Урай, ул. Почтовая 4/2",lat:55.45613,lon:50.23089,approx:true,ground:"Имеется",date:"04.06.2014",ohm:"2,50",ok:"Соответсвует",photos:[]},
  {id:"o31",name:"ТШ Октябрьская",type:"Термошкаф",village:"Рыбная Слобода",address:"Рыбно-Слободский р-н, пгт.Рыбная Слобода, ул.Октябрьская 23а",lat:55.46295,lon:50.12774,approx:true,ground:"Имеется",date:"29.06.2026",ohm:"0,74",ok:"Соответсвует",photos:[]},
  {id:"o32",name:"Яна Сала",type:"Термошкаф",village:"Околоток-Янгасала",address:"Рыбно-Слободский р-н, с.Яна Сала, ул. Калинина 102",lat:55.57023,lon:50.63959,approx:true,ground:"Не имеется",date:"",ohm:"",ok:"Не соответсвует",photos:[]},
  {id:"o33",name:"Шеморбаш",type:"здание",village:"Шеморбаш",address:"Рыбно-Слободский р-н, с. Шеморбаш (в таблице заземления объекта нет)",lat:55.73072,lon:50.59822,approx:true,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-34.jpg"]},
  {id:"o34",name:"Нижний Тимерлек",type:"здание",village:"Нижний Тимерлек",address:"Рыбно-Слободский р-н, с. Нижний Тимерлек (в таблице заземления объекта нет)",lat:55.57673,lon:50.40321,approx:true,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-47.jpg"]},
  {id:"o35",name:"Кзыл-Юлдуз",type:"здание",village:"Кзыл-Юлдузский лесхоз",address:"Рыбно-Слободский р-н, с. Кзыл-Юлдузский лесхоз (в таблице заземления объекта нет)",lat:55.71264,lon:50.50707,approx:true,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-58.jpg"]},
  {id:"o36",name:"Мельничный Починок",type:"здание",village:"Мельничный Починок",address:"Рыбно-Слободский р-н, с. Мельничный Починок (в таблице заземления объекта нет)",lat:55.50826,lon:50.47686,approx:true,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-59.jpg"]},
  {id:"o37",name:"Челны-Баш",type:"здание",village:"Челны-Баш",address:"Рыбно-Слободский р-н, д. Челны-Баш (в таблице заземления объекта нет)",lat:55.56893,lon:50.60381,approx:true,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-60.jpg"]},
  {id:"o38",name:"БС Бетьки",type:"БС",village:"Бетьки",address:"Рыбно-Слободский р-н, с. Бетьки (БС)",lat:55.51600,lon:50.18612,approx:false,ground:"",date:"",ohm:"",ok:"",photos:["media/atc/atc-61.jpg","media/atc/atc-62.jpg","media/atc/atc-63.jpg"]}
];

/* Центр и границы района — для кнопки «Показать весь район» */
window.MAP_CENTER = [55.52, 50.24];
window.MAP_ZOOM = 10;