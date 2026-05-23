const app = Vue.createApp({
    data(){
        return{
            cart:0,
            product:'Socks',
            description:'This is a good product',
            image: './assets/images/socks_green.jpg',
            url:'https://www.muji.com.vn/en/category/25-socks',
            inventory: 10,
            details: ['50% cotton','30% wool', '20% polyester'],
            variants: [
                {id:2234, color:'green', image:'./assets/images/socks_green.jpg'},
                {id:2235, color:'blue', image:'./assets/images/socks_blue.jpg'},
            ],
            sizes:['M','L',"XL"]
        }
    },
    methods:{
        addToCart(){
            if(this.inventory>0){
                this.cart +=1
                this.inventory--
            }
        },
        updateImage(variantImage){
            this.image =variantImage
        },
        inStock(){
            return this.inventory>0
        }
    }
})