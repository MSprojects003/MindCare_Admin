import React, { useState } from 'react';
import { Search, MoreVertical, Edit, Trash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import AddTreatment from './AddTreatment';
import EditTreatment from './EditTreatment';

const Treatments = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [treatmentToDelete, setTreatmentToDelete] = useState(null);
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Dummy data for the table
  const treatments = [
    {
      id: 1,
      name: 'Massage Therapy',
      description: 'Relaxing full-body massage to relieve stress',
      hourlyRate: 50.0,
      image: 'https://example.com/massage.jpg',
    },
    {
      id: 2,
      name: 'Physical Therapy',
      description: 'Rehabilitation to improve mobility and strength',
      hourlyRate: 75.0,
      image: null,
    },
    {
      id: 3,
      name: 'Acupuncture',
      description: 'Traditional treatment using fine needles',
      hourlyRate: 60.0,
      image: null,
    },
  ];

  // Filter treatments based on search query
  const filteredTreatments = treatments.filter((treatment) =>
    treatment.name.toLowerCase().includes(searchQuery.toLowerCase())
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

  // Handle delete confirmation
  const handleDelete = (treatment) => {
    console.log(`Delete treatment with ID: ${treatment.id}`);
    setIsDeleteOpen(false);
    setTreatmentToDelete(null);
  };

  return (
    <div className="p-6 w-full">
      {/* Title and Action Row */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-800">Manage Treatments</h1>
        <div className="flex items-center gap-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-300"
            />
          </div>
          <AddTreatment />
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200 mb-6" />

      {/* Treatments Table */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Treatment Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Image</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Description</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Hourly Rate ($)</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTreatments.map((treatment) => (
              <tr key={treatment.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={treatment.name} />
                </td>
                <td className="px-4 py-3">
                  <Avatar>
                    <AvatarImage src={treatment.image} alt={treatment.name} />
                    <AvatarFallback className="bg-gray-200 text-gray-600">
                      {treatment.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={treatment.description} />
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <TruncatedCell value={treatment.hourlyRate.toFixed(2)} maxLength={10} />
                </td>
                <td className="px-4 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedTreatment(treatment);
                          setIsEditOpen(true);
                        }}
                        className="flex items-center gap-2"
                      >
                        <Edit className="h-4 w-4 text-blue-600" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => {
                          setTreatmentToDelete(treatment);
                          setIsDeleteOpen(true);
                        }}
                        className="flex items-center gap-2"
                      >
                        <Trash className="h-4 w-4 text-red-600" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Treatment Sheet */}
      {selectedTreatment && (
        <EditTreatment
          treatment={selectedTreatment}
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {treatmentToDelete && (
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent className="sm:max-w-md bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-gray-800">
                Confirm Deletion
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Are you sure you want to permanently delete this treatment? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex justify-end gap-2">
              <Button
                variant="outline"
                className="border-gray-300 text-gray-700"
                onClick={() => {
                  setIsDeleteOpen(false);
                  setTreatmentToDelete(null);
                }}
              >
                Cancel
              </Button>
              <Button
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => handleDelete(treatmentToDelete)}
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

export default Treatments;