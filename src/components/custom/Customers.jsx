import React, { useState } from 'react';
import { Search, UserX, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { format } from 'date-fns';

const Customers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isToggleStatusOpen, setIsToggleStatusOpen] = useState(false);
  const [customerToToggle, setCustomerToToggle] = useState(null);

  // Dummy data for the table
  const customers = [
    {
      id: 1,
      name: 'Alice Brown',
      phone: '555-0201',
      email: 'alice.brown@example.com',
      address: '101 Maple St, City',
      joinedDate: new Date('2023-01-15'),
      status: 1, // Active
    },
    {
      id: 2,
      name: 'Bob Wilson',
      phone: '555-0202',
      email: 'bob.wilson@example.com',
      address: '202 Birch Ave, Town',
      joinedDate: new Date('2022-06-10'),
      status: 0, // Inactive
    },
    {
      id: 3,
      name: 'Clara Davis',
      phone: '555-0203',
      email: 'clara.davis@example.com',
      address: '303 Cedar Rd, Village',
      joinedDate: new Date('2024-03-22'),
      status: 1, // Active
    },
  ];

  // Filter customers based on search query
  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  // Handle status toggle (Activate/Deactivate)
  const handleToggleStatus = (customer) => {
    const action = customer.status === 1 ? 'Deactivate' : 'Activate';
    console.log(`${action} customer with ID: ${customer.id}`);
    setIsToggleStatusOpen(false);
    setCustomerToToggle(null);
  };

  return (
    <div className="p-6 w-full">
      {/* Title and Search Row */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-800">Available Customers</h1>
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-gray-300"
          />
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200 mb-6" />

      {/* Customers Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Customer Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Phone Number</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Address</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Joined Date</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={customer.name} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={customer.phone} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={customer.email} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={customer.address} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={format(customer.joinedDate, 'MMM dd, yyyy')} maxLength={12} />
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={cn(
                      'px-2 py-1 rounded-full text-xs font-medium',
                      customer.status === 1
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    )}
                  >
                    {customer.status === 1 ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      customer.status === 1
                        ? 'text-red-500 hover:text-red-600'
                        : 'text-green-500 hover:text-green-600'
                    )}
                    onClick={() => {
                      setCustomerToToggle(customer);
                      setIsToggleStatusOpen(true);
                    }}
                  >
                    {customer.status === 1 ? (
                      <UserX className="h-4 w-4 mr-1" />
                    ) : (
                      <UserCheck className="h-4 w-4 mr-1" />
                    )}
                    {customer.status === 1 ? 'Deactivate' : 'Activate'}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Toggle Status Confirmation Dialog */}
      {customerToToggle && (
        <Dialog open={isToggleStatusOpen} onOpenChange={setIsToggleStatusOpen}>
          <DialogContent className="sm:max-w-md bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-800">
                Confirm {customerToToggle.status === 1 ? 'Deactivation' : 'Activation'}
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Are you sure you want to {customerToToggle.status === 1 ? 'deactivate' : 'activate'} this customer?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex justify-end gap-2">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-700"
                onClick={() => {
                  setIsToggleStatusOpen(false);
                  setCustomerToToggle(null);
                }}
              >
                Cancel
              </Button>
              <Button
                className={cn(
                  'text-white',
                  customerToToggle.status === 1
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-green-600 hover:bg-green-700'
                )}
                onClick={() => handleToggleStatus(customerToToggle)}
              >
                Yes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Customers;