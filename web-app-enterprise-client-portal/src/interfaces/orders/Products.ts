import { type ScreenWhereIsUSed } from "../common/Companies";

export interface IProduct {
  customerProductId: string;
  name: string;
  piece: number;
  high: number;
  width: number;
  heigth: number;
  weight: number;
  unitKey: string;
  productKey: string;
  description: string;
  alias: string;
  memberId: string | null;
  active: boolean;
  dangerMaterialKey: string | null;
  packagingKey: string | null;
}

export interface IProductTableProp{
  products: IProduct[];
  screenWhereIsUsed: ScreenWhereIsUSed
  productSelected?: IProduct | null;
  setProductSelected?: (product: IProduct) => void;

  //setProducts: (products: IProduct[]) => void;
}


export interface IProductForm{
  action: ProductFormEnum
  id?: string;

  //setGoBack: (event: boolean) => void;
}

export enum ProductFormEnum {
  EDIT_PRODUCT = 'edit',
  ADD_PRODUCT = 'add'
}

export interface TModalProductDetail {
  viewModal: boolean;
  setViewModal: (event: boolean) => void;
  customerProductId: string | null;
  setCustomerProductId: (event: any) => void;
}
