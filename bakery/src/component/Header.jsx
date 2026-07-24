import React from 'react';

function Header({setpage}){

    return(

    <div style={{display:'flex', flexDirection:'row',background:'#e0c4a3', justifyContent:'space-between', alignItems:'center'}}>

        <h1 style={{fontFamily:'-apple-system', fontSize:'60px', fontWeight:'900', color:''}}>🍰 Sweet Crumbs Bakery</h1>

        <div style={{display:'flex',gap:'28px'}}>

            <button className='click' onClick={() => setpage('Home')}  >Home</button>

            <button className='click' onClick={() => setpage('Menu')}>Menu</button>

            <button className='click' onClick={() => setpage('Contact')}>Contact</button>

        </div>

    </div>

    )

}

export default Header;