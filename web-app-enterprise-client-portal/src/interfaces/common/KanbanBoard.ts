import type { TypeAssignmentEnum } from "../shipment/Shipment";

export interface TKanbanColum {
  title: string;
  shipments: IShipmentDataCard[];
  counter: number;
}


export interface TKanbanCard {
  shipment: IShipmentDataCard
}

export interface IShipmentBoard {
  countOfferted: number;
  offerted: IShipmentDataCard[];
  countAssigned: number;
  assigned: IShipmentDataCard[];
  countAccepted: number;
  accepted: IShipmentDataCard[];
  countInProgress: number;
  inProgress: IShipmentDataCard[];
  countAttended: number;
  attended: IShipmentDataCard[];
  countCanceled: number;
  canceled: IShipmentDataCard[];
}

export interface IShipmentDataCard {
   shipmentId: string;
   material: string;
   paymentReference: number;
   shipmentDateStart: string;
   shipmentDateEnd: string;
   truckId: string | null;
   memberId: string | null;
   paymentReceived: boolean;
   offers: number;
   suggestedCost: number;
   offerAccepted: number;
   shipmentType: TypeAssignmentEnum;
   invoiceId: string;
   shipmentEstatus: string;
   urlTruck: string;
   urlContainer: string;
   description: string;
   deliveryWasConfirmed: boolean;
}

export const DefaultIShipmentBoard: IShipmentBoard = {
  countOfferted: 0,
  offerted: [],
  countAssigned: 0,
  assigned: [],
  countAccepted: 0,
  accepted: [],
  countInProgress: 0,
  inProgress: [],
  countAttended: 0,
  attended: [],
  countCanceled: 0,
  canceled: []
}

export interface TModalDetailPayment {
  openModal: boolean
  setOpenModal: (openModal: boolean) => void
  shipmentId: string;
}

export interface IPaymentData {
  amount: number;
  clabe: string;
  shipmentReference: string;
}
