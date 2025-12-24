import { FaTrash } from 'react-icons/fa';

const AppointmentsList = ({ appointments, onDeleteAppointment }) => {
  if (appointments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No appointments found
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow">
      {appointments.map((appointment) => (
        <li key={appointment.id} className="px-6 py-4 hover:bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {appointment.petName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Owner: {appointment.ownerName}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {appointment.aptDate}
                  </p>
                  {appointment.aptNotes && (
                    <p className="text-sm text-gray-500 mt-2">
                      {appointment.aptNotes}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => onDeleteAppointment(appointment.id)}
              className="ml-4 text-red-600 hover:text-red-800 p-2"
              aria-label="Delete appointment"
            >
              <FaTrash />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default AppointmentsList;

