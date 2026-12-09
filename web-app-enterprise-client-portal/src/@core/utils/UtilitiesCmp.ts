import { paymentStatusLabel, type WorkOrderAddress, type PaymentStatusEnum } from "@/interfaces/orders/Orders";

export function shortenText(text: string, maximunLength: number) {
  if (text) {
    if (text.length <= maximunLength) {
      return text
    } else {
      return text.substring(0, maximunLength) + '...'
    }
  }
}

export function validateSizeToFile(file: File): boolean {
  if (file.size > 5242880) {
    return false
  } else {
    return true
  }
}


export function formatNumber(amount: number) {

  if (amount == null) {
    amount = 0;
  }


  return amount.toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export const generateKeyToList = () => {
  return Math.random().toString().replace("0.", "")
}

export function convertBase64ToBlob(base64: string) {

  const info = getInfoFromBase64(base64);
  const sliceSize = 512;
  const byteCharacters = window.atob(info.rawBase64);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize);
      const byteNumbers = new Array(slice.length);

      for (let i = 0; i < slice.length; i++) {
          byteNumbers[i] = slice.charCodeAt(i);
      }

      byteArrays.push(new Uint8Array(byteNumbers));
  }

  return new Blob(byteArrays, { type: info.mime });
}

const getInfoFromBase64 = (base64: string) => {
  const meta = base64.split(',')[0];
  const rawBase64 = base64.split(',')[1].replace(/\s/g, '');

// @ts-ignore
  const mime = /:([^;]+);/.exec(meta)[1];

  // @ts-ignore
  const extension = /\/([^;]+);/.exec(meta)[1];

  return {
      mime,
      extension,
      meta,
      rawBase64
  };
}

export const getAddress = (value: WorkOrderAddress[], type: string ): string => {
  const address =  value.find((item: WorkOrderAddress) => item.addresType === type);

  return address ? address.address : 'No registrado';
}

export const translateStatusPayment = (value: string ): string => {
  return paymentStatusLabel[value as PaymentStatusEnum]
}


