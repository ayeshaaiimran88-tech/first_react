import React from 'react';
function Menu(){
    return(
        <div style={{display:'flex', flexDirection:'column', gap:'18px'}}>
            <h3 style={{fontSize:'38px',fontWeight:'600'}}>🍞 Bread</h3>
            <ul style={{fontSize:'20px'}}>
                <li>White Bread</li>
                <li>Brown Bread</li>
                <li>Multigrain Bread</li>
                <li>Baguette</li>
            </ul>
            <h3 style={{fontSize:'38px',fontWeight:'600'}}>🥐 Pastries</h3>
            <ul style={{fontSize:'20px'}}>
                <li>Chocolate Pastry</li>
                <li>Black Forest Pastry</li>
                <li>Red Velvet Pastry</li>
                <li>Strawberry Pastry</li>
            </ul>
            <h3 style={{fontSize:'38px',fontWeight:'600'}}>🎂 Cakes</h3>
            <ul style={{fontSize:'20px'}}>
            <li>Chocolate Cake</li>
            <li>Vanilla Cake</li>
            <li>Red Velvet Cake</li>
            <li>Fruit Cake</li>
            </ul>
            <h3 style={{fontSize:'38px',fontWeight:'600'}}>🍪 Cookies</h3>
            <ul style={{fontSize:'20px'}}>
                <li>Chocolate Chip Cookies</li>
                <li>Butter Cookies</li>
                <li>Almond Cookies</li>
                <li>Oatmeal Cookies</li>
            </ul>
            <h3 style={{fontSize:'38px',fontWeight:'600'}}>🥧 Desserts</h3>
            <ul style={{fontSize:'20px'}}>
                <li>Donuts</li>
                <li>Brownies</li>
                <li>Muffins</li>
                <li>Cinnamon Rolls</li>
            </ul>
        </div>
    )
}
export default Menu;