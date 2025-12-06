import React from 'react';
import BookingForm from './components/BookingForm';

export default function App(){
  return (
    <div className="container">
      <div className="card">
        <h1>Little Lemon — Book a table</h1>
        <BookingForm />
      </div>
    </div>
  )
}
