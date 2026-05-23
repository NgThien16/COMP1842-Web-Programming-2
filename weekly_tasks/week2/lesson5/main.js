const app = Vue.createApp({
    data(){
        return{
            product:'Socks',
            description:'This is a good product',
            image: './assets/images/socks_green.jpg',
            url:'https://www.muji.com.vn/en/category/25-socks',
            inventory:11,
            details: ['50% cotton','30% wool', '20% polyester'],
            variants: [
                {id:2234, color:'green'},
                {id:2235, color:'blue'},
            ],
            sizes:['M','L',"XL"]
        }
    }
})