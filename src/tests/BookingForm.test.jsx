import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from '../components/BookingForm';

test('validates required fields', ()=>{
  render(<BookingForm />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText(/Name required/i)).toBeInTheDocument();
});
