import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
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
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('get-appointments');
      if (error) {
        toast({ title: 'Error', description: 'Failed to fetch appointments. Admin access required.', variant: 'destructive' });
        return;
      }
      if (data?.appointments) setAppointments(data.appointments);
    } catch {
      toast({ title: 'Error', description: 'An unexpected error occurred', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate('/auth');
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/auth');
        return;
      }
      setAuthChecked(true);
      fetchAppointments();
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  if (!authChecked || isLoading) {
    return (
      <div className="min-h-screen py-20 px-4 text-center">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Appointments Dashboard</h1>
          <div className="flex gap-2">
            <Button onClick={fetchAppointments}>Refresh</Button>
            <Button variant="outline" onClick={handleLogout}>Log out</Button>
          </div>
        </div>

        <div className="glassmorphism p-6">
          <Table>
            <TableCaption>
              {appointments.length > 0 ? `Total appointments: ${appointments.length}` : 'No appointments found'}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead><TableHead>Time</TableHead><TableHead>Name</TableHead>
                <TableHead>Email</TableHead><TableHead>Phone</TableHead><TableHead>Company</TableHead>
                <TableHead>Inquiry Type</TableHead><TableHead>Status</TableHead><TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((a) => (
                <TableRow key={a.id}>
                  <TableCell>{format(new Date(a.date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>{a.time_slot}</TableCell>
                  <TableCell>{a.name}</TableCell>
                  <TableCell>{a.email}</TableCell>
                  <TableCell>{a.phone}</TableCell>
                  <TableCell>{a.company || '-'}</TableCell>
                  <TableCell>{a.inquiry_type}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs ${
                      a.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'
                    }`}>{a.status}</span>
                  </TableCell>
                  <TableCell className="text-sm text-gray-400">
                    {format(new Date(a.created_at), 'MMM dd, HH:mm')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AdminAppointments;
