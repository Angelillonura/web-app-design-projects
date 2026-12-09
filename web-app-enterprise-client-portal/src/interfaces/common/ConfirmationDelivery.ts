export interface IShipmentDeliveryModel {
  nameReceptor:           string | null;
  ink:                    string | null;
  shipment:               string | null;
  shipmentDeliveryStatus: ShipmentDeliveryStatus;
  description:            string | null;
  deliveryConfirmationId: string;
  inkURL:                 string | null;
  releaseDate:            number;
}

export enum ShipmentDeliveryStatus {
  ACCORDANCE = 'ACCORDANCE',
  REFUSED = 'REFUSED',
  EARRING = 'PENDING',
  AUTOMATIC_RELEASE = 'AUTOMATIC_RELEASE'
}


export interface TModalAcceptOrRejectDelivery {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  decision: string
  shipmentId: string;
  setRefresh: (event: boolean) => void;
}

export interface TConfirmationDelivery {
  shipmentId: string;
}

export interface IConfirmationDeliveryForm {
  name: string;
  errorReport: string;
}
