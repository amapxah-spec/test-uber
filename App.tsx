
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  Car, 
  Package, 
  Utensils, 
  Bell, 
  ChevronRight,
  Wallet,
  Settings,
  HelpCircle,
  Sparkles,
  Star
} from 'lucide-react';
import Layout from './components/Layout';
import BookingFlow from './components/BookingFlow';
import Assistant from './components/Assistant';
import LeafletMap from './components/LeafletMap';
import { AppScreen } from './types';
import { MONGOLIAN_TRANSLATIONS, MOCK_TRIPS, DEFAULT_LOCATION } from './constants';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.HOME);
  const [userLocation, setUserLocation] = useState<[number, number]>([DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lng]);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.warn("Location access denied", err)
      );
    }
  }, []);

  const renderHomeScreen = () => (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">M-Uber</h1>
        <button className="p-2 bg-gray-100 rounded-full">
          <Bell size={20} />
        </button>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-3 gap-3">
        <button 
          onClick={() => setScreen(AppScreen.BOOKING)}
          className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-gray-200 transition-colors"
        >
          <div className="w-12 h-12 flex items-center justify-center">
            <Car size={32} />
          </div>
          <span className="font-bold text-sm">{MONGOLIAN_TRANSLATIONS.ride}</span>
        </button>
        <button className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-gray-200 transition-colors">
          <div className="w-12 h-12 flex items-center justify-center">
            <Package size={32} />
          </div>
          <span className="font-bold text-sm">{MONGOLIAN_TRANSLATIONS.package}</span>
        </button>
        <button className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-gray-200 transition-colors">
          <div className="w-12 h-12 flex items-center justify-center">
            <Utensils size={32} />
          </div>
          <span className="font-bold text-sm">{MONGOLIAN_TRANSLATIONS.food}</span>
        </button>
      </div>

      {/* AI Assistant Promo */}
      <button 
        onClick={() => setIsAssistantOpen(true)}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 p-4 rounded-2xl text-white flex items-center justify-between shadow-lg shadow-indigo-200 hover:scale-[1.01] active:scale-[0.99] transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <Sparkles size={24} className="text-yellow-300" />
          </div>
          <div className="text-left">
            <p className="font-bold text-lg">AI Туслахаас асуу</p>
            <p className="text-xs text-white/80">Очих газрын санаа аваарай</p>
          </div>
        </div>
        <ChevronRight size={20} />
      </button>

      {/* Search Bar */}
      <div 
        onClick={() => setScreen(AppScreen.BOOKING)}
        className="bg-gray-100 p-4 rounded-2xl flex items-center gap-3 cursor-pointer hover:bg-gray-200 transition-all border border-transparent active:border-black"
      >
        <Search size={24} className="text-black" />
        <span className="text-xl font-bold flex-1">{MONGOLIAN_TRANSLATIONS.where_to}</span>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm">
          <Clock size={16} />
          <span className="text-sm font-bold">{MONGOLIAN_TRANSLATIONS.now}</span>
        </div>
      </div>

      {/* Map Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xl">Ойр орчим</h3>
          <button className="text-sm font-bold text-gray-500">Бүгдийг харах</button>
        </div>
        <LeafletMap center={userLocation} />
      </div>

      {/* Recent Places */}
      <div className="space-y-2">
        <h3 className="font-bold text-xl">{MONGOLIAN_TRANSLATIONS.recent_places}</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="bg-gray-100 p-3 rounded-full">
              <MapPin size={20} />
            </div>
            <div className="flex-1 border-b border-gray-100 pb-2">
              <p className="font-bold">Төв талбай</p>
              <p className="text-sm text-gray-500">Сүхбаатар дүүрэг</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-gray-100 p-3 rounded-full">
              <MapPin size={20} />
            </div>
            <div className="flex-1 border-b border-gray-100 pb-2">
              <p className="font-bold">И-Март Чингис салбар</p>
              <p className="text-sm text-gray-500">Хан-Уул дүүрэг</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActivityScreen = () => (
    <div className="p-4 space-y-6">
      <h1 className="text-3xl font-bold">{MONGOLIAN_TRANSLATIONS.trip_history}</h1>
      <div className="space-y-4">
        {MOCK_TRIPS.map((trip) => (
          <div key={trip.id} className="flex gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-gray-100">
            <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
              <Car size={32} className="text-gray-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-1">
                <p className="font-bold text-lg truncate pr-2">{trip.to}</p>
                <span className="font-bold text-lg text-green-600">₮{trip.price.toLocaleString()}</span>
              </div>
              <p className="text-sm text-gray-500 mb-1">{trip.date} • {trip.status === 'completed' ? 'Дууссан' : 'Цуцлагдсан'}</p>
              <p className="text-xs text-gray-400 italic truncate">Эхлэл: {trip.from}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAccountScreen = () => (
    <div className="p-4 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Н.Бат-Эрдэнэ</h1>
          <div className="flex items-center gap-1 mt-1">
            <div className="flex items-center bg-gray-100 px-2 py-0.5 rounded-full">
              <span className="text-sm font-bold">5.0</span>
              <Star size={12} className="fill-black ml-1" />
            </div>
          </div>
        </div>
        <div className="w-20 h-20 bg-gray-100 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img src="https://picsum.photos/id/64/200/200" alt="Avatar" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2">
          <HelpCircle size={24} />
          <span className="text-sm font-bold">Тусламж</span>
        </button>
        <button className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2">
          <Wallet size={24} />
          <span className="text-sm font-bold">Төлбөр</span>
        </button>
        <button className="bg-gray-100 p-4 rounded-xl flex flex-col items-center gap-2">
          <Clock size={24} />
          <span className="text-sm font-bold">Товлолт</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
          <div className="flex items-center gap-4">
            <Bell size={24} />
            <span className="font-medium text-lg">Мэдэгдэл</span>
          </div>
          <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors" />
        </div>
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
          <div className="flex items-center gap-4">
            <Settings size={24} />
            <span className="font-medium text-lg">Тохиргоо</span>
          </div>
          <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors" />
        </div>
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
          <div className="flex items-center gap-4 text-red-500">
            <ChevronRight className="rotate-180" size={24} />
            <span className="font-medium text-lg">Гарах</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout currentScreen={screen} onScreenChange={setScreen}>
      {screen === AppScreen.HOME && renderHomeScreen()}
      {screen === AppScreen.ACTIVITY && renderActivityScreen()}
      {screen === AppScreen.ACCOUNT && renderAccountScreen()}
      {screen === AppScreen.BOOKING && <BookingFlow onBack={() => setScreen(AppScreen.HOME)} />}
      
      <Assistant isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
    </Layout>
  );
};

export default App;
