export interface Category {
    id: number;
    name: string;
}
export interface Branch {
    id: number;
    name: string;
    region: string;
    country: string;
}
export interface Product {
    id: number;
    name: string;
    category_id: number;
    unit_price: number;
}
export interface Sale {
    id: number;
    branch_id: number;
    product_id: number;
    month: string; // YYYY-MM
    units: number; // >= 0
    revenue: number; // >= 0
}
export interface Target {
    id: number;
    branch_id: number;
    month: string; // YYYY-MM
    target: number; // > 0
}