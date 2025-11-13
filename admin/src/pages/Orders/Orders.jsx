import React from 'react'
import './Orders.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { useEffect } from 'react';
import { assets } from "../../assets/assets";

const Orders = ({url}) => {

  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    const response = await axios.get(url+"/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
    }
    else{
      toast.error("Error");
    }
  }

  const statusHandler = async (event,orderId) => {
    const response = await axios.post(url+"/api/order/status",{
      orderId,
      status:event.target.value
    })
    if (response.data.success) {
      await fetchAllOrders();
    }
  }

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
          <div key={index} className="order-item">
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className="order-item-food">
                {order.items.map((item,index)=>{
                  if (index===order.items.length-1){
                    return item.name + " x " + item.quantity;
                  }
                  else{
                    return item.name + " x " + item.quantity + ", ";
                  }
                })}
              </p>
              <p className="order-item-name">Name: {order.address.firstName+" "+order.address.lastName}</p>
              <p className="order-item-phone">Phone: {order.address.phone}</p>
              <p className="order-item-address">Table: {order.address.tableNumber}</p>
            </div>
            <p>Items : {order.items.length}</p>
            <p>Rs. {order.amount}</p>
            <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
              <option value="Food Processing">Food Processing</option>
              <option value="Out for Delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
