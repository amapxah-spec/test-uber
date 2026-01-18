
import React from 'react';
import { RideOption, Trip } from './types';

export const MONGOLIAN_TRANSLATIONS = {
  welcome: "Сайн байна уу?",
  where_to: "Хаашаа явах вэ?",
  now: "Одоо",
  schedule: "Товлох",
  ride: "Унах",
  package: "Илгээмж",
  food: "Хоол",
  home: "Нүүр",
  activity: "Түүх",
  account: "Бүртгэл",
  confirm_pickup: "Авах цэгийг баталгаажуулах",
  confirm_destination: "Очих цэгийг баталгаажуулах",
  request_ride: "Захиалах",
  calculating: "Тооцоолж байна...",
  suggested_rides: "Санал болгож буй машинууд",
  recent_places: "Сүүлд очсон газрууд",
  trip_history: "Аяллын түүх",
  wallet: "Түрвэвч",
  settings: "Тохиргоо",
  assistant_title: "AI Туслах",
  assistant_placeholder: "Хаашаа явахаа асуух уу?",
};

export const RIDE_OPTIONS: RideOption[] = [
  {
    id: 'uber-x',
    name: 'UberX',
    pricePerKm: 1200,
    image: 'https://picsum.photos/id/1071/100/100',
    description: 'Боломжийн үнэтэй өдөр тутмын унаа'
  },
  {
    id: 'uber-comfort',
    name: 'Comfort',
    pricePerKm: 1800,
    image: 'https://picsum.photos/id/111/100/100',
    description: 'Шинэ загварын тав тухтай машинууд'
  },
  {
    id: 'uber-black',
    name: 'Black',
    pricePerKm: 2500,
    image: 'https://picsum.photos/id/183/100/100',
    description: 'Тансаг зэрэглэлийн үйлчилгээ'
  }
];

export const MOCK_TRIPS: Trip[] = [
  {
    id: '1',
    date: '2024-05-15',
    from: 'Төв талбай',
    to: 'Улсын их дэлгүүр',
    price: 3500,
    status: 'completed'
  },
  {
    id: '2',
    date: '2024-05-14',
    from: 'Шангри-Ла Молл',
    to: 'Зайсан толгой',
    price: 7800,
    status: 'completed'
  }
];

export const DEFAULT_LOCATION = { lat: 47.9188, lng: 106.9176 }; // Ulaanbaatar Center
