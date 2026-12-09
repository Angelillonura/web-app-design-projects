'use client'

import { useCallback, useState } from 'react'

import Image from 'next/image'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import { CardHeader, Typography } from '@mui/material'

import { ShipmentFileVisualizer } from '@/components/shipments'
import type { IShipmentFilesUpload, InvoiceInterface, IComplement } from '@/interfaces/shipment'

// ============================================================
// Interfaces
// ============================================================

interface InvoiceAndComplementsProps {
  invoice: InvoiceInterface
}

// ============================================================
// Componente
// ============================================================

export const InvoiceAndComplements = ({ invoice }: InvoiceAndComplementsProps) => {
  const [viewModalDocument, setViewModalDocument] = useState(false)

  const [fileSelected, setFileSelected] = useState<IShipmentFilesUpload>({
    temporaryFileId: '',
    fileName: '',
    urlFile: ''
  })

  const selectInvoice = useCallback(() => {
    setFileSelected({
      temporaryFileId: invoice.uuid,
      fileName: `${invoice.uuid}.pdf`,
      urlFile: invoice.internalUrlPdf
    })
    setViewModalDocument(true)
  }, [invoice])

  const selectComplement = useCallback((comp: IComplement) => {
    setFileSelected({
      temporaryFileId: comp.invoiceComplementsId,
      fileName: `${comp.invoiceComplementsId}.pdf`,
      urlFile: comp.urlPdf
    })
    setViewModalDocument(true)
  }, [])

  const renderInvoiceCard = useCallback(
    (name: string, onClick: () => void) => (
      <div
        className='flex items-center gap-2.5 is-fit rounded bg-actionHover plb-[5px] pli-2.5'
        style={{ cursor: 'pointer' }}
        onClick={onClick}
      >
        <Image
          src={require('@/assets/img/files_icons/pdf_icon.png')}
          alt='PDF'
          style={{ height: 30, width: 25, cursor: 'pointer' }}
        />
        <Typography className='font-medium'>{name}.pdf</Typography>
      </div>
    ),
    []
  )

  return (
    <>
      <Card>
        <CardHeader
          avatar={<i className='tabler-file-invoice text-xl' />}
          title='Facturas'
          titleTypographyProps={{ variant: 'h5' }}
          sx={{ '& .MuiCardHeader-avatar': { mr: 3 } }}
        />
        <CardContent className='flex flex-col gap-6 pbe-5'>
          {invoice && renderInvoiceCard('Factura', selectInvoice)}

          {invoice.complements?.map(comp =>
            comp.status === 'GENERATE'
              ? renderInvoiceCard(
                comp.complementType === 'PAYMENT_COMPLEMENT' ? 'Complemento de pago' : 'Carta porte',
                () => selectComplement(comp)
              )
              : null
          )}
        </CardContent>
      </Card>

      <ShipmentFileVisualizer
        viewModal={viewModalDocument}
        setViewModal={setViewModalDocument}
        fileSelected={fileSelected}
      />
    </>
  )
}

// export default InvoiceAndComplements
