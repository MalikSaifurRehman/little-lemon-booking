import React, { useState } from 'react';

const initial = { name:'', email:'', date:'', time:'', guests:1, occasion:'' };

export default function BookingForm(){
  const [form,setForm] = useState(initial);
  const [errors,setErrors] = useState({});
  const [submitted,setSubmitted] = useState(false);

  function validate(values){
    const e = {};
    if(!values.name.trim()) e.name = 'Name required';
    if(!values.email.trim()) e.email = 'Email required';
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Invalid email';
    if(!values.date) e.date = 'Choose a date';
    if(!values.time) e.time = 'Choose a time';
    if(!(values.guests >=1 && values.guests <= 20)) e.guests = 'Guests 1–20';
    return e;
  }

  function handleChange(e){
    const {name,value} = e.target;
    setForm(prev => ({...prev, [name]: name==='guests'? Number(value): value}));
    setErrors(prev => ({...prev, [name]: undefined}));
  }

  function handleSubmit(e){
    e.preventDefault();
    const efs = validate(form);
    setErrors(efs);
    if(Object.keys(efs).length===0){
      setSubmitted(true);
      setTimeout(()=>{ setForm(initial); setSubmitted(false) }, 1400);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Full name</label>
      <input name="name" value={form.name} onChange={handleChange} />
      {errors.name && <div>{errors.name}</div>}

      <label>Email</label>
      <input name="email" value={form.email} onChange={handleChange} />
      {errors.email && <div>{errors.email}</div>}

      <label>Date</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} />
      {errors.date && <div>{errors.date}</div>}

      <label>Time</label>
      <input type="time" name="time" value={form.time} onChange={handleChange} />
      {errors.time && <div>{errors.time}</div>}

      <label>Guests</label>
      <input type="number" name="guests" min="1" max="20" value={form.guests} onChange={handleChange} />
      {errors.guests && <div>{errors.guests}</div>}

      <button type="submit">{submitted? 'Booked ✓' : 'Reserve table'}</button>
    </form>
  );
}
