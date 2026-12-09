'use client'

import { Box, Dialog, DialogContent, DialogTitle, Grid, IconButton, Typography, Button } from '@mui/material'

import { ExtensionTypeEnum } from '@/interfaces/shipment/ShipmentFiles'
import type { ModalShipmentFilesProps } from '@/interfaces/shipment/ShipmentFiles'

// ============================================================
// Constantes
// ============================================================

const IMAGE_EXTENSIONS = [ExtensionTypeEnum.JPEG, ExtensionTypeEnum.JPG, ExtensionTypeEnum.PNG]
const NON_VIEWABLE_EXTENSIONS = [ExtensionTypeEnum.XLS, ExtensionTypeEnum.XLSX, ExtensionTypeEnum.DOC, ExtensionTypeEnum.DOCX]

const getFileExtension = (fileName: string): string => {
  const parts = fileName.split('.')

  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : ''
}

// ============================================================
// Componente
// ============================================================

export const ShipmentFileVisualizer = ({ viewModal, setViewModal, fileSelected }: ModalShipmentFilesProps) => {
  const extension = getFileExtension(fileSelected.fileName) as ExtensionTypeEnum

  const isImage = IMAGE_EXTENSIONS.includes(extension)
  const isPDF = extension === ExtensionTypeEnum.PDF
  const isNonViewable = NON_VIEWABLE_EXTENSIONS.includes(extension)

  return (
    <Dialog open={viewModal} maxWidth='lg' disableEscapeKeyDown scroll='body' fullWidth>
      <DialogTitle>{fileSelected.fileName}</DialogTitle>

      <DialogContent>
        <IconButton
          size='small'
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          onClick={() => setViewModal(false)}
        >
          <i className='tabler-x' />
        </IconButton>

        {/* Imágenes */}
        {isImage && (
          <Box sx={{ textAlign: 'center' }}>
            <img
              src={fileSelected.urlFile}
              alt={fileSelected.fileName}
              style={{ maxWidth: '80%', maxHeight: '80vh', marginLeft: 'auto', marginRight: 'auto' }}
            />
          </Box>
        )}

        {/* PDFs */}
        {isPDF && (
          <Box>
            <iframe src={fileSelected.urlFile} width='100%' height='500px' title={fileSelected.fileName} />
          </Box>
        )}

        {/* Archivos no visualizables (DOC, XLS, etc.) */}
        {isNonViewable && (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <i className='tabler-file-off' style={{ fontSize: 80, color: '#bdbdbd' }} />

            <Typography variant='h5' sx={{ mt: 3, mb: 1 }}>
              No es posible previsualizar este archivo
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 3 }}>
              Los archivos .{extension} no se pueden mostrar en el navegador
            </Typography>

            <Button
              variant='contained'
              color='primary'
              href={fileSelected.urlFile}
              download={fileSelected.fileName}
              startIcon={<i className='tabler-download' />}
            >
              Descargar archivo
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  )
}

//export default ShipmentFileVisualizer
