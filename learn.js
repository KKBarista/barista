/* Круассан: Обучение + экзамен + правка сроков + публикация */
(function(){
var KEY='kkbar9',LK='kklearn',PK='kkpub';
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v||d}catch(e){return d}}
function W(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ST(){return J(KEY,{})}
function adm(){var l=document.getElementById('lock');return !!l&&l.className.indexOf('on')>=0}
function say(t){var x=document.getElementById('tst');if(!x)return;x.innerHTML=t;x.className='on';clearTimeout(say._t);say._t=setTimeout(function(){x.className=''},4000)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function ov(t,b,f){var o=document.getElementById('ov');if(!o)return;document.getElementById('ovt').innerHTML=t;document.getElementById('ovb').innerHTML=b;document.getElementById('ovf').innerHTML=f||'';document.getElementById('ovf').style.display=f?'flex':'none';o.className='ov on';document.getElementById('ovb').scrollTop=0}
var MODS=[
['tree','🌱','Кофейное дерево и зерно','Ботаника, арабика и робуста, сбор','<p>Кофе — это косточка плода дерева рода Coffea. Плод называют кофейной вишней.</p><h4>Строение вишни</h4><ul><li>кожица и мякоть</li><li>пергаментная оболочка</li><li>серебристая кожица</li><li>обычно два зерна внутри</li></ul><h4>Виды</h4><ul><li><b>Арабика</b> — 60–70% рынка, высоты 800–2200 м, 15–24 °C, кофеин 1,2–1,5%, сложный вкус и кислотность.</li><li><b>Робуста</b> — ниже 800 м, кофеин 2,2–2,7%, плотное тело, горечь, стабильная крема.</li><li><b>Либерика</b> — доли процента рынка.</li></ul><p>Первый урожай через 3–4 года, созревание арабики 6–9 месяцев.</p><h4>Сбор</h4><ul><li><b>Селективный</b> — вручную только спелые вишни: дорого, но чисто и сладко.</li><li><b>Стриппинг</b> — срывают всё подряд: дёшево, но много дефектов.</li></ul>'],
['geo','🌍','Терруар: где растёт','Африка, Азия, Америка','<p>Кофейный пояс — между тропиками. Климат, высота и почва дают разный вкус.</p><h4>Африка</h4><p>Эфиопия, Кения, Танзания. Высокогорья, прохладные ночи, вулканические почвы → яркая кислотность, жасмин, роза, тропические фрукты, черника, цитрус.</p><h4>Азия</h4><p>Индонезия, Индия, Вьетнам. Муссоны и влажность → плотное тяжёлое тело, землистые, древесные, табачные ноты, корица, мускат.</p><h4>Америка</h4><p>Бразилия, Колумбия, Гватемала, Коста-Рика. Стабильное тепло и вулканические почвы → фрукты и шоколад, мягкое послевкусие, средняя кислотность.</p>'],
['proc','💧','Обработки ягоды','Натуральная, мытая, хани','<ul><li><b>Натуральная (сухая)</b> — вишню сушат целиком на солнце недели. Лёгкая ферментация, мякоть отдаёт зерну сладость → ягодность, плотное тело.</li><li><b>Мытая</b> — мякоть снимают механически, ферментируют в воде, промывают и сушат → чистая чашка, яркая кислотность.</li><li><b>Хани</b> — кожуру сняли, часть сладкой клейковины оставили → медовый цвет, сиропная текстура, сладость.</li></ul><p>Финиш любой обработки — влажность зерна <b>10–12%</b>, затем халлинг (снятие оболочек) и сортировка.</p>'],
['roast','🔥','Обжарка','7 этапов, крэки, дегазация','<ol><li>Подготовка и сортировка зелёного зерна.</li><li>Сушка — удаление влаги.</li><li>Жёлтая фаза — карамелизация сахаров и реакции Майяра.</li><li><b>Первый крэк 180–200 °C</b> — зерно расширяется, выходит CO₂, слышен хлопок.</li><li>Развитие аромата — шоколад, орех, карамель; кислотность падает.</li><li><b>Второй крэк 220–230 °C</b> — масла на поверхности, дым, горечь.</li><li>Резкое охлаждение воздухом или водой.</li></ol><div class="nt">После обжарки зерно дегазируется 3–7 дней. Рабочее окно — примерно 7–30 дней после обжарки.</div>'],
['bean','🫘','Наше зерно КК','Бленд 80/20, лоты, рецепт','<p><b>Бленд КК: Бразилия Сантос Мицуи 80% + Эфиопия Гуджи 20%</b>, 100% арабика, натуральная обработка.</p><ul><li>Обжарщик: <b>Port-O-Manufaktura</b></li><li>Обжарка: средняя, под молочко</li><li>Букет: сухофрукты, косточковые фрукты, какао, фундук</li><li>Баланс: кислотность средняя, сладость средняя, горечь ниже средней</li></ul><h4>Лоты</h4><p><b>Бразилия Сантос Мицуи</b> — Минас-Жерайс, Серрадо: плато 1000 м, деревья на солнце без затенения, сбор механизирован, шоколадно-ореховый профиль.</p><p><b>Эфиопия Гуджи</b> — Оромия: мелкие фермеры, ручной сбор и сортировка, сушка в тени на приподнятых платформах до 12% влажности.</p><div class="nt ok"><b>Рецепт: 15 г вход → 30 г выход → 25 сек. Допуск ±0,1 по входу, выходу и времени.</b> Коэффициент 1:2.</div><h4>Что сказать гостю</h4><p>«Смесь Бразилии и Эфиопии, натуральной обработки, средней обжарки под молоко: шоколад и орех в основе, лёгкая фруктовая кислинка в послевкусии».</p>'],
['extract','⚗️','Экстракция','Параметры, недо и пере','<p>Экстракция — извлечение растворимых веществ из зерна.</p><ul><li>Температура 90–95 °C, рабочая <b>92–93</b></li><li>Время 20–35 с, рабочее <b>25 ±0,1</b></li><li>Давление 8,2–9 бар</li><li>Доза <b>15 г ±0,1</b>, выход <b>30 г ±0,1</b></li></ul><h4>Недоэкстракция</h4><ul><li>мало сладости</li><li>травянистые, овощные ноты</li><li>агрессивная кислотность</li><li>вязкость</li></ul><h4>Переэкстракция</h4><ul><li>таблеточная горечь</li><li>сухость</li><li>некачественное тело</li></ul><div class="nt">Пролив 30 с → помол крупнее (+1 Coarse). Пролив 20 с → мельче (−1 Fine). После изменения помола следующую порцию выбросить.</div>'],
['milk','🥛','Молоко и латте-арт','Питчер, паровик, 60–65 °C','<ul><li>Молоко занимает <b>30–50%</b> питчера, отмеряем по весам по ТТК.</li><li>Остаток после напитка — <b>не более 10–15 мл</b>.</li><li>Молоко храним <b>+2…+6 °C</b>, растительное после вскрытия <b>2–3 суток</b> с датой на бутылке.</li></ul><h4>Взбивание</h4><ol><li>Продуть паровик.</li><li>Питчер на 4 четверти, паровик под <b>45°</b> в середину верхней четверти.</li><li>Впустить воздух резким потоком — расширение.</li><li>Погружение <b>1–1,5 см</b>, молоко вращается по стенкам.</li><li><b>60–65 °C</b>: ладони у дна горячо — убрать руку, через 1–2 с выключить пар.</li><li>Протереть серой тряпкой и продуть форсунку.</li></ol><h4>Латте-арт</h4><p>Критерии: контраст, симметрия, центр рисунка, кольцо крема по краю.</p><div class="nt bad">Ошибки: льём слишком медленно — пена остаётся в питчере; поднимаем питчер высоко — молоко «тонет», рисунка нет.</div>'],
['grind','⚙️','Помол и кофемолка','Жернова, настройка, заклинивание','<p>Плоские жернова, ≈1600 об/мин, ресурс <b>590 кг</b>, помол «по требованию» прямо в холдер, дозировка таймером. Сводим жернова — мельче, разводим — крупнее.</p><h4>Время намала → вес</h4><ul><li>0,1 с ≈ 0,1 г</li><li>0,2 с ≈ 0,2–0,3 г</li><li>0,3 с ≈ 0,5 г</li></ul><h4>Заклинили жернова</h4><ol><li>Пометить текущую величину помола.</li><li>Подставить стакан под тракт или сдвинуть кофемолку к нокбоксу.</li><li>Двойной помол, двигать в Coarse, пока жернова не сработают.</li><li>Вернуть в Fine на отметку.</li></ol><p>Проверять помол нужно с каждой порции эспрессо.</p>'],
['clean','🧽','Чистка и санитария','Кофемашина, инвентарь, оборудование','<h4>Кофемашина — ежедневно в конце дня</h4><ol><li>Щёткой уплотнители.</li><li>Слепой фильтр в холдер.</li><li><b>2 г</b> средства по весам.</li><li>Холдер в группу, пролив <b>3–5 с</b>.</li><li>Пауза <b>1–2 мин</b>.</li><li>Повторить <b>7–9 раз</b>, перерыв 5–7 с.</li><li>Пролив без холдера, затем <b>2–3 раза</b> без средства.</li><li>Холдеры и сетки замочить: 2 г + горячая вода до ручки.</li></ol><h4>Инвентарь</h4><p>Механическая очистка → мытьё <b>91N</b> при <b>≥45 °C</b> → ополаскивание <b>≥65 °C</b> → дезинфекция <b>78 Бентус Про</b> по экспозиции → финальное ополаскивание → сушка вертикально, не стопкой.</p><h4>Оборудование</h4><ul><li>Миксер и соковыжималка: только съёмные части мыть, корпус протирать — <b>не погружать</b>.</li><li>Льдогенератор: 91N 10–15 мин, полный цикл, <b>первый лёд утилизировать</b>.</li><li>Тряпки: чёрная — поверхности, серая — форсунка; промывать не реже раза в час.</li></ul>'],
['cup','👅','Чашка: тело и дегустация','Как понять и передать вкус','<p><b>Тело</b> — совокупность ощущений во рту: насыщенность, текстура, богатство. Оцениваем интенсивность и качество.</p><ul><li>лёгкое — почти воздушное (Эфиопия)</li><li>среднее — баланс (Центральная Америка)</li><li>плотное — кремовое, маслянистое (эспрессо-смеси, Индонезия)</li></ul><h4>Порядок дегустации</h4><ol><li>Аромат</li><li>Кислотность</li><li>Плотность</li><li>Вкусовые ноты — жидкость должна коснуться всего языка</li><li>Послевкусие</li></ol><p><b>Баланс</b> — гармония кислотности, горечи и сладости, а не равные доли. Тело должно быть шелковистым, послевкусие длительным и приятным.</p>'],
['terms','📖','Термины бариста','Короткий словарь','<ul><li><b>Варочная группа</b> — узел, куда ставится холдер; латунь держит температуру. Не гонять одну группу постоянно: разная накипь → разная скорость.</li><li><b>Холдер (портафильтр)</b> — съёмная ручка с корзиной.</li><li><b>Дисперсионная сетка</b> — равномерно распределяет воду по таблетке.</li><li><b>Корзина</b> — перфорированная ёмкость под порцию кофе.</li><li><b>Слепой фильтр</b> — без отверстий, для чистки.</li><li><b>Нокбокс</b> — отверстие с баком для таблетки.</li><li><b>Темпер / мат</b> — пресс и коврик; темперовка только на мате.</li><li><b>Предпролив</b> — пролив группы до холдера, смывает масла.</li><li><b>Питчер</b> — кувшин для молока.</li><li><b>П/Ф</b> — полуфабрикат: сироп, настой, концентрат, сливки.</li><li><b>Прц</b> — порция эспрессо: 1 = 30 г, 0,5 = 15 г.</li></ul>']];
var QUIZ=[
['Рабочий рецепт эспрессо в Круассане?',['18→36 за 30 с','15→30 за 25 с','14→40 за 20 с'],1,'15 г вход, 30 г выход, 25 секунд, коэффициент 1:2.'],
['Наш допуск по входу, выходу и времени?',['±0,1','±2','±5'],0,'Погрешность не больше 0,1 — по граммам и по секундам.'],
['Коэффициент эспрессо?',['1:1','1:2','1:3'],1,'На одну часть кофе — две части напитка.'],
['Рабочая температура воды?',['85–88','92–93','98–100'],1,'Давление 8,2–9 бар.'],
['Рабочее давление?',['4–6 бар','8,2–9 бар','12 бар'],1,'Ниже — недоэкстракция и слабая крема.'],
['Пролив 30 секунд — что делать?',['Уменьшить дозу','+1 деление Coarse','−1 деление Fine'],1,'Частицы слишком мелкие, воде тяжело.'],
['Пролив 20 секунд?',['+1 Coarse','−1 Fine','Ничего'],1,'Частицы крупные, вода проходит слишком легко.'],
['После изменения помола первую порцию…',['Сразу варим','Выбрасываем','Взвешиваем и варим'],1,'В тракте остались старые частицы.'],
['Как часто проверяем помол?',['Раз в смену','С каждой порции эспрессо','Раз в час'],1,'Настройка проверяется постоянно.'],
['0,2 секунды намала — это примерно…',['0,1 г','0,2–0,3 г','1 г'],1,'0,1 с ≈ 0,1 г; 0,3 с ≈ 0,5 г.'],
['Ресурс жерновов?',['190 кг','590 кг','1500 кг'],1,'Плоские жернова, ≈1600 об/мин.'],
['Заклинили жернова. Первое действие?',['Разобрать кофемолку','Пометить величину помола','Промыть водой'],1,'Потом двойной помол и движение в Coarse.'],
['Молоко в питчере занимает…',['10–20%','30–50%','до краёв'],1,'Иначе не погрузить паровик или перельётся.'],
['Остаток молока после напитка?',['0 мл','не более 10–15 мл','50 мл'],1,'Отмеряем по весам строго по ТТК.'],
['Угол паровика при взбивании?',['15°','45°','90°'],1,'В середину верхней четверти питчера.'],
['Глубина погружения паровика?',['1–1,5 см','5 см','до дна'],1,'Молоко должно вращаться по стенкам.'],
['Температура молока?',['50–55','60–65','70–75'],1,'Ладони горячо — через 1–2 с выключить пар.'],
['Как определяем температуру молока?',['Термометром','Тактильно, ладонь ко дну','На глаз по пене'],1,'Питчер должен быть металлический.'],
['Серая тряпка — для чего?',['Поверхности','Форсунка','Пол'],1,'Чёрная — рабочие поверхности.'],
['Как часто промывать тряпки?',['Раз в смену','Не реже 1 раза в час','Раз в 3 часа'],1,'Всегда чистые и влажные.'],
['Температура хранения молока?',['0…+2','+2…+6','+8…+10'],1,'И безопасность, и лучшее взбивание.'],
['Растительное молоко после вскрытия?',['12 часов','2–3 суток','неделя'],1,'Дата вскрытия клеится на бутылку.'],
['Где НЕЛЬЗЯ хранить весы?',['На мате','Под кофемашиной','В ящике'],1,'Удары и вода убивают точность.'],
['Работа без весов…',['Разрешена в час пик','Запрещена','На усмотрение бариста'],1,'Погрешность 0,1 г меняет вкус.'],
['Зачем предпролив группы?',['Прогреть чашку','Смыть остатки кофе и масла с сетки','Поднять давление'],1,'Делается до установки холдера.'],
['Холдер перед помолом должен быть…',['Холодный и мокрый','Горячий, корзина насухо','В воде'],1,'Вынули из группы, протёрли салфеткой.'],
['Темпер держим…',['Пальцами','Центральной частью ладони','Кулаком'],1,'Рука выпрямлена в локте, давим плечевым суставом.'],
['Где темперуем?',['На весу','На темперовочном мате','На краю стола'],1,'Стабильность нажатия = ровная таблетка.'],
['Сколько чистящего средства в слепой фильтр?',['0,5 г','2 г по весам','на глаз'],1,'Средство «Хеап» или «СР».'],
['Длительность пролива при чистке?',['3–5 секунд','30 секунд','1 минута'],1,'Потом пауза 1–2 минуты.'],
['Сколько циклов чистки?',['2–3','7–9','20'],1,'Перерыв между включениями 5–7 секунд.'],
['Как часто чистим кофемашину со средством?',['Раз в неделю','Ежедневно в конце дня','Раз в месяц'],1,'Плюс продувка форсунок до и после каждого взбивания.'],
['Температура воды при мытье инвентаря?',['не ниже 45 °C','20 °C','не ниже 90 °C'],0,'Средство 91N.'],
['Температура ополаскивания после мойки?',['не ниже 65 °C','30 °C','не выше 40 °C'],0,'Чтобы полностью смыть моющее.'],
['Какое средство для дезинфекции?',['91N','78 Бентус Про','Хеап'],1,'91N — моющее, 78 — дезинфектант.'],
['Как сушим инвентарь?',['Стопкой','Вертикально или на боку','В полотенце'],1,'Чтобы вода не застаивалась.'],
['Льдогенератор: первый лёд после чистки…',['Подаём гостям','Утилизируем','Перетапливаем'],1,'Экспозиция раствора обычно 10–15 минут.'],
['Миксер и соковыжималку…',['Погружаем целиком','Моем только съёмные части','Моем под струёй'],1,'Влага попадёт в мотор.'],
['Критерии качественного латте-арта?',['Размер рисунка','Контраст, симметрия, центр','Цвет пены'],1,'По краю — кольцо крема.'],
['Ошибка: слишком медленно льём молоко…',['Пена остаётся в питчере','Молоко тонет','Ничего не меняется'],0,'Высоко подняли питчер — молоко «тонет».'],
['Минимальный набор питчеров на кафе?',['1×350','2×100, 2×350, 2×600','3×600'],1,'Плюс 2 весов, темпер и мат.'],
['Наш бленд?',['100% робуста','80/20 Бразилия + Эфиопия, арабика','50/50 мытая'],1,'Натуральная обработка, средняя обжарка под молочко.'],
['Букет нашего эспрессо?',['цветы и цитрус','сухофрукты, косточковые, какао, фундук','дым и табак'],1,'Обжарщик Port-O-Manufaktura.'],
['Признак недоэкстракции?',['Таблеточная горечь','Травянистость и резкая кислотность','Сухость'],1,'Переэкстракция — горечь, сухость, плохое тело.'],
['Чайные п/ф (эрл грей, улун, сенча) хранятся…',['14 часов','48 часов','3 суток'],0,'+2…+6 °C, маркировка — дата и время приготовления.'],
['Взбитые сливки п/ф в кримере?',['24 часа','48 часов','5 суток'],1,'Маркировка — дата приготовления.'],
['Сахарный сироп и микс кислот п/ф?',['24 часа','14 суток','месяц'],1,'Комнатная температура, закрытая тара.'],
['Нарезанные цитрусы?',['12 часов','3 суток','7 суток'],0,'Гастроёмкость с крышкой, +2…+6 °C.'],
['Вскрытый пакетированный сок?',['12 часов','24 часа','3 суток'],1,'Хранить +2…+6 °C, дата и время вскрытия.'],
['Флэт уайт подаём в…',['чашке 180 мл','кружке 300 мл','хайболе 470'],0,'Американо M и капучино M — чашка 330.'],
['Милкшейк подаём в…',['графине 250 мл','роксе 350','флюте 200'],0,'Хайбол 470 — мохито, бамбл, лимонады.'],
['Глинтвейн классический подаём в…',['бокале айриш 260','чашке 180','френч-прессе'],0,'Кэдберри кофе — тоже айриш.'],
['Кто ежедневно контролирует соблюдение стандарта?',['Шеф-кондитер','Менеджер кафе / старший смены','Гость'],1,'При жалобе — расследование шеф бариста и чек-лист в Битрикс.'],
['1 порция (прц) эспрессо — это…',['15 г','30 г','45 г'],1,'0,5 прц = 15 г.'],
['Почему нельзя гонять одну группу постоянно?',['Стирается кнопка','Разная накипь → разная скорость','Ломается холдер'],1,'Нагрузка должна распределяться.'],
['Как часто актуализируется стандарт?',['Раз в квартал','1 раз в год','Раз в 3 года'],1,'Документ 101-109/Б.']];
var LP=J(LK,{done:{},best:0}),QZ=null,active=false;
function pct(){var n=0,i;for(i=0;i<MODS.length;i++)if(LP.done[MODS[i][0]])n++;return Math.round(n/MODS.length*100)}
function pubCfg(){return J(PK,{owner:'kkbarista',repo:'barista',path:'kk-data.json',branch:'main',token:''})}
function learnHTML(){var h='',i,dn=0;for(i=0;i<MODS.length;i++)if(LP.done[MODS[i][0]])dn++;
h='<div class="cd"><p class="k">обучение бариста</p><div style="display:flex;gap:12px;align-items:center"><div style="flex:none;text-align:center"><div style="font-family:var(--dp);font-size:30px;color:var(--go)">'+pct()+'%</div><div class="mo" style="font-size:9px;color:var(--di)">изучено</div></div><div style="flex:1"><b style="font-size:15px">От дерева до чашки</b><p class="mu" style="margin:5px 0 0;font-size:12.5px;line-height:1.5">'+dn+' из '+MODS.length+' модулей. Читай по порядку — так складывается картина.</p></div></div>';
h+='<div class="row" style="margin-top:12px"><button class="btn sm go" data-a="lquiz" data-v="0">Экзамен: '+QUIZ.length+' вопросов</button><button class="btn sm" data-a="lquiz" data-v="15">Быстрый тест 15</button></div>';
h+='<div class="nt ok" style="margin-top:10px">Лучший результат: '+LP.best+' из '+QUIZ.length+'</div></div>';
for(i=0;i<MODS.length;i++){var m=MODS[i];
h+='<div class="li'+(LP.done[m[0]]?'':'')+'" data-a="lmod" data-v="'+m[0]+'"><span class="em">'+m[1]+'</span><span style="flex:1;min-width:0"><b>'+esc(m[2])+(LP.done[m[0]]?' ✓':'')+'</b><span class="mt">'+esc(m[3])+'</span></span><span class="rt"><span>'+(i+1)+'/'+MODS.length+'</span></span></div>'}
if(adm()){var c=pubCfg();
h+='<div class="sec"><h2>Публикация</h2><span>только админ</span></div><div class="cd"><p class="mu" style="font-size:12px;margin:0 0 9px">Правишь сроки или ТТК → жмёшь «Опубликовать» → файл улетает в твой GitHub → у всех обновляется само.</p>';
h+='<div class="g2"><div class="fl"><label class="lb">владелец</label><input id="pOwn" value="'+esc(c.owner)+'"></div><div class="fl"><label class="lb">репозиторий</label><input id="pRep" value="'+esc(c.repo)+'"></div></div>';
h+='<div class="fl"><label class="lb">токен GitHub (хранится только тут)</label><input id="pTok" type="password" value="'+esc(c.token)+'" placeholder="github_pat_…"></div>';
h+='<div class="row"><button class="btn sm" data-a="lpubsave">Сохранить доступ</button><button class="btn sm go" data-a="lpub">Опубликовать</button><button class="btn sm" data-a="ldl">Скачать файл</button></div></div>'}
return h}
function renderLearn(){var b=document.getElementById('sc-learn');if(b)b.innerHTML=learnHTML()}
function fixTabs(){var tb=document.getElementById('tb');if(!tb||!active)return;var bs=tb.querySelectorAll('button'),i;for(i=0;i<bs.length;i++)bs[i].className=bs[i].getAttribute('data-a')==='learntab'?'on':''}
function showLearn(){active=true;var ss=document.querySelectorAll('.sc'),i;for(i=0;i<ss.length;i++)ss[i].className='sc';renderLearn();var me=document.getElementById('sc-learn');if(me)me.className='sc on';fixTabs();var vw=document.getElementById('vw');if(vw)vw.scrollTop=0}
function ensure(){var vw=document.getElementById('vw'),tb=document.getElementById('tb');if(!vw||!tb)return;
if(!document.getElementById('sc-learn')){var d=document.createElement('div');d.id='sc-learn';d.className='sc';vw.appendChild(d);renderLearn()}
if(!tb.querySelector('[data-a="learntab"]')){var b=document.createElement('button');b.setAttribute('data-a','learntab');b.innerHTML='<em>📚</em><span>Обучение</span>';tb.appendChild(b)}
fixTabs()}
function modOpen(id){var m=null,i;for(i=0;i<MODS.length;i++)if(MODS[i][0]===id)m=MODS[i];if(!m)return;
ov(m[1]+' '+m[2],'<div class="rd">'+m[4]+'</div>','<button class="btn" data-a="back">Закрыть</button><button class="btn'+(LP.done[id]?'':' go')+'" data-a="ldone" data-v="'+id+'">'+(LP.done[id]?'Изучено ✓':'Отметить изученным')+'</button>')}
function quizStart(n){var pool=QUIZ.slice();if(n&&n<QUIZ.length){pool.sort(function(){return Math.random()-0.5});pool=pool.slice(0,n)}QZ={p:pool,i:0,r:0,a:0};quizRender()}
function quizRender(){var t=QZ.p.length;
if(QZ.i>=t){if(QZ.r>LP.best){LP.best=QZ.r;W(LK,LP)}
var p=Math.round(QZ.r/t*100);
ov('Результат','<div class="cd" style="text-align:center"><p class="k">экзамен</p><div style="font-family:var(--dp);font-size:42px;color:var(--go)">'+QZ.r+' / '+t+'</div><p class="mu" style="font-size:13px;margin:8px 0 12px">'+(p>=90?'Отлично, стандарт знаешь.':p>=70?'Неплохо, повтори ошибки.':'Перечитай модули и стандарт.')+'</p><button class="btn go bl" data-a="lquiz" data-v="0">Пройти заново</button></div><div class="nt ok">Лучший результат: '+LP.best+' из '+QUIZ.length+'</div>','<button class="btn go" data-a="back">Закрыть</button>');renderLearn();return}
var q=QZ.p[QZ.i],h='<div class="cd"><p class="k">вопрос '+(QZ.i+1)+' из '+t+' · верных '+QZ.r+'</p><h3 style="font-family:var(--dp);font-size:17px;margin:0 0 12px">'+esc(q[0])+'</h3>',i;
for(i=0;i<q[1].length;i++)h+='<button class="qo" data-a="lqa" data-v="'+i+'">'+esc(q[1][i])+'</button>';
ov('Экзамен',h+'<div id="lqx"></div></div>','<button class="btn" data-a="back">Выйти</button>')}
function buildData(){var s=ST();return JSON.stringify({v:Date.now(),drinks:s.ttk||[],shelf:s.shelf||[],ph:s.ph||{}})}
function dlData(){try{var b=new Blob([buildData()],{type:'application/json;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='kk-data.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);document.body.removeChild(a)},1000);say('Файл kk-data.json сохранён — залей его в репозиторий')}catch(e){say('Браузер не дал скачать')}}
function publish(){var c=pubCfg();if(!c.owner||!c.repo||!c.token){say('Заполни владельца, репозиторий и токен');return}
var api='https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+(c.path||'kk-data.json');
var b64=btoa(unescape(encodeURIComponent(buildData())));say('Публикую…');
fetch(api,{headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'}}).then(function(r){return r.ok?r.json():null}).then(function(j){
var pl={message:'KK: обновление данных',content:b64,branch:c.branch||'main'};if(j&&j.sha)pl.sha=j.sha;
return fetch(api,{method:'PUT',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:JSON.stringify(pl)})}).then(function(r){
if(r&&r.ok)say('Опубликовано ✅ У всех обновится в течение 10–15 минут');else say('GitHub вернул ошибку '+(r?r.status:'')+' — проверь токен и права Contents: write')}).catch(function(){say('Сеть не пустила. Скачай файл и залей вручную')})}
function shelfEdit(id){var s=ST(),arr=s.shelf||[],it=null,i;for(i=0;i<arr.length;i++)if(arr[i].id===id)it=arr[i];if(!it)return;
var cats=['Заготовки и п/ф','Сырьё','Молочка','Фрукты и зелень','Алкоголь','Вина','НГ спешл','Коктейли б/а','Регламент','Кофе','Лёд','Молоко','Прочее'],h='',k;
h='<div class="fl"><label class="lb">Наименование</label><input id="eN2" value="'+esc(it.n)+'"></div><div class="fl"><label class="lb">Категория</label><select id="eCat2">';
for(k=0;k<cats.length;k++)h+='<option'+(it.cat===cats[k]?' selected':'')+'>'+cats[k]+'</option>';
if(cats.indexOf(it.cat)<0)h+='<option selected>'+esc(it.cat)+'</option>';
h+='</select></div><div class="fl"><label class="lb">Условия хранения</label><input id="eC2" value="'+esc(it.cond)+'"></div><div class="fl"><label class="lb">Срок закрытым</label><input id="eS2" value="'+esc(it.sealed)+'"></div><div class="fl"><label class="lb">Срок после вскрытия (текстом)</label><input id="eO2" value="'+esc(it.opened)+'"></div><div class="fl"><label class="lb">Маркировка</label><input id="eM2" value="'+esc(it.mark)+'"></div><div class="g2"><div class="fl"><label class="lb">дней для таймера</label><input id="eD2" type="number" value="'+(it.d||0)+'"></div><div class="fl"><label class="lb">часов для таймера</label><input id="eH2" type="number" value="'+(it.h||0)+'"></div></div><div class="nt">Дни и часы включают таймер «годен до». Месяц считай как 30 дней.</div>';
ov('Изменить срок',h,'<button class="btn" data-a="back">Отмена</button><button class="btn go" data-a="lsave" data-v="'+id+'">Сохранить</button>')}
function shelfSave(id){var s=ST(),arr=s.shelf||[],i,f=0;
for(i=0;i<arr.length;i++)if(arr[i].id===id){
arr[i].n=document.getElementById('eN2').value.trim()||arr[i].n;
arr[i].cat=document.getElementById('eCat2').value;
arr[i].cond=document.getElementById('eC2').value.trim()||'—';
arr[i].sealed=document.getElementById('eS2').value.trim()||'—';
arr[i].opened=document.getElementById('eO2').value.trim()||'—';
arr[i].mark=document.getElementById('eM2').value.trim()||'—';
arr[i].d=parseInt(document.getElementById('eD2').value,10)||0;
arr[i].h=parseInt(document.getElementById('eH2').value,10)||0;f=1}
if(!f){say('Запись не найдена');return}
s.shelf=arr;W(KEY,s);say('Сохранено. Не забудь «Опубликовать» во вкладке Обучение');setTimeout(function(){location.reload()},900)}
document.addEventListener('click',function(ev){
var el=ev.target;while(el&&el!==document&&!(el.getAttribute&&el.getAttribute('data-a')))el=el.parentNode;
if(!el||el===document)return;
var a=el.getAttribute('data-a'),v=el.getAttribute('data-v');
if(a==='tab'){active=false;return}
if(a==='learntab'){ev.stopPropagation();ev.preventDefault();showLearn();return}
if(a==='lmod'){ev.stopPropagation();ev.preventDefault();modOpen(v);return}
if(a==='ldone'){ev.stopPropagation();ev.preventDefault();LP.done[v]=!LP.done[v];W(LK,LP);renderLearn();modOpen(v);say(LP.done[v]?'Модуль изучен ✓':'Отметка снята');return}
if(a==='lquiz'){ev.stopPropagation();ev.preventDefault();quizStart(parseInt(v,10)||0);return}
if(a==='lqa'){ev.stopPropagation();ev.preventDefault();if(!QZ||QZ.a)return;QZ.a=1;
var q=QZ.p[QZ.i],p=parseInt(v,10),bs=document.querySelectorAll('.qo'),i;
for(i=0;i<bs.length;i++){if(i===q[2])bs[i].className='qo rt';else if(i===p)bs[i].className='qo wr'}
if(p===q[2])QZ.r++;
var x=document.getElementById('lqx');if(x)x.innerHTML='<div class="nt '+(p===q[2]?'ok':'bad')+'" style="margin-top:10px">'+esc(q[3])+'</div><button class="btn go bl" data-a="lqn">Дальше</button>';return}
if(a==='lqn'){ev.stopPropagation();ev.preventDefault();QZ.i++;QZ.a=0;quizRender();return}
if(a==='sview'&&adm()){setTimeout(function(){var f=document.getElementById('ovf');if(f&&!f.querySelector('[data-a="lsedit"]')){var b=document.createElement('button');b.className='btn';b.setAttribute('data-a','lsedit');b.setAttribute('data-v',v);b.innerHTML='Изменить';f.insertBefore(b,f.firstChild)}},0);return}
if(a==='lsedit'){ev.stopPropagation();ev.preventDefault();if(!adm()){say('Только администратор');return}shelfEdit(v);return}
if(a==='lsave'){ev.stopPropagation();ev.preventDefault();if(!adm()){say('Только администратор');return}shelfSave(v);return}
if(a==='lpubsave'){ev.stopPropagation();ev.preventDefault();var c=pubCfg();c.owner=document.getElementById('pOwn').value.trim();c.repo=document.getElementById('pRep').value.trim();c.token=document.getElementById('pTok').value.trim();W(PK,c);say('Доступ сохранён');return}
if(a==='lpub'){ev.stopPropagation();ev.preventDefault();if(!adm()){say('Только администратор');return}publish();return}
if(a==='ldl'){ev.stopPropagation();ev.preventDefault();dlData();return}
},true);
ensure();
try{new MutationObserver(function(){ensure()}).observe(document.getElementById('tb'),{childList:true})}catch(e){}
setTimeout(ensure,400);setTimeout(ensure,1500);
})();
