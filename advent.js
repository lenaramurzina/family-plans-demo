const exampleDay = new Date();
function demoDate(offset) {
  const day = new Date(exampleDay);
  day.setDate(day.getDate() + offset);
  return [
    day.getFullYear(),
    String(day.getMonth() + 1).padStart(2, '0'),
    String(day.getDate()).padStart(2, '0'),
  ].join('-');
}
const adventStart = demoDate(0);
const adventSchedule = [
  [adventStart, '17:00', 'Адвент: открытка с сюрпризом',
    'Сложите лист пополам. Нарисуйте на открытке что-нибудь смешное и подарите её друг другу.'],
  [demoDate(1), '16:00', 'Адвент: семейное печенье',
    'Выберите любимую форму для печенья. Каждый украшает одну штуку и даёт ей имя.'],
];
