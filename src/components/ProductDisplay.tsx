import Button from "./Button";

export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl?: string;
    inStock: boolean;
}

export interface ProductDisplayProps {
    product: Product;
    showDescription?: boolean;
    showStockStatus?: boolean;
    onAddToCart?: (productId: string) => void;
    children?: React.ReactNode;
}

function ProductDisplay({product, showDescription=true, showStockStatus=true, onAddToCart, children}: ProductDisplayProps){
    return(
        <div>
            <div>{product.name}</div>
            <img src={product.imageUrl} alt="user-avatar" width="100" className="mr-2"/>
            <div>{ showDescription ? product.description: null}</div>
            <div>{showStockStatus ? product.inStock: null}</div>
             
            {onAddToCart && (
        <Button text="Edit" className="w-full"></Button>
      )}
      <div>{children}</div>
        </div>
    );
}

export default ProductDisplay;