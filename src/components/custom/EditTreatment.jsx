import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Upload, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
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

const EditTreatment = ({ treatment, open, onOpenChange }) => {
  // Initialize React Hook Form
  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      hourlyRate: '',
      image: null,
    },
  });

  // State for image preview
  const [imagePreview, setImagePreview] = useState(treatment?.image || null);

  // Pre-fill form with treatment data
  useEffect(() => {
    if (treatment) {
      form.reset({
        name: treatment.name || '',
        description: treatment.description || '',
        hourlyRate: treatment.hourlyRate ? treatment.hourlyRate.toString() : '',
        image: null, // Reset to allow new image upload
      });
      setImagePreview(treatment.image || null);
    }
  }, [treatment, form]);

  // Define mutation for form submission
  const mutation = useMutation({
    mutationFn: async (data) => {
      // Simulate API call
      console.log('Updated treatment data:', JSON.stringify({ id: treatment?.id, ...data }, null, 2));
      return data;
    },
  });

  // Handle form submission
  const onSubmit = (data) => {
    const formattedData = {
      ...data,
      hourlyRate: parseFloat(data.hourlyRate), // Ensure hourlyRate is a number
      image: data.image ? data.image.name : treatment?.image || null, // Retain existing image if no new one
    };
    mutation.mutate(formattedData);
    onOpenChange(false); // Close sheet after submission
  };

  // Handle image file selection
  const handleImageChange = (event, field) => {
    const file = event.target.files[0];
    if (file) {
      field.onChange(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      field.onChange(null);
      setImagePreview(treatment?.image || null);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full bg-white px-10 pb-4 sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold text-gray-800">Edit Treatment</SheetTitle>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">
            {/* Treatment Name */}
            <FormField
              control={form.control}
              name="name"
              rules={{ required: 'Treatment name is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Treatment Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter treatment name" {...field} className="border-gray-300" />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.name && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.name.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              rules={{ required: 'Description is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter description" {...field} className="border-gray-300" />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.description && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.description.message}
                      </>
                    )}
                  </FormMessage>
                </FormItem>
              )}
            />

            {/* Hourly Rate */}
            <FormField
              control={form.control}
              name="hourlyRate"
              rules={{
                required: 'Hourly rate is required',
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message: 'Enter a valid number (e.g., 50 or 50.00)',
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hourly Rate ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="Enter hourly rate"
                      {...field}
                      className="border-gray-300"
                    />
                  </FormControl>
                  <FormMessage className="flex items-center gap-1 text-red-500">
                    {form.formState.errors.hourlyRate && (
                      <>
                        <AlertTriangle className="h-4 w-4" />
                        {form.formState.errors.hourlyRate.message}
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
                      {/* Image Preview */}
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
                      {/* Image Upload Button */}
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

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white"
              disabled={mutation.isLoading}
            >
              Save Changes
            </Button>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};

export default EditTreatment;