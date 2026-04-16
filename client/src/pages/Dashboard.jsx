import React,{useState}from 'react'

const Dashboard = () => {
  const [items,setItems]=useState([{
    item_id: "1271634",
    item_name:"Dell | Laptop",
    item_gst:"18%",
    item_price:"99999",
    item_sku:"HKI511GN",
    item_hsn:"DLI511GN",
    item_status: true,
},
{
    item_id: "964646",
    item_name:"Lenovo | Laptop",
    item_gst:"18%",
    item_price:"86564",
    item_sku:"99990",
    item_hsn:"DLI512GN",
    item_status: false,
}])
  return (
    <div>
        <div>Dsahboard</div>
        <h2>Welcome to the page</h2>
        <h1>Total : {items.length}</h1>
        <table>
          <thead>
          <th>Items Id</th>
          <th>Item Name</th>
          <th>GST %</th>
          <th>Price</th>
          <th>SKU</th>
          <th>HSN CODE</th>
          <th>Status</th>
          <th>Action</th>
         </thead>
         <tbody>
          {items.map((item,ind)=>{
            <tr>
              <td>{item.item_id}</td>
              <td>{item.item_name}</td>
              <td>{item.item_gst}</td>
              <td>{item.item_price}</td>
              <td>{item.item_sku}</td>
            </tr>
          })}
         </tbody>
        </table>
    </div>
  )
}

export default Dashboard