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
        <div className="text-center justify-center bg-white rounded-xl w-lg "  >
            <div className=' w-[500px]
             h-[350px] overflow-hidden p-5'>
             <img src={product.imageUrl} alt="user-avatar" className="mr-2 rounded-xl "/>
             </div>
            <div className="flex flex-col text-black text-center items-center ">
                <div className="font-bold">{product.name}</div>
            <div>{ showDescription ? product.description: null}</div>
            <div>{showStockStatus ? product.inStock: null}</div>
             
            {onAddToCart && (
        <Button text="Edit" className="w-100 bg-blue-700 text-white " ></Button>
      )}
            </div>
      <div>{children}</div>
        </div>
    );
}

export default ProductDisplay;