import { useState, useMemo } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import Search from './components/Search';
import AddAppointment from './components/AddAppointments';
import AppointmentsList from './components/AppointmentsList';
import AppointmentsData from './Data.json';

function App() {
  const [appointments, setAppointments] = useState(AppointmentsData);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('petName');
  const [orderBy, setOrderBy] = useState('asc');

  const addAppointment = (newAppointment) => {
    const appointment = {
      id: Date.now().toString(),
      ...newAppointment,
      aptDate: `${newAppointment.aptDate} ${newAppointment.aptTime || ''}`.trim()
    };
    setAppointments([...appointments, appointment]);
  };

  const deleteAppointment = (id) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  const filteredAndSortedAppointments = useMemo(() => {
    let filtered = appointments;

    // Filter by query
    if (query) {
      filtered = appointments.filter(apt => 
        apt.petName.toLowerCase().includes(query.toLowerCase()) ||
        apt.ownerName.toLowerCase().includes(query.toLowerCase()) ||
        apt.aptNotes?.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'aptDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else {
        aValue = String(aValue).toLowerCase();
        bValue = String(bValue).toLowerCase();
      }

      if (orderBy === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });

    return sorted;
  }, [appointments, query, sortBy, orderBy]);

  return (
    <div className='App min-h-screen bg-gray-100 p-8'>
      <div className="max-w-4xl mx-auto">
        <h1 className='text-3xl font-bold text-gray-800 flex items-center gap-2 mb-6'>
          <FaCalendarAlt className='text-blue-500' /> Your Appointments
        </h1>
        
        <div className="mb-6">
          <AddAppointment onAddAppointment={addAppointment} />
        </div>

        <div className="mb-6">
          <Search 
            query={query}
            onQueryChange={setQuery}
            sortBy={sortBy}
            orderBy={orderBy}
            onSortByChange={setSortBy}
            onOrderByChange={setOrderBy}
          />
        </div>

        <AppointmentsList 
          appointments={filteredAndSortedAppointments}
          onDeleteAppointment={deleteAppointment}
        />
      </div>
    </div>
  );
}

export default App
