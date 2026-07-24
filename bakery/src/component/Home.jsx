import React from 'react';
import Tasty from '../assets/Tasty.jpeg';
function Home(){
    return(
    <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
        <img src={Tasty} style={{backgroundSize:'cover'}}/>
        <div>
        <h4 style={{fontSize:'38px',fontWeight:'600'}}>Freshly Baked Happiness Every Day</h4>
        <p style={{fontSize:'18px'}}>Welcome to Sweet Crumbs Bakery, where every cake is baked with love and every bite brings a smile. We create delicious cakes, cupcakes, pastries, cookies, and desserts using fresh ingredients and premium quality flavors. Whether it's a birthday, wedding, anniversary, or any special occasion, we're here to make your celebrations sweeter.</p>
        </div>
        <div>
        <h4 style={{fontSize:'38px',fontWeight:'600'}}>Our Best Sellers</h4>
        <ul style={{fontSize:'20px'}}>
            <li>Chocolate Truffle Cake</li>
            <li>Red Velvet Cake</li>
            <li>Strawberry Cupcakes</li>
            <li>Choco Chip Cookies</li>
        </ul>
        </div>
        <div>
        <h4 style={{fontSize:'38px',fontWeight:'600'}}>Why Choose Sweet Crumbs?</h4>
        <h6 style={{fontSize:'28px',fontWeight:'600'}}>🥚 Fresh Ingredients</h6>
        <p style={{fontSize:'20px'}}>Every product is made daily with fresh, high-quality ingredients.</p>
        <h6 style={{fontSize:'28px',fontWeight:'600'}}>🎂 Custom Cakes</h6>
        <p style={{fontSize:'20px'}}>Beautifully designed cakes made just the way you imagine.</p>
        <h6 style={{fontSize:'28px',fontWeight:'600'}}>🚚 Fast Delivery</h6>
        <p style={{fontSize:'20px'}}>Freshly baked treats delivered quickly to your doorstep</p>
        <h6 style={{fontSize:'28px',fontWeight:'600'}}>Make Every Celebration Sweeter!</h6>
        <p style={{fontSize:'20px'}}>Treat yourself and your loved ones to freshly baked happiness. Browse our menu and discover your new favorite dessert today.</p>
        </div>
    </div>
    )
}
export default Home;