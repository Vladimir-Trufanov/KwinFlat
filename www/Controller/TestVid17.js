// JS/HTML5, EDGE/CHROME/YANDEX                            *** TestVid17.js ***

// ****************************************************************************
// * KwinFlat                       Иммитировать работу с передачей показаний *
// *                           датчиков и контроллеров из подвала жилого дома *
// *                                          умного хозяйства из окна jquiry *
// ****************************************************************************

// v1.0.0, 02.01.2027                                 Автор:      Труфанов В.Е.
// Copyright © 2027 tve                               Дата создания: 02.01.2027

// Готовим переменные обслуживания
var intervalVid17;   // id функции передачи показаний датчиков и контроллеров из подвала жилого дома
var CtrlVid17=false; // запрет/разрешение генерации показаний
var jsonVid17=' ';   // сгенерированное сообщение
var nCycle17=-1;     // счетчик циклов передачи
/*
  {"dht11":{"humi":50,"tempC":221}}     // влажность и температура в блоке датчиков
  {"dht22":{"humi":41,"tempC":244}}     // влажность и температура у контроллера Piranha Pro Mini
  {"water":{"level":318}}               // уровень воды в блоке датчиков
  --- {"vcc":{"power":516}}             // напряжение питания на контроллере нижнего уровня
  {"vcc":{"power":310}}                 // напряжение питания на промежуточном контроллере
  {"tsoc":{"tempC":472}}                // температура чипа контроллера NodeMCU-32S
*/
var humi11=31; var tempC11=15; var humi22=7;   var tempC22=21; 
var water=299; var vccNiz=489; var vccMid=299; var tsoc=399;  

// ****************************************************************************
// *                              TestVid17                                   *
// ****************************************************************************
function TestVid17()
{ 
  console.log("TestVid17"); 
  // Отключаем интервальную функцию передачи показаний из подвала 
  clearInterval(intervalVid17);
  // Меняем цвет и наклон текста отправляемых сообщений
  const div17 = document.getElementById('jsonVid17');
  div17.style.color = 'blue';
  div17.style.fontFamily = 'Lucida Console, Monaco, monospace';
  div17.style.fontWeight = 'bold';
  //div17.style.fontStyle = 'italic';
  //div17.style.setProperty('padding-top', '10px', 'important');
  div17.style.paddingTop = '10px';

  // Разрешаем передачу 
  CtrlVid17=true; 
  // Запускаем передачу
  intervalVid17=setInterval(function() 
  {
    // Если разрешено, отрабатываем генерацию показания
    if (CtrlVid17) 
    {
      let num;
      nCycle17++;
      // Поочередно формируем сообщения
      let remainder = nCycle17 % 5;
      if (remainder==0)
      {
        // {"dht11":{"humi":50,"tempC":221}} - влажность и температура в блоке датчиков
        num=3;
        humi11=IntEvent17(humi11,0,99);
        tempC11=IntEvent17(tempC11,0,580);
        jsonVid17='{"dht11":{"humi":'+humi11+',"tempC":'+tempC11+'}}';
      }
      else if (remainder==1)
      {
        // {"dht22":{"humi":41,"tempC":244}} - влажность и температура у контроллера Piranha Pro Mini
        num=6;
        humi22=IntEvent17(humi22,0,99);
        tempC22=IntEvent17(tempC22,0,580);
        jsonVid17='{"dht22":{"humi":'+humi22+',"tempC":'+tempC22+'}}';
      }
      else if (remainder==2)
      {
        // {"water":{"level":318}} - уровень воды в блоке датчиков
        num=7;
        water=IntEvent17(water,300,600);
        jsonVid17='{"water":{"level":'+water+'}}';
      }
      else if (remainder==3)
      {
        // {"vcc":{"power":310}} - напряжение питания на промежуточном контроллере
        num=8;
        vccMid=IntEvent17(vccMid,300,310);
        jsonVid17='{"vcc":{"power":'+vccMid+'}}';
      }
      else if (remainder==4)
      {
        // {"tsoc":{"tempC":472}} - температура чипа контроллера NodeMCU-32S
        num=9;
        tsoc=IntEvent17(tsoc,400,800);
        jsonVid17='{"tsoc":{"tempC":'+tsoc+'}}';
      }
      else
      {
        num=0;
        jsonVid17='...';
      }
      div17.textContent = jsonVid17;
      //console.log(jsonVid17);
      let sqr; // запрос передачи показаний
      sqr=urlHome+'/State/?cycle='+nCycle17+'&num='+num+'&ctrl=204&sjson='+jsonVid17;
      console.log(sqr);
      SendRequestState(sqr);
    }
  }
  ,7000)
}
// ****************************************************************************
// *     Сгенерировать следующее значение параметра датчика/контроллера       *
// ****************************************************************************
function IntEvent17(oldval,xmin,xmax) 
{
  let newval=oldval+1;
  if (newval>xmax) newval=xmin;
  if (newval<xmin) newval=xmin;
  return newval;
}

// *********************************************************** TestVid17.js ***
