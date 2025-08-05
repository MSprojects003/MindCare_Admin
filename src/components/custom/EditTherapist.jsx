
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CalendarIcon, Upload, AlertTriangle } from 'lucide-react';
import { format, parse, isValid } from 'date-fns';
import { cn } from '@/lib/utils';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import axios from 'axios';

// Deep comparison to detect changes
const hasChanges = (current, initial) => {
  const keys = Object.keys(current);
  for (const key of keys) {
    if (key === 'dateOfBirth') {
      if (current[key] && initial[key]) {
        if (format(current[key], 'yyyy-MM-dd') !== format(initial[key], 'yyyy-MM-dd')) {
          return true;
        }
      } else if (current[key] !== initial[key]) {
        return true;
      }
    } else if (key === 'image') {
      if (current[key] !== initial[key]) {
        return true;
      }
    } else if (current[key] !== initial[key]) {
      return true;
    }
  }
  return false;
};

const EditTherapist = ({ therapist, open, onOpenChange }) => {
  const queryClient = useQueryClient();
  // Initialize React Hook Form
  const form = useForm({
    defaultValues: {
      fullName: '',
      dateOfBirth: null,
      phone: '',
      email: '',
      address: '',
      role: '',
      gender: 'Male',
      nic_number: '',
      work_start_year: '',
      image: null,
    },
  });

  // State for image preview, initial values, and changed fields
  const [imagePreview, setImagePreview] = useState(therapist?.image || null);
  const [initialValues, setInitialValues] = useState({});
  const [changedFields, setChangedFields] = useState({});

  // Pre-fill form with therapist data
  useEffect(() => {
    if (therapist && open) {
      const parsedDate = therapist.date_of_birth
        ? parse(therapist.date_of_birth, 'yyyy-MM-dd', new Date())
        : null;
      const defaultValues = {
        fullName: therapist.name || '',
        dateOfBirth: isValid(parsedDate) ? parsedDate : null,
        phone: therapist.phone || '',
        email: therapist.email || '',
        address: therapist.address || '',
        role: therapist.role || '',
        gender: therapist.gender || 'Male',
        nic_number: therapist.nic_number || '',
        work_start_year: therapist.work_start_year ? therapist.work_start_year.toString() : '',
        image: null,
      };
      form.reset(defaultValues);
      setInitialValues(defaultValues);
      setImagePreview(therapist.image || null);
      setChangedFields({});
    }
  }, [therapist, open, form]);

  // Define mutation for updating therapist
  const mutation = useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      if (data.fullName) formData.append('full_name', data.fullName);
      if (data.dateOfBirth && isValid(data.dateOfBirth)) {
        formData.append('date_of_birth', format(data.dateOfBirth, 'yyyy-MM-dd'));
      }
      if (data.phone) formData.append('phone', data.phone);
      if (data.email) formData.append('email', data.email);
      if (data.address) formData.append('address', data.address);
      if (data.role) formData.append('role', data.role);
      if (data.gender) formData.append('gender', data.gender);
      if (data.nic_number) formData.append('nic_number', data.nic_number);
      if (data.work_start_year) formData.append('work_start_year', data.work_start_year);
      if (data.image) formData.append('image', data.image);

      const response = await axios.put(`http://localhost:5000/api/therapists/${therapist.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        validateStatus: (status) => status >= 200 && status < 300,
      });
      return response.data;
    },
    onSuccess: (data) => {
      console.log('Update success:', data);
      toast.success(data.message || 'Therapist updated successfully', {
        style: { background: '#d1fae5', color: '#065f46', fontWeight: 'bold' },
        icon: '✅',
        duration: 3000,
      });
      queryClient.invalidateQueries(['therapists']);
      setInitialValues(form.getValues());
      setChangedFields({});
    },
    onError: (error) => {
      console.error('Update error:', {
        message: error.message,
        response: error.response ? { status: error.response.status, data: error.response.data } : null,
      });
      // Suppress toast for errors
    },
  });

  // Handle field changes (onBlur)
  const handleFieldChange = (fieldName, value) => {
    setChangedFields((prev) => ({ ...prev, [fieldName]: value }));
  };

  // Handle form click to trigger update
  const handleFormClick = () => {
    if (therapist && open && hasChanges(form.getValues(), initialValues)) {
      const formattedData = {
        ...form.getValues(),
        dateOfBirth: form.getValues().dateOfBirth && isValid(form.getValues().dateOfBirth)
          ? form.getValues().dateOfBirth
          : null,
        image: form.getValues().image || null,
      };
      mutation.mutate(formattedData);
    }
  };

  // Handle image file selection
  const handleImageChange = (event, field) => {
    const file = event.target.files[0];
    if (file) {
      field.onChange(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      handleFieldChange('image', file);
    } else {
      field.onChange(null);
      setImagePreview(therapist?.image || null);
      handleFieldChange('image', null);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full bg-white px-10 pb-4 sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold text-gray-800">Edit Therapist</SheetTitle>
        </SheetHeader>
        <Form {...form}>
          <form className="space-y-6 mt-6" onClick={handleFormClick}>
            {/* Full Name */}
            <FormField
              control={form.control}
              name="fullName"
              rules={{ required: 'Full name is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter full name"
                      {...field}
                      className="border-gray-300"
                      onBlur={() => handleFieldChange('fullName', field.value)}
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.fullName && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.fullName.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Date of Birth */}
            <FormField
              control={form.control}
              name="dateOfBirth"
              rules={{
                required: 'Date of birth is required',
                validate: (value) => isValid(value) || 'Invalid date of birth',
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full justify-start text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value && isValid(field.value) ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto bg-white p-0">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                          if (isValid(date)) {
                            field.onChange(date);
                            handleFieldChange('dateOfBirth', date);
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.dateOfBirth && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.dateOfBirth.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Phone Number */}
            <FormField
              control={form.control}
              name="phone"
              rules={{ required: 'Phone number is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <PhoneInput
                      country={'lk'}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={() => handleFieldChange('phone', field.value)}
                      inputClass="border-gray-300 w-full"
                      containerClass="w-full"
                      buttonClass="border-gray-300"
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.phone && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.phone.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              rules={{
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Invalid email address',
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter email"
                      type="email"
                      {...field}
                      className="border-gray-300"
                      onBlur={() => handleFieldChange('email', field.value)}
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.email && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.email.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              rules={{ required: 'Address is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter address"
                      {...field}
                      className="border-gray-300"
                      onBlur={() => handleFieldChange('address', field.value)}
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.address && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.address.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Role */}
            <FormField
              control={form.control}
              name="role"
              rules={{ required: 'Role is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleFieldChange('role', value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white">
                      <SelectItem value="Therapist">Therapist</SelectItem>
                      <SelectItem value="Senior Therapist">Senior Therapist</SelectItem>
                      <SelectItem value="Lead Therapist">Lead Therapist</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.role && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.role.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Gender */}
            <FormField
              control={form.control}
              name="gender"
              rules={{ required: 'Gender is required' }}
              render={({ field }) => (
                <FormItem className="flex items-center justify-between">
                  <FormLabel>Gender</FormLabel>
                  <FormControl>
                    <Switch
                      checked={field.value === 'Female'}
                      onCheckedChange={(checked) => {
                        const value = checked ? 'Female' : 'Male';
                        field.onChange(value);
                        handleFieldChange('gender', value);
                      }}
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.gender && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.gender.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            

            {/* Work Start Year */}
            <FormField
              control={form.control}
              name="work_start_year"
              rules={{
                required: 'Work start year is required',
                pattern: {
                  value: /^\d{4}$/,
                  message: 'Enter a valid 4-digit year',
                },
                validate: (value) => parseInt(value) <= 2025 || 'Work start year cannot be in the future',
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Work Start Year</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter work start year"
                      {...field}
                      className="border-gray-300"
                      onBlur={() => handleFieldChange('work_start_year', field.value)}
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.work_start_year && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.work_start_year.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Image (Optional) */}
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image (Optional)</FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="Selected preview"
                            className="h-24 w-24 object-cover rounded-md border border-gray-300"
                          />
                        ) : (
                          <div className="h-24 w-24 bg-gray-100 rounded-md flex items-center justify-center border border-gray-300">
                            <Upload className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full border-gray-300"
                          onClick={() => document.getElementById('image-upload').click()}
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Choose Image
                        </Button>
                        <Input
                          id="image-upload"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageChange(e, field)}
                        />
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.image && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.image.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};

export default EditTherapist;
