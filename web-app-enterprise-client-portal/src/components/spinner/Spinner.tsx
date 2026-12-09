import React from 'react'

import CircularProgress from '@mui/material/CircularProgress'

import './Spinner.css'

const Spinner = () => {
  return (
    <div className='spinner-overlay'>
      <CircularProgress size={56} aria-label='Cargando' />
    </div>
  )
}

export default Spinner
