export default function AvailabilityCalendar() {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="text-xl font-bold mb-4">Availability</h3>
      <div className="grid grid-cols-7 gap-2 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="font-semibold">{day}</div>
        ))}
        {Array.from({ length: 35 }).map((_, i) => {
          const day = i - 4; // Start the month on a Friday
          const isSlot = [10, 12, 18, 22, 25].includes(day);
          return (
            <div
              key={i}
              className={`p-2 border rounded ${day > 0 && day < 32 ? '' : 'text-gray-400'} ${isSlot ? 'bg-blue-200 cursor-pointer' : ''}`}
            >
              {day > 0 && day < 32 ? day : ''}
            </div>
          );
        })}
      </div>
      <div className="mt-4">
        <h4 className="font-semibold">Available Slots for Selected Date</h4>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <div className="p-2 border rounded text-center bg-blue-500 text-white cursor-pointer">10:00 AM</div>
          <div className="p-2 border rounded text-center bg-gray-300 cursor-not-allowed">11:00 AM</div>
          <div className="p-2 border rounded text-center bg-blue-500 text-white cursor-pointer">02:00 PM</div>
        </div>
      </div>
    </div>
  );
}
