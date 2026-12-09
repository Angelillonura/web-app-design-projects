import React, { type MouseEvent, useState } from 'react'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'

export interface AppPaginationProps {
  pageSize: number
  totalPages: number
  changeValuePageSize: (event?: any) => void
  changeValuePage: (event?: any) => void
}

const AppPagination = ({ pageSize, changeValuePageSize, changeValuePage, totalPages }: AppPaginationProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const changeValueToPageSize = (value: number) => {
    setAnchorEl(null)
    changeValuePageSize(value)
  }

  return (
    <Box
      sx={{
        pt: 4,
        pb: 2,
        px: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 3,
        flexWrap: 'wrap',
        borderTop: '1px solid #e2e8f0'
      }}
    >
      <Typography variant='body2' color='text.secondary'>
        Tamaño Pag.
      </Typography>

      <Button
        size='small'
        variant='outlined'
        aria-controls='simple-menu'
        aria-haspopup='true'
        onClick={handleClick}
        sx={{ minWidth: 48 }}
      >
        {pageSize}
      </Button>

      <Menu
        keepMounted
        id='simple-menu'
        anchorEl={anchorEl}
        onClose={handleClose}
        open={Boolean(anchorEl)}
      >
        <MenuItem onClick={() => changeValueToPageSize(5)}>5</MenuItem>
        <MenuItem onClick={() => changeValueToPageSize(10)}>10</MenuItem>
        <MenuItem onClick={() => changeValueToPageSize(15)}>15</MenuItem>
      </Menu>

      <Pagination
        count={totalPages}
        shape='rounded'
        color='primary'
        onChange={(event, value) => changeValuePage(value)}
      />
    </Box>
  )
}

export default AppPagination
