interface ProductType {
    id : number
    title : string
    price : number
    description : string
    category : string
    image : null
    rating : {
        rate : number
        count : number
    }

}
export  interface Product {
    products : ProductType[]
    loading : boolean
    error : any

}