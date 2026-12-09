'use client'

import { useCallback, useRef, useState } from 'react'

import { Box, Grid, Typography } from '@mui/material'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import { sileo } from 'sileo'
// eslint-disable-next-line import/named
import { confirmAlert } from 'react-confirm-alert'
import 'react-confirm-alert/src/react-confirm-alert.css'

import { shortenText, validateSizeToFile } from '@/@core/utils/UtilitiesCmp'
import { uploadFileToShipment, deleteShipmentFile } from '@/services/shipment/shipment.service'
import { ExtensionTypeEnum } from '@/interfaces/shipment/ShipmentFiles'
import type { IShipmentFilesUpload, ShipmentFilesProps } from '@/interfaces/shipment/ShipmentFiles'
import {
  ShipmentFileVisualizer
} from "@components/shipments/files/ShipmentFileVisualizer/ShipmentFileVisualizer";

// ============================================================
// Helpers
// ============================================================

const getFileExtension = (fileName: string): string => {
  const parts = fileName.split('.')

  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : ''
}

const IMAGE_EXTENSIONS = [ExtensionTypeEnum.PNG, ExtensionTypeEnum.JPG, ExtensionTypeEnum.JPEG]

/** Mapea extensión → ícono Tabler + color */
const FILE_ICON_MAP: Record<string, { icon: string; color: string }> = {
  [ExtensionTypeEnum.PDF]: { icon: 'tabler-file-type-pdf', color: '#E53935' },
  [ExtensionTypeEnum.DOC]: { icon: 'tabler-file-type-doc', color: '#1565C0' },
  [ExtensionTypeEnum.DOCX]: { icon: 'tabler-file-type-docx', color: '#1565C0' },
  [ExtensionTypeEnum.XLS]: { icon: 'tabler-file-type-xls', color: '#2E7D32' },
  [ExtensionTypeEnum.XLSX]: { icon: 'tabler-file-type-xls', color: '#2E7D32' }
}

const DEFAULT_FILE_ICON = { icon: 'tabler-file-filled', color: '#757575' }

// ============================================================
// Styles reutilizables
// ============================================================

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
// Componente
// ============================================================

export const ShipmentFiles = ({ filesUpload, setFilesUpload }: ShipmentFilesProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [viewModalFiles, setViewModalFiles] = useState(false)

  const [fileSelected, setFileSelected] = useState<IShipmentFilesUpload>({
    temporaryFileId: '',
    fileName: '',
    urlFile: ''
  })

  const [isUploading, setIsUploading] = useState(false)

  // ============================================================
  // Handlers
  // ============================================================

  const handleSelectFile = useCallback((file: IShipmentFilesUpload) => {
    setFileSelected(file)
    setViewModalFiles(true)
  }, [])

  const handleDeleteFile = useCallback(
    (temporaryFileId: string) => {
      confirmAlert({
        title: 'Eliminar archivo',
        message: '¿Deseas eliminar el archivo?',
        buttons: [
          {
            label: 'Aceptar',
            onClick: async () => {
              try {
                await deleteShipmentFile(temporaryFileId)
                sileo.success({ title: 'Éxito', description: 'Archivo eliminado correctamente' })
                setFilesUpload(filesUpload.filter(item => item.temporaryFileId !== temporaryFileId))
              } catch {
                sileo.error({ title: 'Error', description: 'Error al eliminar el archivo' })
              }
            }
          },
          { label: 'Cancelar', onClick: () => {} }
        ]
      })
    },
    [filesUpload, setFilesUpload]
  )

  const handleButtonClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]

      if (!file) return

      if (!validateSizeToFile(file)) {
        sileo.info({ title: 'Info', description: 'El tamaño del archivo excede los 5MB' })

        return
      }

      setIsUploading(true)

      try {
        const formData = new FormData()

        formData.append('idModel', '')
        formData.append('fileName', file.name)
        formData.append('file', file)

        const response = await uploadFileToShipment(formData)

        if (!(response as { error?: boolean })?.error) {
          sileo.success({ title: 'Éxito', description: 'Archivo cargado correctamente' })
          setFilesUpload([...filesUpload, response as IShipmentFilesUpload])
        } else {
          sileo.error({ title: 'Error', description: 'Error al cargar el archivo, por favor inténtalo más tarde' })
        }
      } catch {
        sileo.error({ title: 'Error', description: 'Error al cargar el archivo, por favor inténtalo más tarde' })
      } finally {
        setIsUploading(false)
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    },
    [filesUpload, setFilesUpload]
  )

  // ============================================================
  // Render de thumbnail
  // ============================================================

  const renderFileThumbnail = useCallback(
    (file: IShipmentFilesUpload) => {
      const ext = getFileExtension(file.fileName) as ExtensionTypeEnum

      // Imagen → preview directo
      if (IMAGE_EXTENSIONS.includes(ext)) {
        return (
          <Box onClick={() => handleSelectFile(file)} sx={{ ...THUMBNAIL_SX, overflow: 'hidden' }}>
            <img
              src={file.urlFile}
              alt={file.fileName}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        )
      }

      // Archivo → ícono Tabler con color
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

  // ============================================================
  // Render
  // ============================================================

  return (
    <Grid container spacing={6} sx={{ mt: 2, mb: 10 }}>
      {/* Zona de upload */}
      <Grid size={12} sx={{ textAlign: 'center', mb: 4 }}>
        {isUploading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <CircularProgress size={48} />
            <Typography color='text.secondary'>Subiendo archivo...</Typography>
          </Box>
        ) : (
          <>
            <input type='file' ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileChange} />
            <Button
              variant='tonal'
              color='primary'
              onClick={handleButtonClick}
              startIcon={<i className='tabler-cloud-upload' />}
            >
              Seleccionar archivo
            </Button>
            <Typography variant='caption' display='block' sx={{ mt: 1, color: 'text.disabled' }}>
              Máximo 5MB por archivo
            </Typography>
          </>
        )}
      </Grid>

      {/* Lista de archivos */}
      {filesUpload.map(file => (
        <Grid key={file.temporaryFileId}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, ml: '5px', mb: '10px' }}>
            {renderFileThumbnail(file)}
            <Chip
              label={shortenText(file.fileName, 10)}
              variant='outlined'
              color='primary'
              size='small'
              onDelete={() => handleDeleteFile(file.temporaryFileId)}
            />
          </Box>
        </Grid>
      ))}

      {/* Empty state */}
      {filesUpload.length === 0 && !isUploading && (
        <Grid size={12} sx={{ textAlign: 'center', py: 4 }}>
          <i className='tabler-files-off' style={{ fontSize: 48, color: '#bdbdbd' }} />
          <Typography variant='body2' color='text.disabled' sx={{ mt: 1 }}>
            No hay archivos cargados
          </Typography>
        </Grid>
      )}

      {/* Modal visualización */}
      <ShipmentFileVisualizer viewModal={viewModalFiles} setViewModal={setViewModalFiles} fileSelected={fileSelected} />
    </Grid>
  )
}

//export default ShipmentFiles
