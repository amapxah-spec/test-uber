
import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Clock, Star, Info } from 'lucide-react';
import { MONGOLIAN_TRANSLATIONS, RIDE_OPTIONS } from '../constants';
import LeafletMap from './LeafletMap';

interface BookingFlowProps {
  onBack: () => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ onBack }) => {
  const [step, setStep] = useState<'selecting' | 'confirming'>('selecting');
  const [pickup, setPickup] = useState('Одоогийн байршил');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState(RIDE_OPTIONS[0].id);

  const calculatePrice = (pricePerKm: number) => {
    // Simulated distance calculation
    const distance = 5.2; // 5.2 km fixed for mock
    return Math.round(distance * pricePerKm);
  };

  return (
    <div className="bg-white min-h-screen flex flex-col animate-in slide-in-from-right duration-300">
      <div className="p-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">{MONGOLIAN_TRANSLATIONS.where_to}</h2>
      </div>

      <div className="p-4 space-y-3">
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-400"></div>
          <input 
            type="text" 
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Авах цэг"
            className="w-full bg-gray-100 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-black transition-all"
          />
        </div>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-black"></div>
          <input 
            type="text" 
            autoFocus
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Очих газар"
            className="w-full bg-gray-100 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-black transition-all"
          />
        </div>
      </div>

      {destination.length > 2 ? (
        <div className="flex-1 flex flex-col">
          <div className="px-4 mb-4">
            <LeafletMap height="180px" />
          </div>
          
          <div className="flex-1 px-4 space-y-3 overflow-y-auto pb-4">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{MONGOLIAN_TRANSLATIONS.suggested_rides}</p>
            {RIDE_OPTIONS.map((ride) => (
              <button 
                key={ride.id}
                onClick={() => setSelectedRide(ride.id)}
                className={`w-full flex items-center p-3 rounded-xl border-2 transition-all ${selectedRide === ride.id ? 'border-black bg-gray-50' : 'border-transparent bg-white hover:bg-gray-50'}`}
              >
                <img src={ride.image} alt={ride.name} className="w-16 h-12 object-cover rounded-md" />
                <div className="ml-4 flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{ride.name}</span>
                    <span className="flex items-center text-xs bg-gray-200 px-1 rounded"><Clock size={12} className="mr-1"/> 4 мин</span>
                  </div>
                  <p className="text-xs text-gray-500">{ride.description}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">₮{calculatePrice(ride.pricePerKm).toLocaleString()}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-5 bg-blue-600 rounded text-[10px] text-white flex items-center justify-center font-bold">VISA</div>
                <span className="text-sm font-medium">•••• 4242</span>
              </div>
              <Info size={18} className="text-gray-400" />
            </div>
            <button className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-900 active:scale-[0.98] transition-all">
              {MONGOLIAN_TRANSLATIONS.request_ride} {RIDE_OPTIONS.find(r => r.id === selectedRide)?.name}
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
            <div className="bg-gray-200 p-2 rounded-full">
              <Star size={20} />
            </div>
            <div>
              <p className="font-bold">Гэр</p>
              <p className="text-sm text-gray-500">Зайсан, Хан-Уул дүүрэг</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
            <div className="bg-gray-200 p-2 rounded-full">
              <Star size={20} />
            </div>
            <div>
              <p className="font-bold">Ажил</p>
              <p className="text-sm text-gray-500">Сүхбаатарын талбай 1</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingFlow;
