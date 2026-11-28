"use client";

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { createPatient } from '../redux/PatientSlice'
import SuccessToaster from '../Components/SuccessToaster'
const Patient_create = () => {
  const [name, setName] = useState('')
  const [number, setNumber] = useState('')
  const [gender, setGender] = useState(false)
  const [job, setJob] = useState('')
  const [address, setAddress] = useState('')
  const [country, setCountry] = useState('')
  const [governorate, setGovernorate] = useState('')
  const [dateBirth, setDateBirth] = useState('')
  const [findus, setFindus] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [notification, setNotification] = useState(null); // To handle success/error messages
  const mode = useSelector(state => state.user.Mode)
  const cities = ['Damascus', 'Latakia', 'Hama', 'Al-Hasakah', 'Homs', 'Idlib', 'Daraa', 'Deir ez-Zor', 'Ar-Raqqah', 'As-Suwayda', 'Tartus', 'Rif Dimashq', 'Aleppo', 'Al-Qunaytirah']
  const handleRadioChange = (value) => {
    const newSelectedOption = gender === value ? null : value;
    setGender(newSelectedOption);
  };
  const dispatch = useDispatch()
  const data = {
    name: name,
    phone_number: number,
    gender: gender,
    job: job,
    country: country,
    city: governorate,
    address: address,
    date_of_birth: dateBirth,
    find_us: findus,
    weight: weight,
    height: height
  }

  const handleCreatePatient = async () => {
    const token = localStorage.getItem('token');
    const result = await dispatch(createPatient({ data, token }));
    if (result.meta.requestStatus === 'fulfilled') {
      setNotification({ type: 'success', message: 'Patient created successfully!' });
    } else {
      const { status, message } = result.payload;
      setNotification({
        type: 'error',
        message: `Error ${status}: ${message}`,
      });
    }
    setTimeout(() => setNotification(null), 5000); // Clear notification after 5 seconds
  };


  return (
    <div className={`clinic-form form-container`}>
      {notification && (
        <SuccessToaster
          title={notification.type === 'success' ? notification.message : `Error: ${notification.message}`}
          color={notification.type === 'success'?'green':'red'}
        />
      )}
      <div className='title-section'><div className='col'></div><p className='section-title text-black'>Create Patient</p></div>

      <div className="clinic-fields">
        <div className='clinic-fields'>
          <div className='md:w-10/12 m-2 flex flex-col  sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}> Name</label>
            <input className='form-input' type='text' placeholder='patient name ' value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full '>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}> Phone number</label>
            <input maxLength="10" className='form-input' type='number' placeholder='patient phone number' value={number} onChange={e => setNumber(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 sm:w-full'>
            <label className={` text-3xl font-medium block leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}> Gender</label>
            <button type="button" aria-pressed={gender === 'true'} className={`inline-block m-2 w-fit h-fit p-2 rounded ${gender === 'true' ? 'bg-green-500' : 'bg-blue-200'}`} onClick={() => handleRadioChange('true')}>Male</button>
            <button type="button" aria-pressed={gender === 'false'} className={`inline-block m-2 w-fit h-fit p-2 rounded ${gender === 'false' ? 'bg-green-500' : 'bg-blue-200'} `} onClick={() => handleRadioChange('false')}>Female</button>
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Current Address</label>
            <input className='form-input' type='text' placeholder='patient address' value={address} onChange={e => setAddress(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Nationality</label>
            <input className='form-input' type='text' placeholder='patient country' value={country} onChange={e => setCountry(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Governorate</label>
            <select className='form-input' value={governorate} onChange={e => setGovernorate(e.target.value)}>
              <option disabled hidden value="">Select an option</option>
              {cities.map(city => (<option key={city} value={city}>{city}</option>))}
            </select>
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full '>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>How The patient find us</label>
            <select className='form-input' onChange={(e) => setFindus(e.target.value)}>
              <option disabled selected hidden>Select an option</option>
              <option>Doctor</option>
              <option>Accident</option>
              <option>Another patient</option>
              <option>Social media</option>

            </select>
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full '>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Job</label>
            <input className='form-input ' type='text' placeholder='patient job' value={job} onChange={e => setJob(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Date of birth</label>
            <input className='form-input ' type='date' placeholder='patient birth date' value={dateBirth} onChange={e => setDateBirth(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>Height</label>
            <input className='form-input ' type='text' placeholder='patient Height' value={height} onChange={e => setHeight(e.target.value)} />
          </div>
          <div className='md:w-10/12 m-2 flex flex-col sm:w-full'>
            <label className={` text-3xl font-medium leading-normal m-2 break-words ${mode === 'dark' ? 'text-blue-100' : 'text-blue-800'}`}>weight</label>
            <input className='form-input ' type='text' placeholder='patient weight ' value={weight} onChange={e => setWeight(e.target.value)} />
          </div>
          <button className='create-btn bg-green-500' onClick={handleCreatePatient}>Create</button>
        </div>
      </div>
    </div>
  )
}

export default Patient_create
