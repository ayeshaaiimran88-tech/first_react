import React from 'react';
function Contact(){
    return(
        <div>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>Get in Touch</h6>
            <p style={{fontSize:'20px'}}>We'd love to hear from you! Whether you have a question, want to place an order, or need more information, feel free to contact us.</p>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>📍 Address</h6>
            <p style={{fontSize:'20px'}}>123 Bakery Street, Karachi, Pakistan</p>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>📞 Phone</h6>
            <p style={{fontSize:'20px'}}>+92 300 1234567</p>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>📧 Email</h6>
            <p style={{fontSize:'20px'}}>info@sweetcrumbs.com</p>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>🕒 Opening Hours</h6>
            <ul>
                <li>Monday – Friday: 8:00 AM – 9:00 PM</li>
                <li>Saturday – Sunday: 9:00 AM – 10:00 PM</li>
            </ul>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>📝 Contact Form</h6>
            <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>phone number</li>
            <li>Your Message</li>
            <li>send message button</li>
            </ul>
            <h6 style={{fontSize:'28px',fontWeight:'600'}}>🌐 Follow Us</h6>
            <ul>
                <li>Facebbook</li>
                <li>Instagram</li>
                <li>Twitter (X)</li>
            </ul>
        </div>
    )
}
export default Contact;