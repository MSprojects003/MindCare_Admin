import React, { useState } from 'react';
import { Search, MoreVertical, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { format } from 'date-fns';
import ProcessAppointment from './ProcessAppointment';

const Appointments = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Dummy data for the table
  const appointments = [
    {
      id: 1,
      appointmentNo: 'APP001',
      patientName: 'Alice Brown',
      treatment: 'Massage Therapy',
      doctor: 'Dr. John Doe',
      date: new Date('2025-08-01'),
      time: '10:00 AM',
      price: 50.0,
      status: 'Pending',
    },
    {
      id: 2,
      appointmentNo: 'APP002',
      patientName: 'Bob Wilson',
      treatment: 'Physical Therapy',
      doctor: 'Dr. Jane Smith',
      date: new Date('2025-07-30'),
      time: '2:30 PM',
      price: 75.0,
      status: 'Completed',
    },
    {
      id: 3,
      appointmentNo: 'APP003',
      patientName: 'Clara Davis',
      treatment: 'Acupuncture',
      doctor: 'Dr. Mike Johnson',
      date: new Date('2025-08-02'),
      time: '11:15 AM',
      price: 60.0,
      status: 'Pending',
    },
  ];

  // Filter appointments based on search query and status
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.appointmentNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'All' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Function to truncate text and wrap with Tooltip if needed
  const TruncatedCell = ({ value, maxLength = 20 }) => {
    const isTruncated = value.length > maxLength;
    const displayText = isTruncated ? `${value.slice(0, maxLength)}...` : value;

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="block truncate max-w-[150px]">{displayText}</span>
          </TooltipTrigger>
          {isTruncated && (
            <TooltipContent>
              <p>{value}</p>
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    );
  };

  // Handle view details action
  const handleViewDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setIsViewOpen(true);
  };

  return (
    <div className="p-6 w-full">
      {/* Title and Filter Row */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-800">All Appointments</h1>
        <div className="flex items-center gap-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by doctor or appointment no..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-300"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 border-gray-300">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200 mb-6" />

      {/* Appointments Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Appointment No</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Patient Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Treatment</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Doctor</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Time</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Price ($)</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map((appointment) => (
              <tr key={appointment.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.appointmentNo} maxLength={10} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.patientName} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.treatment} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.doctor} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={format(appointment.date, 'MMM dd, yyyy')} maxLength={12} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.time} maxLength={10} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={appointment.price.toFixed(2)} maxLength={10} />
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={cn(
                      'px-2 py-1 rounded-full text-xs font-medium',
                      appointment.status === 'Pending'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    )}
                  >
                    {appointment.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white">
                      <DropdownMenuItem
                        onClick={() => handleViewDetails(appointment)}
                        className="flex items-center gap-2"
                      >
                        <Eye className="h-4 w-4 text-blue-500" />
                        View Appointment Details
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Process Appointment Sheet */}
      {selectedAppointment && (
        <ProcessAppointment
          appointment={selectedAppointment}
          open={isViewOpen}
          onOpenChange={setIsViewOpen}
        />
      )}
    </div>
  );
};

export default Appointments;