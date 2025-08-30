'use server';

import { validateContactForm, type ValidateContactFormInput } from '@/ai/flows/validate-contact-form';

// A simple tracking function. In a real app, this would send data to an analytics service.
function trackSubmission(data: ValidateContactFormInput) {
  console.log('New form submission received:');
  console.log('Name:', data.name);
  console.log('Email:', data.email);
  console.log('Location:', data.location);
  console.log('Has Photo:', !!data.photoDataUri);
  console.log('Volume: 1'); // Tracking volume of submissions as requested
}

interface FormState {
  success: boolean;
  message: string;
  errors?: string[];
}

export async function handleFormSubmission(
  data: ValidateContactFormInput
): Promise<FormState> {
  // First, use the AI-powered validation.
  const validationResult = await validateContactForm(data);

  if (!validationResult.isValid) {
    return {
      success: false,
      message: 'There was an issue with your submission.',
      errors: validationResult.errors,
    };
  }

  // If validation passes, we can proceed.
  // Here you would typically save the data to a database.
  // For this example, we'll just log it.
  console.log('Form data is valid and would be saved:', {
    ...data,
    photoDataUri: data.photoDataUri ? `${data.photoDataUri.substring(0, 50)}...` : 'N/A'
  });
  
  // Track the successful submission
  trackSubmission(data);

  return {
    success: true,
    message: 'Thank you! Your message has been sent successfully.',
  };
}
