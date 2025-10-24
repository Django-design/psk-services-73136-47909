import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format } from 'date-fns';

interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  date: string;
  time_slot: string;
  inquiry_type: string;
  message?: string;
  status: string;
  created_at: string;
}

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('get-appointments');
      
      if (error) {
        console.error('Error fetching appointments:', error);
        toast({
          title: "Error",
          description: "Failed to fetch appointments",
          variant: "destructive"
        });
        return;
      }

      if (data && data.appointments) {
        setAppointments(data.appointments);
        toast({
          title: "Success",
          description: `Loaded ${data.count} appointments`,
        });
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Loading appointments...</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Appointments Dashboard</h1>
          <Button 
            onClick={fetchAppointments}
            className="bg-psyco-green-DEFAULT hover:bg-psyco-green-dark"
          >
            Refresh
          </Button>
        </div>
        
        <div className="glassmorphism p-6">
          <Table>
            <TableCaption>
              {appointments.length > 0 
                ? `Total appointments: ${appointments.length}`
                : 'No appointments found'}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Inquiry Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    {format(new Date(appointment.date), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell>{appointment.time_slot}</TableCell>
                  <TableCell>{appointment.name}</TableCell>
                  <TableCell>{appointment.email}</TableCell>
                  <TableCell>{appointment.phone}</TableCell>
                  <TableCell>{appointment.company || '-'}</TableCell>
                  <TableCell>{appointment.inquiry_type}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs ${
                      appointment.status === 'pending' 
                        ? 'bg-yellow-500/20 text-yellow-400' 
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {appointment.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-gray-400">
                    {format(new Date(appointment.created_at), 'MMM dd, HH:mm')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {appointments.length > 0 && (
            <div className="mt-6 p-4 bg-psyco-black-card rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Meeting Link</h3>
              <a 
                href="https://calendar.app.google/TDh7HKfhHfkBV8tJ6" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-psyco-green-DEFAULT hover:underline"
              >
                https://calendar.app.google/TDh7HKfhHfkBV8tJ6
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAppointments;
