'use client'

import { useCallback, useState } from 'react'

import { Box, Chip, Typography } from '@mui/material'

import { generateKeyToList, shortenText } from '@/@core/utils/UtilitiesCmp'
import { ExtensionTypeEnum } from '@/interfaces/shipment'
import type { IShipmentFilesUpload, IFilesToShipment } from '@/interfaces/shipment'
import { ShipmentFileVisualizer } from '@components/shipments'

// ============================================================
// Helpers (mismos que ShipmentFiles)
// ============================================================

const getFileExtension = (fileName: string): string => {
  const parts = fileName.split('.')

  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : ''
}

const IMAGE_EXTENSIONS = [ExtensionTypeEnum.PNG, ExtensionTypeEnum.JPG, ExtensionTypeEnum.JPEG]

const FILE_ICON_MAP: Record<string, { icon: string; color: string }> = {
  [ExtensionTypeEnum.PDF]: { icon: 'tabler-file-type-pdf', color: '#E53935' },
  [ExtensionTypeEnum.DOC]: { icon: 'tabler-file-type-doc', color: '#1565C0' },
  [ExtensionTypeEnum.DOCX]: { icon: 'tabler-file-type-docx', color: '#1565C0' },
  [ExtensionTypeEnum.XLS]: { icon: 'tabler-file-type-xls', color: '#2E7D32' },
  [ExtensionTypeEnum.XLSX]: { icon: 'tabler-file-type-xls', color: '#2E7D32' }
}

const DEFAULT_FILE_ICON = { icon: 'tabler-file-filled', color: '#757575' }

const THUMBNAIL_SX = {
  width: 100,
  height: 100,
  borderRadius: '10%',
  border: '1px solid',
  borderColor: 'divider',
  cursor: 'pointer',
  '&:hover': { borderColor: 'primary.main', boxShadow: 2 },
  transition: 'all 0.2s ease'
}

// ============================================================
// Interfaces
// ============================================================

interface DocumentsUploadToOrderProps {
  files: IFilesToShipment[]
  title: string
}

// ============================================================
// Componente
// ============================================================

export const DocumentsUploadToOrder = ({ files, title }: DocumentsUploadToOrderProps) => {
  const [viewModalFiles, setViewModalFiles] = useState(false)

  const [fileSelected, setFileSelected] = useState<IShipmentFilesUpload>({
    temporaryFileId: '',
    fileName: '',
    urlFile: ''
  })

  const handleSelectFile = useCallback((file: IFilesToShipment) => {
    setFileSelected({
      temporaryFileId: file.shipmentFilesId,
      fileName: file.filename,
      urlFile: file.files
    })
    setViewModalFiles(true)
  }, [])

  const renderFileThumbnail = useCallback(
    (file: IFilesToShipment) => {
      const ext = getFileExtension(file.filename) as ExtensionTypeEnum

      // Imagen → preview directo
      if (IMAGE_EXTENSIONS.includes(ext)) {
        return (
          <Box onClick={() => handleSelectFile(file)} sx={{ ...THUMBNAIL_SX, overflow: 'hidden' }}>
            <img
              src={file.files}
              alt={file.filename}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        )
      }

      // Archivo → ícono Tabler
      const { icon, color } = FILE_ICON_MAP[ext] ?? DEFAULT_FILE_ICON

      return (
        <Box
          onClick={() => handleSelectFile(file)}
          sx={{
            ...THUMBNAIL_SX,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'action.hover'
          }}
        >
          <i className={icon} style={{ fontSize: 40, color }} />
          <Typography variant='caption' sx={{ mt: 0.5, color: 'text.secondary', textTransform: 'uppercase' }}>
            {ext}
          </Typography>
        </Box>
      )
    },
    [handleSelectFile]
  )

  return (
    <>
      <Typography variant='h5'>{title}</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mt: 2, mb: 10 }}>
        {files.map(file => (
          <Box
            key={file.shipmentFilesId || generateKeyToList()}
            sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}
          >
            {renderFileThumbnail(file)}
            <Chip label={shortenText(file.filename, 10)} variant='outlined' color='primary' size='small' />
          </Box>
        ))}
      </Box>

      <ShipmentFileVisualizer viewModal={viewModalFiles} setViewModal={setViewModalFiles} fileSelected={fileSelected} />
    </>
  )
}
