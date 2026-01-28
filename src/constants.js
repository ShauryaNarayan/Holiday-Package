// src/constants.js

export const DEPARTURE_FLIGHTS = [
  {
    id: 'dep-1',
    airline: 'Air India Express',
    flightNum: 'IX 2879 TC',
    depTime: '12:05',
    arrTime: '13:30',
    duration: '01h 25m',
    price: '13,300.00',
    tags: ['Publish'],
    isSelected: false
  },
  {
    id: 'dep-2',
    airline: 'Air India',
    flightNum: 'IX 2879 TC',
    depTime: '11:30',
    arrTime: '18:55',
    duration: '04h 30m',
    stopInfo: '1 Stop via BOM',
    price: '13,300.00',
    tags: ['Saver'],
    isSelected: true // This one will be highlighted blue
  },
  {
    id: 'dep-3',
    airline: 'Indigo',
    flightNum: '6E 426 SM',
    depTime: '20:50',
    arrTime: '06:20',
    duration: '09h 30m',
    stopInfo: '1 Stop via PNQ',
    price: '13,300.00',
    tags: ['Saver'],
    isSelected: false
  }
];

export const RETURN_FLIGHTS = [
  {
    id: 'ret-1',
    airline: 'Air India Express',
    flightNum: 'IX 2879 TC',
    depTime: '12:05',
    arrTime: '13:30',
    duration: '01h 25m',
    price: '13,300.00',
    tags: ['Publish'],
    isSelected: false
  },
  {
    id: 'ret-2',
    airline: 'Air India',
    flightNum: 'IX 2879 TC',
    depTime: '13:15',
    arrTime: '06:15',
    duration: '04h 30m',
    stopInfo: '1 Stop via BOM',
    price: '13,300.00',
    tags: ['Saver'],
    isSelected: true // Highlighted blue
  }
];